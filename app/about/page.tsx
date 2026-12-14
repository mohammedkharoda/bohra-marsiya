import { ArrowUpRight, AudioLines } from "lucide-react";
import { tracks } from "@/lib/data";
export const metadata = { title: "About & credits" };
export default function AboutPage() {
  const publishers = [...new Set(tracks.map((t) => t.sourceCredit))].map(
    (name) => ({ name, items: tracks.filter((t) => t.sourceCredit === name) }),
  );
  return (
    <div className="page about-page">
      <div className="page-heading">
        <p className="eyebrow">WITH CARE. WITH GRATITUDE.</p>
        <h1>Keeping the connection alive.</h1>
        <p>A listening space for the Dawoodi Bohra community.</p>
      </div>
      <div className="about-intro">
        <span className="brand-mark">
          <AudioLines size={30} />
        </span>
        <p>
          Bohra Marsiya brings public recitations together in a simple,
          continuous listening experience. From the remembrance of Imam Husain
          AS to daily duas, our aim is to make a familiar voice a little easier
          to find.
        </p>
      </div>
      <section className="prose">
        <h2>The voices belong to their publishers.</h2>
        <p>
          This is an independent collection, not an official service of Dawat,
          Aljamea-tus-Saifiyah or Sautuliman. All recordings, performances,
          texts, names and artwork belong to their respective owners. Inclusion
          does not imply endorsement or a grant of ownership.
        </p>
        <p>
          The current library uses public YouTube embeds. No audio is
          downloaded, extracted, scraped or rehosted. Every recording links to
          its original publication. Direct audio from Saut-ul-Imam or another
          archive will only be added after the site owner has obtained written
          permission.
        </p>
        <h2>Our sources</h2>
        {publishers.map(({ name, items }) => (
          <div className="publisher-card" key={name}>
            <div>
              <h3>{name}</h3>
              <p>
                Public YouTube publications ·{" "}
                {tracks.filter((t) => t.sourceCredit === name).length} linked
                recordings
              </p>
            </div>
            <a
              className="button outline small"
              href={items[0].sourceChannelLink ?? items[0].sourceLink}
              target="_blank"
              rel="noreferrer"
            >
              Visit channel <ArrowUpRight size={15} />
            </a>
          </div>
        ))}
        <h2>A note on listening</h2>
        <p>
          YouTube controls video availability, advertising and embedding
          permissions. A recording can become unavailable or vary by region.
          Playback starts after you tap play, and automatic playback may need
          another tap on some browsers. YouTube playback with the screen locked
          or the browser in the background cannot be guaranteed. This site
          presents audio controls while YouTube still streams the original
          media. Use the source link to open the original recording.
        </p>
        <h2>Words deserve accuracy.</h2>
        <p>
          We have not generated or guessed lyric transcripts, translations or
          individual reciter names. The starter recordings are credited to their
          publishing channel. Verified lyrics and named reciters can be added by
          the site owner. Category and occasion labels are editorial listening
          aids and can be corrected in the catalogue.
        </p>
        <h2>Your library stays on your device.</h2>
        <p>
          Favourites, queue order, volume and listening preferences are saved in
          your browser’s local storage. There is no sign-in or user database.
          Clearing your browser data clears these preferences. Playing a YouTube
          recording connects to YouTube, which handles its own cookies and
          privacy practices.
        </p>
        <h2>Corrections & content requests</h2>
        <p>
          For a correction or removal request, contact the operator through the
          repository linked below. Please include the recitation title, its
          source URL and the change requested. Rights holders can request
          removal from this collection.
        </p>
        <a
          className="text-link"
          href="https://github.com/mohammedkharoda/bohra-marsiya/issues"
          target="_blank"
          rel="noreferrer"
        >
          Project & content requests <ArrowUpRight size={15} />
        </a>
        <details className="credits-list">
          <summary>View every original recording ({tracks.length})</summary>
          <ul>
            {tracks.map((t) => (
              <li key={t.id}>
                <a href={t.sourceLink} target="_blank" rel="noreferrer">
                  {t.title} <ArrowUpRight size={12} />
                </a>
                <small>{t.sourceCredit}</small>
              </li>
            ))}
          </ul>
        </details>
      </section>
    </div>
  );
}
