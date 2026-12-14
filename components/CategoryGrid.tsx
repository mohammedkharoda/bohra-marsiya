import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { categories } from "@/lib/catalogue";
import { tracks } from "@/lib/data";
export function CategoryGrid() {
  return (
    <div className="category-grid">
      {categories.map((c) => (
        <Link
          className={`category-card ${c.color}`}
          key={c.slug}
          href={`/category/${c.slug}`}
        >
          <div className="category-card-top">
            <span className="category-calligraphy" lang="ar" dir="rtl">
              {c.arabic}
            </span>
            <ArrowUpRight size={18} />
          </div>
          <div>
            <h3>{c.name}</h3>
            <span>
              {tracks.filter((t) => t.category === c.slug).length} recitations
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
