// Ackorddiagram som ren SVG — inga externa beroenden.
// Grepp anges sträng för sträng från låg E till hög e:
// siffra = band, 0 = lös sträng, x = spelas ej.

const FINGERINGS: Record<string, string> = {
  C: "x32010",
  C7: "x32310",
  D: "xx0232",
  D7: "xx0212",
  Dm: "xx0231",
  E7: "020100",
  Em: "022000",
  F: "xx3211",
  G: "320003",
  G7: "320001",
  A7: "x02020",
  Am: "x02210",
  B7: "x21202",
};

const W = 88;
const H = 104;
const LEFT = 12;
const TOP = 26;
const STRING_GAP = (W - 2 * LEFT) / 5;
const FRET_GAP = 17;
const FRETS = 4;

export default function ChordDiagram({ name }: { name: string }) {
  const fingering = FINGERINGS[name];
  if (!fingering) return null;

  const strings = fingering.split("");

  return (
    <div className="flex flex-col items-center gap-1">
      <svg
        width={W}
        height={H}
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={`Ackordet ${name}`}
      >
        {/* sadel */}
        <rect
          x={LEFT}
          y={TOP - 3}
          width={W - 2 * LEFT}
          height={3}
          rx={1}
          fill="var(--ink)"
        />
        {/* band */}
        {Array.from({ length: FRETS }, (_, i) => (
          <line
            key={`f${i}`}
            x1={LEFT}
            y1={TOP + (i + 1) * FRET_GAP}
            x2={W - LEFT}
            y2={TOP + (i + 1) * FRET_GAP}
            stroke="var(--border)"
            strokeWidth={1}
          />
        ))}
        {/* strängar */}
        {Array.from({ length: 6 }, (_, i) => (
          <line
            key={`s${i}`}
            x1={LEFT + i * STRING_GAP}
            y1={TOP}
            x2={LEFT + i * STRING_GAP}
            y2={TOP + FRETS * FRET_GAP}
            stroke="var(--muted)"
            strokeWidth={1}
          />
        ))}
        {/* markeringar */}
        {strings.map((s, i) => {
          const x = LEFT + i * STRING_GAP;
          if (s === "x") {
            return (
              <text
                key={i}
                x={x}
                y={TOP - 8}
                textAnchor="middle"
                fontSize={9}
                fill="var(--muted)"
              >
                ✕
              </text>
            );
          }
          if (s === "0") {
            return (
              <circle
                key={i}
                cx={x}
                cy={TOP - 11}
                r={3.5}
                fill="none"
                stroke="var(--muted)"
                strokeWidth={1.2}
              />
            );
          }
          const fret = parseInt(s, 10);
          return (
            <circle
              key={i}
              cx={x}
              cy={TOP + (fret - 0.5) * FRET_GAP}
              r={5.5}
              fill="var(--chord)"
            />
          );
        })}
      </svg>
      <span className="font-mono text-sm font-bold text-chord">{name}</span>
    </div>
  );
}
