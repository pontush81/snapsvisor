import type { Metadata } from "next";
import Link from "next/link";
import { allsangSongs, type AllsangSong } from "@/lib/allsang";

export const metadata: Metadata = {
  title: "Peters allsång — Kräftskiva",
  description:
    "Allsångslåtar med ackordföljder, capo-tips och länkar till text och ackord.",
};

function SongCard({ song }: { song: AllsangSong }) {
  return (
    <a
      href={song.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center gap-4 rounded-2xl border border-border bg-surface p-4 transition-colors active:bg-surface-2 hover:border-accent/50"
    >
      <span className="min-w-0 flex-1">
        <span className="block font-display text-lg font-semibold leading-tight">
          {song.title}
        </span>
        <span className="mt-0.5 block truncate text-sm text-muted">
          {song.artist}
        </span>
        <span className="mt-2 flex flex-wrap items-center gap-1.5">
          {song.chords.map((c) => (
            <span
              key={c}
              className="rounded-md border border-border bg-surface-2 px-1.5 py-0.5 font-mono text-xs font-bold text-chord"
            >
              {c}
            </span>
          ))}
          {song.capo && (
            <span className="rounded-md border border-accent/40 bg-accent/10 px-1.5 py-0.5 text-xs font-semibold text-accent-soft">
              {song.capo}
            </span>
          )}
        </span>
        {song.hint && (
          <span className="mt-1.5 block text-xs text-muted">{song.hint}</span>
        )}
      </span>
      <span className="shrink-0 text-right">
        <span className="block text-xs text-muted">{song.urlLabel}</span>
        <span aria-hidden className="text-muted">
          ↗
        </span>
      </span>
    </a>
  );
}

export default function AllsangPage() {
  const svenska = allsangSongs.filter((s) => s.lang === "sv");
  const engelska = allsangSongs.filter((s) => s.lang === "en");

  return (
    <main className="mx-auto w-full max-w-xl px-4 pb-16">
      <nav className="pt-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-2 text-sm text-muted active:bg-surface-2"
        >
          ← Snapsvisorna
        </Link>
      </nav>

      <header className="mt-8">
        <p aria-hidden className="text-4xl">
          🎸
        </p>
        <h1 className="mt-2 font-display text-4xl font-black leading-tight tracking-tight">
          Peters allsång
        </h1>
        <p className="mt-3 text-muted">
          Glada och upptempo — hela bordet ska sjunga. Ackordföljder och
          capo-tips här; texterna är skyddade och ligger bakom länkarna, som
          öppnas direkt i mobilen. Följderna är vanliga kompversioner och kan
          skilja sig från originalet.
        </p>
      </header>

      <section aria-labelledby="sv-h" className="mt-8">
        <h2
          id="sv-h"
          className="mb-3 font-display text-sm font-semibold uppercase tracking-[0.2em] text-accent"
        >
          Svenskt
        </h2>
        <div className="flex flex-col gap-3">
          {svenska.map((s) => (
            <SongCard key={s.title} song={s} />
          ))}
        </div>
      </section>

      <section aria-labelledby="en-h" className="mt-10">
        <h2
          id="en-h"
          className="mb-3 font-display text-sm font-semibold uppercase tracking-[0.2em] text-accent"
        >
          Engelskt
        </h2>
        <div className="flex flex-col gap-3">
          {engelska.map((s) => (
            <SongCard key={s.title} song={s} />
          ))}
        </div>
      </section>
    </main>
  );
}
