import Link from "next/link";
export default function NotFound() {
  return <div className="not-found section-shell"><span className="eyebrow">404 / NOT FOUND</span><h1>That page isn’t <span className="gradient-text">here.</span></h1><p>The page may have moved or the link may be incorrect.</p><Link className="button button-primary" href="/">Back to home</Link></div>;
}
