import Link from "next/link";
import { ArrowRight, ArrowUpRight, Headphones, Sparkles } from "lucide-react";
import { tracks } from "@/lib/data";
import { CategoryGrid } from "@/components/CategoryGrid";
import { TrackList } from "@/components/ItemCard";
import { PlayAll } from "@/components/Library";
export default function Home() {
  const featured = [
    tracks.find((t) => t.youtubeId === "5RIawmjBcak"),
    tracks.find((t) => t.youtubeId === "wE23Nlmp-X8"),
    tracks.find((t) => t.youtubeId === "2CQIdOYFBwU"),
    tracks.find((t) => t.id === "dua-002"),
  ].filter((t): t is (typeof tracks)[number] => !!t);
  return (
    <div className="page home-page">
      <section className="welcome">
        <div>
          <p className="eyebrow">
            <span className="tiny-line" />
            BISMILLAH AL-RAHMAN AL-RAHIM
          </p>
          <h1>A collection for the heart.</h1>
          <p>Familiar voices. Timeless verses. A moment closer to faith.</p>
        </div>
        <span className="welcome-arabic" lang="ar" dir="rtl">
          بسم الله الرحمن الرحيم
        </span>
      </section>
      <section className="hero">
        <div className="hero-pattern" aria-hidden="true" />
        <div className="hero-copy">
          <p className="eyebrow light">
            <span className="tiny-line" />
            THE VOICE OF REMEMBRANCE
          </p>
          <h2>
            Some words are heard.
            <br />
            Others are <em>felt.</em>
          </h2>
          <p>
            A living collection of recitations, bringing our heritage
            <br className="desktop-break" /> into the rhythm of your everyday.
          </p>
          <div className="hero-buttons">
            <PlayAll
              items={tracks.filter((t) => t.category === "marsiya")}
              label="Begin listening"
              className="button gold"
            />
            <Link className="hero-explore" href="#collections">
              Explore the collection <ArrowRight size={16} />
            </Link>
          </div>
          <div className="hero-footnote">
            <Headphones size={14} />
            <span>{tracks.length} recitations</span>
            <i />
            <span>9 traditions. One connection.</span>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="arch arch-outer">
            <div className="arch arch-inner">
              <span className="arch-top">ذِكْرٌ يُحْيِي الْقُلُوبَ</span>
              <div className="hero-calligraphy" lang="ar" dir="rtl">
                يا حسين
              </div>
              <span className="arch-bottom">IN REMEMBRANCE. IN DEVOTION.</span>
              <span className="arch-star">✧</span>
            </div>
          </div>
        </div>
      </section>
      <section className="collection-section" id="collections">
        <div className="section-heading">
          <div>
            <p className="eyebrow">FIND YOUR MOMENT</p>
            <h2>Many expressions. One devotion.</h2>
          </div>
          <span className="section-note">
            Explore by tradition <ArrowUpRight size={15} />
          </span>
        </div>
        <CategoryGrid />
      </section>
      <section className="featured-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">A PLACE TO BEGIN</p>
            <h2>Selected for your listening</h2>
          </div>
          <Link className="text-link" href="/search">
            View the library <ArrowRight size={16} />
          </Link>
        </div>
        <TrackList items={featured} />
      </section>
      <section className="occasion-banner">
        <div className="occasion-symbol" aria-hidden="true">
          ✧
        </div>
        <div>
          <p className="eyebrow">THROUGH EVERY SEASON OF FAITH</p>
          <h2>A recitation for every occasion.</h2>
          <p>For days of remembrance, celebration and quiet reflection.</p>
        </div>
        <Link
          className="button outline"
          href="/search?occasion=ashara-mubaraka"
        >
          Ashara Mubaraka <ArrowUpRight size={16} />
        </Link>
      </section>
      <section className="recent-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">GROWING WITH CARE</p>
            <h2>Recently added</h2>
          </div>
          <PlayAll
            items={tracks.slice(0, 5)}
            label="Play all"
            className="button small outline"
          />
        </div>
        <TrackList items={tracks.slice(0, 5)} />
      </section>
      <div className="home-credit">
        <Sparkles size={18} />
        <p>
          Preserving the connection. Honouring the voices.
          <br />
          <span>
            Every recitation links to its original publisher.{" "}
            <Link href="/about">Read our credits.</Link>
          </span>
        </p>
      </div>
    </div>
  );
}
