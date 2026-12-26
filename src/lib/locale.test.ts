import { describe, it, expect } from "vitest";
import { absoluteUrl, langFromPath, localizePath, stripLang, variantFromPath } from "./locale";

describe("locale variants", () => {
  it("detects en / zh / zh-cn from the path", () => {
    expect(variantFromPath("/services")).toBe("en");
    expect(variantFromPath("/zh/services")).toBe("zh");
    expect(variantFromPath("/zh-cn")).toBe("zh-cn");
    expect(variantFromPath("/zh-cn/insights/x")).toBe("zh-cn");
    expect(variantFromPath("/zh-hant")).toBe("en");
    expect(langFromPath("/zh-cn/pricing")).toBe("zh");
  });
  it("strips and swaps prefixes without mixing zh and zh-cn", () => {
    expect(stripLang("/zh-cn/insights/x")).toBe("/insights/x");
    expect(stripLang("/zh-cn")).toBe("/");
    expect(localizePath("/zh/pricing", "zh-cn")).toBe("/zh-cn/pricing");
    expect(localizePath("/zh-cn/pricing", "zh")).toBe("/zh/pricing");
    expect(localizePath("/zh-cn", "en")).toBe("/");
    expect(absoluteUrl("/zh-cn/", "zh-cn")).toBe("https://bluluma.com/zh-cn");
  });
});
