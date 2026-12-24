/** Chinese lines may break inside a word. Keep each clause in one piece so lines only break after punctuation. */
export function Phrase({ children }: { children: string }) {
  if (!/[\u4e00-\u9fff]/.test(children)) return <>{children}</>;
  return <>{children.split(/(?<=[，、：])/).map((part, i) => <span key={i} className="inline-block">{part}</span>)}</>;
}
