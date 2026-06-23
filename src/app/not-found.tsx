import Link from "next/link";

export default function NotFound() {
  return (
    <div className="notfound">
      <h1>404</h1>
      <h2>This page wandered off</h2>
      <p style={{ color: "var(--muted)", margin: "12px 0 22px" }}>
        The link may be broken or the page may have moved. Let us get you back to something pretty.
      </p>
      <Link className="btn" href="/">
        Back to home
      </Link>
    </div>
  );
}
