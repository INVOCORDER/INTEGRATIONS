#!/usr/bin/env node

import {
  mkdtempSync,
  readFileSync,
  readdirSync,
  writeFileSync
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { spawnSync } from "node:child_process";

if (!process.env.INVOCORDER_BIN) {
  throw new Error(
    "INVOCORDER_BIN must point to a built INVOCORDER bin/invocorder.js"
  );
}

const root = mkdtempSync(
  join(tmpdir(), "invocorder-integrations-")
);

const mcp = join(root, "mcp.jsonl");
const browser = join(root, "browser.jsonl");
const http = join(root, "http.jsonl");

writeFileSync(
  mcp,
  [
    JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      method: "tools/list",
      params: {}
    }),
    JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      result: {
        tools: []
      }
    })
  ].join("\n") + "\n"
);

writeFileSync(
  browser,
  JSON.stringify({
    direction: "effect",
    type: "navigation",
    url: "https://example.invalid"
  }) + "\n"
);

writeFileSync(
  http,
  JSON.stringify({
    direction: "request",
    method: "POST",
    path: "/mcp"
  }) + "\n"
);

function run(script, args) {
  const result = spawnSync(
    process.execPath,
    [resolve(script), ...args],
    {
      cwd: root,
      encoding: "utf8",
      env: process.env
    }
  );

  if (result.status !== 0) {
    throw new Error(
      `${script} failed\n${result.stdout}\n${result.stderr}`
    );
  }
}

run("bin/local-command.mjs", [
  process.execPath,
  "-e",
  "console.log('local-command-ok')"
]);

run("bin/mcp-stdio.mjs", [mcp]);
run("bin/browser-agent.mjs", [browser]);
run("bin/mcp-streamable-http.mjs", [http]);

const sessionsRoot = join(
  root,
  ".invocorder",
  "sessions"
);

const sessions = readdirSync(sessionsRoot);

if (sessions.length < 4) {
  throw new Error(
    "expected at least four integration sessions"
  );
}

const latest = sessions
  .map((session) => ({
    session,
    bundle: join(
      sessionsRoot,
      session,
      "replay-bundle.json"
    )
  }))
  .find((entry) => {
    try {
      JSON.parse(
        readFileSync(entry.bundle, "utf8")
      );
      return true;
    } catch {
      return false;
    }
  });

if (!latest) {
  throw new Error(
    "no replay bundle available for ingestion smoke"
  );
}

run(
  "bin/verifrax-ingestion.mjs",
  [latest.bundle]
);

console.log(
  "INVOCORDER_INTEGRATION_SMOKE_PASS=true"
);
