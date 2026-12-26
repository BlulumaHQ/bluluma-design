/** /zh/pricing and /zh-cn/pricing -> /pricing */
export const stripVariant = (pathname: string) => pathname.replace(/^\/zh(-cn)?(?=\/|$)/, "").replace(/\/+$/, "") || "/";
