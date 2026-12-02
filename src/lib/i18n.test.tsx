import { describe, expect, it } from "vitest";
import { HEALTHCARE_PLANS, PACKAGES, REALTOR_PLANS } from "./packagePricing";

describe("industry package pricing", () => {
  it("keeps the approved Nov 2026 prices", () => {
    expect([PACKAGES.healthcare.setup, PACKAGES.healthcare.monthly]).toEqual(["$1,688", "$168"]);
    expect([PACKAGES.realtor.setup, PACKAGES.realtor.monthly]).toEqual(["$1,288", "$98"]);
    expect(PACKAGES.presale.quoteOnly).toBe(true);
  });
});

import { heroTranslations } from "./heroTranslations";
import { routeMetaFor } from "./seoRoutes";

describe("Nov 2026 copy and SEO", () => {
  it("has Chinese for every new hero string", () => {
    for (const [key, v] of Object.entries(heroTranslations)) expect(v.zh, key).toBeTruthy();
  });
  it("keeps landing-page meta descriptions in sync with prices", () => {
    expect(routeMetaFor("/healthcare")?.en.description).toContain(HEALTHCARE_PLANS[0].setup);
    expect(routeMetaFor("/healthcare")?.en.description).toContain(PACKAGES.healthcare.monthly);
    expect(routeMetaFor("/real-estate")?.en.description).toContain(REALTOR_PLANS[0].setup);
    expect(routeMetaFor("/real-estate")?.en.description).toContain(PACKAGES.realtor.monthly);
    expect(routeMetaFor("/presale")?.en.description).not.toMatch(/\$\d/);
    expect(routeMetaFor("/pricing")?.en.description).not.toContain("$1,500");
  });
});
