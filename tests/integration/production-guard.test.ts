import { spawnSync } from "node:child_process";
import process from "node:process";
import { describe, expect, it } from "@jest/globals";

function runPendingGuard(deployEnvironment: string) {
  return spawnSync(
    process.execPath,
    ["--import", "tsx", "scripts/check-pending.mjs"],
    {
      cwd: process.cwd(),
      encoding: "utf8",
      env: {
        ...process.env,
        DEPLOY_ENV: deployEnvironment,
      },
    },
  );
}

describe("production pending-value guard", () => {
  it("allows preview builds while owner values are pending", () => {
    const result = runPendingGuard("preview");

    expect(result.status).toBe(0);
    expect(result.stdout).toContain("skipped outside production");
  });

  it("blocks production builds until required values are confirmed", () => {
    const result = runPendingGuard("production");

    expect(result.status).toBe(1);
    expect(result.stderr).toContain("Production build blocked");
    expect(result.stderr).toContain("phone");
    expect(result.stderr).toContain("heroContentApproval");
  });
});
