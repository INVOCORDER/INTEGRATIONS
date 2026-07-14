#!/usr/bin/env node

import fs from "node:fs";
import { runInvocorder } from "./run-invocorder.mjs";

const bundlePath = process.argv[2];
const endpoint =
  process.argv[3] ??
  process.env.VERIFRAX_INGESTION_ENDPOINT;

if (!bundlePath) {
  throw new Error(
    "usage: invocorder-verifrax-ingest <replay-bundle.json> [endpoint]"
  );
}

const verification = runInvocorder(
  ["verify-bundle", bundlePath],
  { capture: true }
);

if (verification.stdout) {
  process.stdout.write(verification.stdout);
}

if (verification.stderr) {
  process.stderr.write(verification.stderr);
}

if (verification.status !== 0) {
  process.exit(verification.status ?? 1);
}

if (!endpoint) {
  console.log(
    "INVOCORDER_VERIFRAX_INGESTION_VERIFY_ONLY=true"
  );
  process.exit(0);
}

const token =
  process.env.VERIFRAX_INGESTION_TOKEN;

const bundle = JSON.parse(
  fs.readFileSync(bundlePath, "utf8")
);

const response = await fetch(endpoint, {
  method: "POST",
  headers: {
    "content-type": "application/json",
    ...(token
      ? {
          authorization: `Bearer ${token}`
        }
      : {})
  },
  body: JSON.stringify(bundle)
});

console.log(JSON.stringify({
  status:
    response.ok
      ? "INVOCORDER_VERIFRAX_INGESTION_ACCEPTED"
      : "INVOCORDER_VERIFRAX_INGESTION_REJECTED",
  http_status: response.status,
  endpoint
}, null, 2));

process.exitCode =
  response.ok ? 0 : 1;
