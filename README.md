# Snapsvisor 🦞

Mobilanpassad sajt med klassiska svenska snapsvisor till kräftskivan —
med texter, melodiangivelser och gitarrackord.

- Ackorden visas radvis ovanför texten (tab-stil, monospace) så att bytena
  syns exakt där de ska ske.
- Jul- och vintervisor är medvetet utelämnade.
- SVG-greppdiagram för alla ackord som används.
- Textstorleksväxlare för skumt lyktljus.

## Teknik

Next.js (App Router) + Tailwind CSS v4. Helt statisk — all visdata ligger i
[`lib/songs.ts`](lib/songs.ts).

```bash
npm install
npm run dev
```

Deploy: push till `main` → Vercel bygger automatiskt.

## Om texterna

Texterna är traditionella och återges i vanligt förekommande varianter.
Snapsvisor lever i muntlig tradition — varje sånghäfte har sin egen version.
Melodiangivelserna är kontrollerade mot publicerade sånghäften.
