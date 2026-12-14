"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useSyncExternalStore } from "react";
import {
  AudioLines,
  House,
  Search,
  Heart,
  ListMusic,
  ArrowUpRight,
  Moon,
  Sun,
  Menu,
  X,
  ChevronRight,
} from "lucide-react";
import { categories } from "@/lib/catalogue";
const subscribeTheme = (callback: () => void) => {
  window.addEventListener("bohra-theme-change", callback);
  return () => window.removeEventListener("bohra-theme-change", callback);
};
export function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname(),
    [open, setOpen] = useState(false);
  const dark = useSyncExternalStore(
    subscribeTheme,
    () => document.documentElement.dataset.theme === "dark",
    () => false,
  );
  const toggleTheme = () => {
    const next = !dark;
    document.documentElement.dataset.theme = next ? "dark" : "light";
    try {
      localStorage.setItem("bohra-theme", next ? "dark" : "light");
    } catch {}
    window.dispatchEvent(new Event("bohra-theme-change"));
  };
  const close = () => setOpen(false);
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <div className="mobile-header">
        <Link href="/" className="brand">
          <span className="brand-mark">
            <AudioLines size={22} />
          </span>
          <span>
            Bohra Marsiya<small>A LIVING COLLECTION</small>
          </span>
        </Link>
        <button
          className="icon-button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <button
          className="sidebar-backdrop"
          aria-label="Close navigation"
          onClick={close}
        />
      )}
      <aside className={`sidebar ${open ? "is-open" : ""}`}>
        <Link href="/" className="brand" onClick={close}>
          <span className="brand-mark">
            <AudioLines size={25} />
          </span>
          <span>
            Bohra Marsiya<small>A LIVING COLLECTION</small>
          </span>
        </Link>
        <nav aria-label="Main navigation">
          <p className="nav-label">YOUR LISTENING SPACE</p>
          {[
            { href: "/", name: "Discover", Icon: House },
            { href: "/search", name: "Search library", Icon: Search },
            { href: "/favourites", name: "Favourites", Icon: Heart },
            { href: "/queue", name: "Your queue", Icon: ListMusic },
          ].map(({ href, name, Icon }) => (
            <Link
              key={href}
              href={href}
              onClick={close}
              aria-current={path === href ? "page" : undefined}
              className={`nav-link ${path === href ? "active" : ""}`}
            >
              <Icon size={18} />
              {name}
              {path === href && <span className="nav-dot" />}
            </Link>
          ))}
          <p className="nav-label category-label">THE COLLECTION</p>
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/category/${c.slug}`}
              onClick={close}
              aria-current={path === `/category/${c.slug}` ? "page" : undefined}
              className={`nav-link category-nav ${path === `/category/${c.slug}` ? "active" : ""}`}
            >
              <span className={`category-dot ${c.color}`} />
              {c.name}
              <span className="nav-arabic" lang="ar" dir="rtl">
                {c.arabic}
              </span>
            </Link>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="sidebar-note">
            <span className="little-star">✧</span>
            <p>
              Rooted in tradition.
              <br />
              Always within reach.
            </p>
          </div>
          <div className="sidebar-footer">
            <Link href="/about" onClick={close}>
              About & credits <ArrowUpRight size={13} />
            </Link>
            <button
              className="icon-button"
              aria-label={dark ? "Use light mode" : "Use dark mode"}
              onClick={toggleTheme}
            >
              {dark ? <Sun size={17} /> : <Moon size={17} />}
            </button>
          </div>
        </div>
      </aside>
      <div className="main-shell">
        <header className="topbar">
          <div className="breadcrumb">
            <span>The collection</span>
            <ChevronRight size={13} />
            <strong>
              {path === "/"
                ? "Discover"
                : path.startsWith("/category/")
                  ? categories.find((c) => path.endsWith(c.slug))?.name
                  : path.startsWith("/item/")
                    ? "Recitation"
                    : path.slice(1).replace(/^\w/, (c) => c.toUpperCase())}
            </strong>
          </div>
          <Link className="top-search" href="/search">
            <Search size={16} />
            <span>Find a recitation</span>
            <span className="search-key">⌕</span>
          </Link>
          <span className="community-label">
            FOR THE DAWOODI BOHRA COMMUNITY
          </span>
        </header>
        <main id="main-content">{children}</main>
        <footer className="site-footer">
          <span>
            Bohra Marsiya <span className="footer-separator">/</span> A
            collection for the heart.
          </span>
          <Link href="/about">
            With gratitude to the original voices <ArrowUpRight size={12} />
          </Link>
        </footer>
      </div>
    </>
  );
}
