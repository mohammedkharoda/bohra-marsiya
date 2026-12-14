import { notFound } from "next/navigation";
import { Suspense } from "react";
import { categories } from "@/lib/catalogue";
import { tracks } from "@/lib/data";
import { Library, PlayAll } from "@/components/Library";
export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return {
    title: categories.find((c) => c.slug === slug)?.name ?? "Collection",
  };
}
export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params,
    c = categories.find((c) => c.slug === slug);
  if (!c) notFound();
  const items = tracks.filter((t) => t.category === c.slug);
  return (
    <div className="page">
      <section className={`collection-header ${c.color}`}>
        <div>
          <p className="eyebrow">THE COLLECTION / {items.length} RECITATIONS</p>
          <h1>{c.name}</h1>
          <p>{c.description}</p>
          <PlayAll items={items} label={`Play all ${c.name}`} />
        </div>
        <span className="collection-arabic" lang="ar" dir="rtl">
          {c.arabic}
        </span>
      </section>
      <Suspense fallback={<p>Loading the collection…</p>}>
        <Library category={c.slug} />
      </Suspense>
    </div>
  );
}
