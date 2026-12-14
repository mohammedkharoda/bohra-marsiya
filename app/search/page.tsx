import { Suspense } from "react";
import { Library } from "@/components/Library";
export const metadata = { title: "Search the library" };
export default function SearchPage() {
  return (
    <div className="page">
      <div className="page-heading">
        <p className="eyebrow">A VERSE IS NEVER FAR AWAY</p>
        <h1>Search the library</h1>
        <p>
          Find a familiar title, discover a voice, or explore something new.
        </p>
      </div>
      <Suspense fallback={<p>Loading search…</p>}>
        <Library search />
      </Suspense>
    </div>
  );
}
