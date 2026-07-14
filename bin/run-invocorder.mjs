import { spawnSync } from "node:child_process";

export function runInvocorder(
  args,
  options = {}
) {
  const explicit =
    process.env.INVOCORDER_BIN;

  const command = explicit
    ? process.execPath
    : "invocorder";

  const commandArgs = explicit
    ? [explicit, ...args]
    : args;

  const result = spawnSync(
    command,
    commandArgs,
    {
      stdio: options.capture
        ? ["ignore", "pipe", "pipe"]
        : "inherit",
      encoding: options.capture
        ? "utf8"
        : undefined,
      cwd: options.cwd ?? process.cwd(),
      env: {
        ...process.env,
        ...(options.env ?? {})
      }
    }
  );

  if (options.capture) {
    return result;
  }

  process.exitCode =
    result.status ?? 1;

  return result;
}
