#!/usr/bin/env node
import { runInvocorder } from "./run-invocorder.mjs";
const file = process.argv[2];
if (!file) throw new Error("usage: invocorder-mcp-stdio <jsonl-file>");
runInvocorder(["mcp-stdio-file", file]);
