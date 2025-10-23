import { $ } from "bun";

export const generateSpeedTest = async () => {
  const { stdout, stderr, exitCode } = await $`speedtest-cli --secure`
    .quiet()
    .nothrow();

  if (exitCode !== 0) {
    return { code: exitCode, buffer: stderr };
  }

  return { code: exitCode, buffer: stdout };
};
