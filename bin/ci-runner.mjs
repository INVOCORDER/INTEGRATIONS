#!/usr/bin/env node
import { runInvocorder } from "./run-invocorder.mjs";
runInvocorder(["run", "--", ...process.argv.slice(2)]);
