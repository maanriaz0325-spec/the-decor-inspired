// Auto table of contents for a post's looks. Plain anchors (no client JS).
export function Toc({ items }: { items: { id: string; name: string }[] }) {
  if (items.length < 3) return null;
  return (
    <nav className="toc" aria-label="In this guide">
      <h2>In this guide</h2>
      <ol>
        {items.map((it) => (
          <li key={it.id}>
            <a href={`#${it.id}`}>{it.name}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
