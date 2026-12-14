import Link from "next/link";
export default function NotFound() {
  return (
    <div className="page empty-state">
      <p className="eyebrow">404</p>
      <h1>This page isn’t in the collection.</h1>
      <p>Return to the library to find a recitation.</p>
      <Link href="/" className="button primary">
        Discover the collection
      </Link>
    </div>
  );
}
