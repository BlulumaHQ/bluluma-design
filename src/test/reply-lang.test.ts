import { describe, expect, it } from "vitest";
import { replyLang } from "../../worker/reply-lang";

const u = (p: string) => `https://example.com${p}`;
describe("language of the automatic first reply", () => {
  it.each([
    ["/zh/contact", "Hello, I need a website", "zh-Hant"],
    ["/zh", "我们想做网站", "zh-Hant"],
    ["/zh-cn/contact", "我們想做網站", "zh-Hans"],
    ["/cn/contact", "Hello", "zh-Hans"],
    ["/contact", "Hello, I need a website", "en"],
    ["/contact", "你好，我們想做網站，請問多少錢？", "zh-Hant"],
    ["/contact", "你好，我们想做网站，请问多少钱？", "zh-Hans"],
    ["/contact", "想做 website 和 logo，请报价", "zh-Hans"],
    ["/contact", "We run 龍鳳餐廳 and need a new menu", "en"],
    ["/zhongshan", "Hello", "en"],
  ])("%s + %s -> %s", (path, text, want) => expect(replyLang(u(path), text)).toBe(want));
  it("uses the name only when there is no message", () => {
    expect(replyLang(u("/"), "", "陳先生")).toBe("zh-Hant");
    expect(replyLang(u("/"), "", "陈先生")).toBe("zh-Hans");
    expect(replyLang(u("/"), "Please call me", "陳先生")).toBe("en");
  });
  it("asks the browser when the text fits both scripts", () => {
    expect(replyLang(u("/"), "你好", "", "zh-CN,zh;q=0.9")).toBe("zh-Hans");
    expect(replyLang(u("/"), "你好", "", "zh-TW,zh;q=0.9")).toBe("zh-Hant");
    expect(replyLang("", "你好")).toBe("zh-Hant");
  });
  it("ignores links when counting English words", () => {
    expect(replyLang(u("/"), "看看 https://www.my-shop-example.com/a/b/c")).toBe("zh-Hant");
  });
});
