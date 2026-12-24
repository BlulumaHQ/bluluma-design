/** Something that can really be a website address: abc.com, www.abc.ca/page, https://facebook.com/mypage. */
const HOST = /^(?:[\p{L}\p{N}](?:[\p{L}\p{N}-]{0,61}[\p{L}\p{N}])?\.)+(?:xn--[a-z0-9-]{2,59}|\p{L}{2,63})$/u;

export function isWebsiteUrl(value: string): boolean {
  const host = value
    .trim()
    .replace(/^https?:\/\//i, "")
    .split(/[/?#]/)[0]
    .replace(/:\d+$/, "")
    .replace(/\.$/, "");
  return HOST.test(host);
}
