#!/usr/bin/env node
import { runInvocorder } from "./run-invocorder.mjs";
const file = process.argv[2];
if (!file) throw new Error("usage: invocorder-browser-events <jsonl-file>");
runInvocorder(["record-jsonl", "browser", file, "browser-event"]);
