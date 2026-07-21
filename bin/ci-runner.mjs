#!/usr/bin/env node
import { runInvocorder } from "./run-invocorder.mjs";
runInvocorder(["capture", "--", ...process.argv.slice(2)]);
