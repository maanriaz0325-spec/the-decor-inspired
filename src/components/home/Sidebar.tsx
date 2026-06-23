import Link from "next/link";
import { getPopular } from "@/lib/content";

// Homepage sidebar: a "Most Popular" ranked list.
export function Sidebar() {
  const popular = getPopular(5);
  if (popular.length === 0) return null;
  return (
    <aside className="sidebar">
      <h3>Most Popular</h3>
      <ol>
        {popular.map((post) => (
          <li key={post.url}>
            <Link href={post.url}>{post.title}</Link>
          </li>
        ))}
      </ol>
    </aside>
  );
}
