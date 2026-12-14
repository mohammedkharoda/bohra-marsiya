import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, Clock3, AudioLines } from "lucide-react";
import { tracks, trackById } from "@/lib/data";
import { categories, occasions } from "@/lib/catalogue";
import { ItemActions } from "@/components/ItemActions";
import { LyricsView } from "@/components/LyricsView";
import { TrackList } from "@/components/ItemCard";
export function generateStaticParams() {
  return tracks.map((t) => ({ id: t.id }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return { title: trackById[id]?.title ?? "Recitation" };
}
export default async function ItemPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params,
    t = trackById[id];
  if (!t) notFound();
  const c = categories.find((c) => c.slug === t.category)!;
  return (
    <div className="page">
      <Link className="back-link" href={`/category/${c.slug}`}>
        <ArrowLeft size={16} />
        Back to {c.name}
      </Link>
      <section className="item-hero">
        <div className={`item-cover ${c.color}`}>
          <span lang="ar" dir="rtl">
            {c.arabic}
          </span>
          <AudioLines size={30} />
          <small>BOHRA MARSIYA</small>
        </div>
        <div className="item-heading">
          <p className="eyebrow">
            {c.name.toUpperCase()} / {occasions[t.occasion]}
          </p>
          <h1>{t.title}</h1>
          {t.titleLisanUdDawat && (
            <p className="item-arabic" lang="ar" dir="rtl">
              {t.titleLisanUdDawat}
            </p>
          )}
          <p>
            {t.reciter}
            <span className="meta-dot">·</span>
            <Clock3 size={14} />
            {t.duration}
          </p>
          <ItemActions track={t} />
        </div>
      </section>
      <div className="source-note">
        <div>
          <span className="eyebrow">ORIGINAL PUBLISHER</span>
          <p>{t.sourceCredit}</p>
        </div>
        <a
          className="text-link"
          href={t.sourceLink}
          target="_blank"
          rel="noreferrer"
        >
          Open on {t.source === "youtube" ? "YouTube" : "source website"}{" "}
          <ExternalLink size={15} />
        </a>
      </div>
      <LyricsView track={t} />
      <section className="related-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">CONTINUE THE MOMENT</p>
            <h2>More from {c.name}</h2>
          </div>
        </div>
        <TrackList
          items={tracks
            .filter((other) => other.category === t.category && other.id !== id)
            .slice(0, 4)}
        />
      </section>
    </div>
  );
}
