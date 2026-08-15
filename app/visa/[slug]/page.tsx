import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getNeighbours, getSong, songs } from "@/lib/songs";
import ChordDiagram from "@/components/ChordDiagram";
import TextSizer from "@/components/TextSizer";

export function generateStaticParams() {
  return songs.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/visa/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const song = getSong(slug);
  if (!song) return {};
  return {
    title: `${song.title} — Snapsvisor`,
    description: `${song.title} (melodi: ${song.melody}) med text och gitarrackord.`,
  };
}

export default async function SongPage({ params }: PageProps<"/visa/[slug]">) {
  const { slug } = await params;
  const song = getSong(slug);
  if (!song) notFound();

  const nr = songs.findIndex((s) => s.slug === song.slug) + 1;
  const { prev, next } = getNeighbours(song.slug);

  return (
    <main className="mx-auto w-full max-w-xl px-4 pb-16">
      <nav className="pt-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-2 text-sm text-muted active:bg-surface-2"
        >
          ← Alla visor
        </Link>
      </nav>

      <header className="mt-6">
        <p className="font-display text-sm font-semibold text-accent">
          Nº {nr}
        </p>
        <h1 className="mt-1 font-display text-4xl font-black leading-tight tracking-tight">
          {song.title}
        </h1>
        <dl className="mt-4 flex flex-col gap-1 text-sm text-muted">
          <div className="flex gap-2">
            <dt className="shrink-0 font-semibold text-ink/80">Melodi:</dt>
            <dd>{song.melody}</dd>
          </div>
          <div className="flex gap-4">
            <div className="flex gap-2">
              <dt className="font-semibold text-ink/80">Tonart:</dt>
              <dd>{song.key}</dd>
            </div>
            {song.time && (
              <div className="flex gap-2">
                <dt className="font-semibold text-ink/80">Takt:</dt>
                <dd>{song.time}</dd>
              </div>
            )}
          </div>
        </dl>
        <div className="mt-4 flex flex-wrap gap-2">
          {song.chords.map((c) => (
            <a
              key={c}
              href="#ackord"
              className="rounded-lg border border-border bg-surface-2 px-2.5 py-1.5 font-mono text-base font-bold text-chord"
            >
              {c}
            </a>
          ))}
        </div>
        {song.hint && (
          <p className="mt-4 rounded-xl border border-accent/30 bg-accent/10 p-3 text-sm leading-relaxed">
            <span className="font-semibold text-accent-soft">Så spelar du: </span>
            {song.hint}
          </p>
        )}
      </header>

      <section className="mt-8" aria-label="Text och ackord">
        <TextSizer>
          {song.mode === "inline" ? (
            <div className="overflow-x-auto rounded-2xl border border-border bg-surface p-4">
              {song.sections.map((section, si) => (
                <div key={si} className={si > 0 ? "mt-6" : undefined}>
                  {section.map((line, li) => (
                    <div key={li} className={li > 0 ? "mt-2" : undefined}>
                      {line.c && (
                        <pre className="font-mono text-[0.95em] font-bold leading-snug text-chord">
                          {line.c}
                        </pre>
                      )}
                      <pre className="font-mono text-[0.95em] leading-snug">
                        {line.t}
                      </pre>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-border bg-surface p-5">
              {song.sections.map((section, si) => (
                <p
                  key={si}
                  className={`text-[1.15em] leading-relaxed ${si > 0 ? "mt-5" : ""}`}
                >
                  {section.map((line, li) => (
                    <span key={li} className="block">
                      {line.t}
                    </span>
                  ))}
                </p>
              ))}
            </div>
          )}
        </TextSizer>
        {song.note && (
          <p className="mt-4 text-sm italic leading-relaxed text-muted">
            🏮 {song.note}
          </p>
        )}
      </section>

      <section id="ackord" className="mt-10" aria-label="Ackordtabeller">
        <h2 className="mb-3 font-display text-sm font-semibold uppercase tracking-[0.2em] text-accent">
          Grepp
        </h2>
        <div className="flex flex-wrap gap-4 rounded-2xl border border-border bg-surface p-4">
          {song.chords.map((c) => (
            <ChordDiagram key={c} name={c} />
          ))}
        </div>
      </section>

      <nav className="mt-10 flex gap-3" aria-label="Bläddra mellan visor">
        {prev ? (
          <Link
            href={`/visa/${prev.slug}`}
            className="flex-1 rounded-2xl border border-border bg-surface p-4 active:bg-surface-2"
          >
            <span className="block text-xs text-muted">← Föregående</span>
            <span className="mt-1 block truncate font-display font-semibold">
              {prev.title}
            </span>
          </Link>
        ) : (
          <span className="flex-1" />
        )}
        {next ? (
          <Link
            href={`/visa/${next.slug}`}
            className="flex-1 rounded-2xl border border-border bg-surface p-4 text-right active:bg-surface-2"
          >
            <span className="block text-xs text-muted">Nästa →</span>
            <span className="mt-1 block truncate font-display font-semibold">
              {next.title}
            </span>
          </Link>
        ) : (
          <span className="flex-1" />
        )}
      </nav>
    </main>
  );
}
