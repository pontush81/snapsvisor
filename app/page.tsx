import Link from "next/link";
import { songs } from "@/lib/songs";

function SongCard({
  nr,
  slug,
  title,
  melody,
  chords,
  mode,
}: {
  nr: number;
  slug: string;
  title: string;
  melody: string;
  chords: string[];
  mode: "enkel" | "inline";
}) {
  return (
    <Link
      href={`/visa/${slug}`}
      className="group flex items-center gap-4 rounded-2xl border border-border bg-surface p-4 transition-colors active:bg-surface-2 hover:border-accent/50"
    >
      <span className="font-display text-2xl font-semibold text-accent/80 w-8 text-right shrink-0">
        {nr}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-display text-lg font-semibold leading-tight">
          {title}
        </span>
        <span className="mt-0.5 block truncate text-sm text-muted">
          {melody}
        </span>
        <span className="mt-2 flex flex-wrap items-center gap-1.5">
          {chords.map((c) => (
            <span
              key={c}
              className="rounded-md border border-border bg-surface-2 px-1.5 py-0.5 font-mono text-xs font-bold text-chord"
            >
              {c}
            </span>
          ))}
          {mode === "enkel" && (
            <span className="ml-1 text-xs text-muted">kanon — vampa</span>
          )}
        </span>
      </span>
      <span
        aria-hidden
        className="text-muted transition-transform group-active:translate-x-0.5"
      >
        ›
      </span>
    </Link>
  );
}

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-xl px-4 pb-16">
      <header className="pt-12 pb-8 text-center">
        <p aria-hidden className="text-5xl">
          🦞
        </p>
        <h1 className="mt-3 font-display text-5xl font-black tracking-tight">
          Kräftskiva
        </h1>
        <p className="mt-3 text-balance text-muted">
          {songs.length} klassiska snapsvisor — med texter och gitarrackord.
        </p>
      </header>

      <section aria-label="Visorna">
        <div className="flex flex-col gap-3">
          {songs.map((s, i) => (
            <SongCard
              key={s.slug}
              nr={i + 1}
              slug={s.slug}
              title={s.title}
              melody={s.melody}
              chords={s.chords}
              mode={s.mode}
            />
          ))}
        </div>
      </section>

      <section className="mt-8">
        <Link
          href="/allsang"
          className="group flex items-center gap-4 rounded-2xl border border-accent/40 bg-accent/10 p-4 transition-colors active:bg-accent/20"
        >
          <span aria-hidden className="text-2xl">
            🎸
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-display text-lg font-semibold leading-tight">
              Allsång till gitarren
            </span>
            <span className="mt-0.5 block text-sm text-muted">
              Ackordföljder + länkar till text & ackord — svenskt och engelskt
            </span>
          </span>
          <span aria-hidden className="text-muted">
            ›
          </span>
        </Link>
      </section>
    </main>
  );
}
