import process from "node:process";
import { getPendingSiteValues } from "../src/config/site.ts";

if (process.env.DEPLOY_ENV !== "production") {
  console.log("Pending-value guard skipped outside production.");
} else {
  const pendingValues = getPendingSiteValues();

  if (pendingValues.length > 0) {
    console.error(
      `Production build blocked; confirm required site values: ${pendingValues.join(", ")}`,
    );
    process.exitCode = 1;
  }
}
