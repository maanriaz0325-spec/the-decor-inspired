import { Ph } from "@/components/Ph";
import { SaveToPin } from "@/components/post/SaveToPin";
import { renderInline } from "@/lib/markdown";
import type { Look as LookType } from "@/lib/types";

// One listicle item: numbered H2 + vertical 2:3 image + two short paragraphs.
// Each image is independently pinnable - the biggest Pinterest win, since one
// listicle exposes 8-12 save points instead of one.
export function Look({
  look,
  n,
  priority = false,
  pagePath,
  tags = [],
  context,
}: {
  look: LookType;
  n: number;
  priority?: boolean;
  pagePath?: string;
  tags?: string[];
  context?: string;
}) {
  return (
    <>
      <h2 id={look.slug}>
        <span className="num">{n}.</span> {look.name}
      </h2>
      <Ph src={look.image} alt={look.alt} ratio="2x3" priority={priority} sizes="(max-width: 480px) 100vw, 430px">
        {pagePath && look.image ? (
          <SaveToPin
            pagePath={pagePath}
            imageSrc={look.image}
            description={context ? `${look.name} · ${context}` : look.name}
            tags={tags}
          />
        ) : null}
      </Ph>
      <p>{renderInline(look.what)}</p>
      <p>{renderInline(look.tip)}</p>
    </>
  );
}
