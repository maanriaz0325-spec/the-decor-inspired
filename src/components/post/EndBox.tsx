import { renderInline } from "@/lib/markdown";

export function EndBox({ heading, outro, tags }: { heading: string; outro: string; tags: string[] }) {
  return (
    <aside className="end-box">
      <h2>{heading}</h2>
      <p>{renderInline(outro)}</p>
      {tags.length > 0 && (
        <div className="tags">
          {tags.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      )}
    </aside>
  );
}
