import { describe, expect, it } from "@jest/globals";
import {
  getConfirmedValue,
  getPendingSiteValues,
  siteConfig,
  type SiteValue,
} from "@/config/site";

describe("site configuration", () => {
  it("keeps pending values unpublished", () => {
    for (const setting of Object.values(siteConfig)) {
      expect(setting.status).toBe("pending");
      expect(setting.value).toBeNull();
    }

    expect(getConfirmedValue(siteConfig.phone)).toBeNull();
    expect(getConfirmedValue(siteConfig.demoList)).toBeNull();
  });

  it("returns only values explicitly marked confirmed", () => {
    const confirmed: SiteValue<string> = {
      value: "confirmed value",
      status: "confirmed",
    };
    const empty: SiteValue<string> = { value: null, status: "confirmed" };

    expect(getConfirmedValue(confirmed)).toBe("confirmed value");
    expect(getConfirmedValue(empty)).toBeNull();
  });

  it("lists pending and confirmed-but-empty values for the production guard", () => {
    const configuration = {
      pending: { value: null, status: "pending" },
      confirmed: { value: "ready", status: "confirmed" },
      empty: { value: null, status: "confirmed" },
    } satisfies Readonly<Record<string, SiteValue<unknown>>>;

    expect(getPendingSiteValues(configuration)).toEqual(["pending", "empty"]);
    expect(getPendingSiteValues()).toEqual(Object.keys(siteConfig));
  });
});
