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
          {mode === "inline" && (
            <span className="ml-1 text-xs text-muted">ackord i texten</span>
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
  const snapsvisor = songs.filter((s) => s.category === "snapsvisa");
  const allsang = songs.filter((s) => s.category === "allsang");

  return (
    <main className="mx-auto w-full max-w-xl px-4 pb-16">
      <header className="pt-12 pb-8 text-center">
        <p aria-hidden className="text-5xl">
          🦞
        </p>
        <h1 className="mt-3 font-display text-5xl font-black tracking-tight">
          Snapsvisor
        </h1>
        <p className="mt-3 text-balance text-muted">
          {songs.length} klassiker till kräftskivan — med texter och
          gitarrackord.
        </p>
        <div className="mx-auto mt-6 max-w-md rounded-xl border border-border bg-surface p-3 text-left text-sm text-muted">
          <p>
            <span className="font-mono font-bold text-chord">C&thinsp;G7</span>{" "}
            överst = enkel visa, kompa efter tipset.
          </p>
          <p className="mt-1">
            <span className="italic">”Ackord i texten”</span> = ackorden står
            radvis ovanför texten, som en tab.
          </p>
        </div>
      </header>

      <section aria-labelledby="snapsvisor-h">
        <h2
          id="snapsvisor-h"
          className="mb-3 font-display text-sm font-semibold uppercase tracking-[0.2em] text-accent"
        >
          Snapsvisor
        </h2>
        <div className="flex flex-col gap-3">
          {snapsvisor.map((s, i) => (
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

      <section aria-labelledby="allsang-h" className="mt-10">
        <h2
          id="allsang-h"
          className="mb-3 font-display text-sm font-semibold uppercase tracking-[0.2em] text-accent"
        >
          Allsång i skymningen
        </h2>
        <div className="flex flex-col gap-3">
          {allsang.map((s, i) => (
            <SongCard
              key={s.slug}
              nr={snapsvisor.length + i + 1}
              slug={s.slug}
              title={s.title}
              melody={s.melody}
              chords={s.chords}
              mode={s.mode}
            />
          ))}
        </div>
      </section>

      <footer className="mt-12 text-center text-xs text-muted">
        <p>
          Traditionella texter i vanligt förekommande varianter — snapsvisor
          lever i muntlig tradition.
        </p>
        <p className="mt-1">Skål! 🥂</p>
      </footer>
    </main>
  );
}
