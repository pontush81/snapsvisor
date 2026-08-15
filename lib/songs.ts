// Snapsvisor med gitarrackord.
// Texterna är traditionella och återges i vanligt förekommande varianter —
// snapsvisor lever i muntlig tradition och skiljer sig ofta mellan sånghäften.

export type Line = {
  /** Ackordrad i monospace, positionerad ovanför textraden (inline-läge) */
  c?: string;
  /** Textrad */
  t: string;
};

export type Song = {
  slug: string;
  title: string;
  melody: string;
  /** enkel = ackorden visas bara överst; inline = ackord radvis ovanför texten */
  mode: "enkel" | "inline";
  key: string;
  time?: string;
  chords: string[];
  /** Kort komp-tips för enkla visor */
  hint?: string;
  /** Versgrupper — varje grupp renderas med luft emellan */
  sections: Line[][];
  note?: string;
};

export const songs: Song[] = [
  {
    slug: "helan-gar",
    title: "Helan går",
    melody: "Egen melodi (trad.)",
    mode: "inline",
    key: "C-dur",
    time: "2/4",
    chords: ["C", "G7"],
    sections: [
      [
        { c: "C", t: "Helan går," },
        {
          c: "                             G7",
          t: "sjung hopp faderallan lallan lej!",
        },
        { t: "Helan går," },
        {
          c: "                      C",
          t: "sjung hopp faderallan lej!",
        },
        { t: "Och den som inte helan tar," },
        {
          c: "                       G7",
          t: "han heller inte halvan får.",
        },
        { c: "C", t: "Helan gååååår —" },
        { t: "(sup!)" },
        {
          c: "G7                    C",
          t: "sjung hopp faderallan lej!",
        },
      ],
    ],
    note: "Kräftskivans obligatoriska öppning. Glaset töms på den instrumentala paus­en före sista raden.",
  },
  {
    slug: "hell-and-gore",
    title: "Hell and Gore",
    melody: "Helan går — på ”engelska”",
    mode: "inline",
    key: "C-dur",
    time: "2/4",
    chords: ["C", "G7"],
    sections: [
      [
        { c: "C", t: "Hell and gore," },
        {
          c: "                             G7",
          t: "chung hop father Allan Allan lay!",
        },
        { t: "Hell and gore," },
        {
          c: "                       C",
          t: "chung hop father Allan lay!",
        },
        { t: "And this one wants to hell and tar," },
        {
          c: "                         G7",
          t: "he also not the half one gets.",
        },
        { c: "C", t: "Hell and gooore —" },
        { t: "(drink!)" },
        {
          c: "G7                     C",
          t: "chung hop father Allan lay!",
        },
      ],
    ],
    note: "Den fonetiska ”översättningen” — en garanterad skrattsuccé när gästerna läser innantill.",
  },
  {
    slug: "tank-om-jag-hade",
    title: "Tänk om jag hade lilla nubben",
    melody: "Marching Through Georgia",
    mode: "inline",
    key: "G-dur",
    time: "4/4",
    chords: ["G", "C", "D7"],
    sections: [
      [
        {
          c: "G",
          t: "Tänk om jag hade lilla nubben uppå ett snöre i halsen,",
        },
        {
          c: "              C                              G",
          t: "och kunde dra den upp och ner, så att den kändes som flera.",
        },
        {
          c: "G                                            D7",
          t: "Tänk om jag hade lilla nubben uppå ett snöre i halsen,",
        },
        {
          c: "     C         G        D7    G",
          t: "uppå ett snöre i min hals!",
        },
      ],
    ],
  },
  {
    slug: "aldrig-vart-pa-snusen",
    title: "Jag har aldrig vart på snusen",
    melody: "My Bonnie Lies over the Ocean",
    mode: "inline",
    key: "C-dur",
    time: "3/4 (vals)",
    chords: ["C", "C7", "F", "D7", "G7"],
    sections: [
      [
        {
          c: "C           F              C",
          t: "Jag har aldrig vart på snusen,",
        },
        {
          c: "            D7            G7",
          t: "och aldrig rökt en pipa tobak.",
        },
        {
          c: "C           F              C",
          t: "Jag har aldrig vart på snusen,",
        },
        {
          c: "     F        G7        C",
          t: "men nu, ja nu ska det bli av!",
        },
      ],
      [
        {
          c: "C     C7        F",
          t: "Skål, skål, för alla goda vänner",
        },
        {
          c: "G7                C",
          t: "uti vår ring, vår ring!",
        },
        {
          c: "C          F",
          t: "Skål, skål — och sen så tar vi",
        },
        {
          c: "G7               C",
          t: "nubben i ett sving!",
        },
      ],
    ],
    note: "Refrängen går på ”Bring back, bring back …”-delen av melodin.",
  },
  {
    slug: "masen",
    title: "Måsen",
    melody: "När månen vandrar på fästet blå",
    mode: "inline",
    key: "A-moll",
    time: "4/4",
    chords: ["Am", "Dm", "E7"],
    sections: [
      [
        {
          c: "     Am                      E7",
          t: "Det satt en mås på en klyvarbom,",
        },
        {
          c: "                       Am",
          t: "och tom i krävan var kräket.",
        },
        {
          c: "     Dm                     Am",
          t: "Och tungan lådde vid skepparns gom,",
        },
        {
          c: "     E7                Am",
          t: "där skutan låg uti bleket.",
        },
        {
          c: "Am                    E7",
          t: "”Jag vill ha sill”, hördes måsen ropa,",
        },
        {
          c: "     Dm                        E7",
          t: "och skepparn svarte: ”Jag vill ha OP,",
        },
        {
          c: "    Am    Dm       E7      Am",
          t: "om blott jag får, om blott jag får.”",
        },
      ],
    ],
    note: "OP = O.P. Anderson, klassisk akvavit. Sjungs långsamt och innerligt — som en riktig sjömansballad.",
  },
  {
    slug: "mera-brannvin",
    title: "Mera brännvin",
    melody: "Internationalen",
    mode: "inline",
    key: "C-dur",
    time: "4/4 (marschtempo)",
    chords: ["C", "F", "G7", "D7"],
    sections: [
      [
        {
          c: "C                  G7",
          t: "Mera brännvin i glasen,",
        },
        {
          c: "              C",
          t: "mera glas på vårt bord.",
        },
        {
          c: "F                 C",
          t: "Mera bord på kalasen,",
        },
        {
          c: "     D7          G7",
          t: "mer kalas på vår jord.",
        },
        {
          c: "C                 G7",
          t: "Mera jordar med måne,",
        },
        {
          c: "             C",
          t: "mera månar i mars.",
        },
        {
          c: "F                  C",
          t: "Mera marscher till Skåne,",
        },
        {
          c: "      G7          C",
          t: "mera Skåne — bevars!",
        },
      ],
    ],
    note: "Sjungs med knuten näve och stor patos. Marschtempo!",
  },
  {
    slug: "sma-humlor",
    title: "Vi äro små humlor",
    melody: "Vi äro musikanter",
    mode: "inline",
    key: "C-dur",
    time: "4/4",
    chords: ["C", "F", "G7"],
    sections: [
      [
        {
          c: "C                     G7",
          t: "Vi äro små humlor vi, bzz bzz,",
        },
        {
          c: "                          C",
          t: "vi äro små humlor vi, bzz bzz.",
        },
        { c: "C", t: "Vi äro små humlor som tar oss en sup," },
        {
          c: "G7                               C",
          t: "vi äro små humlor som tar oss en sup.",
        },
        {
          c: "F            C",
          t: "Bzz bzz bzz, bzz bzz bzz,",
        },
        {
          c: "G7                    C",
          t: "full är lilla humlan, bzz!",
        },
        {
          c: "F            C",
          t: "Bzz bzz bzz, bzz bzz bzz,",
        },
        {
          c: "G7                    C",
          t: "full är lilla humlan, bzz!",
        },
      ],
    ],
    note: "Vifta med armarna som vingar på bzz-partiet. Obligatoriskt.",
  },
  {
    slug: "kraftvisan",
    title: "Kräftvisan",
    melody: "Räven raskar över isen",
    mode: "inline",
    key: "D-dur",
    time: "2/4",
    chords: ["D", "G", "A7"],
    sections: [
      [
        {
          c: "D                   A7",
          t: "Kräftor kräva dessa drycker:",
        },
        {
          c: "                       D",
          t: "helan, halvan, tersen, kvart!",
        },
        {
          c: "G            D",
          t: "Får jag lov, ja får jag lov",
        },
        {
          c: "           A7    D",
          t: "att ta mig lilla supen?",
        },
        {
          c: "D                     A7",
          t: "Skalen ligger högt på faten,",
        },
        {
          c: "                        D",
          t: "månen över bordet lyser klart.",
        },
        {
          c: "G            D",
          t: "Får jag lov, ja får jag lov",
        },
        {
          c: "           A7    D",
          t: "att ta mig lilla supen!",
        },
      ],
    ],
    note: "”Kräftor kräva dessa drycker” — Strindbergs bevingade ord, här som visa.",
  },
  {
    slug: "imse-vimse-kraftan",
    title: "Imse vimse kräftan",
    melody: "Imse vimse spindel",
    mode: "inline",
    key: "C-dur",
    time: "3/4",
    chords: ["C", "G7"],
    sections: [
      [
        { c: "C", t: "Imse vimse kräftan klättrar upp på fatet." },
        {
          c: "G7                     C",
          t: "Ned faller nubben — vi fyller på igen!",
        },
        { c: "C", t: "Upp stiger stämningen kring vårt glada bord," },
        {
          c: "G7                           C",
          t: "och imse vimse kräftan möter supen vår.",
        },
      ],
    ],
    note: "Gör gärna fingerrörelserna. Värdigheten är ändå förlorad vid det här laget.",
  },
  {
    slug: "sma-nubbarna",
    title: "Små nubbarna",
    melody: "Små grodorna",
    mode: "inline",
    key: "D-dur",
    time: "2/4",
    chords: ["D", "A7"],
    sections: [
      [
        { c: "D", t: "Små nubbarna, små nubbarna" },
        {
          c: "   A7           D",
          t: "är ljuvliga att se.",
        },
        { c: "D", t: "Små nubbarna, små nubbarna" },
        {
          c: "   A7           D",
          t: "är ljuvliga att se.",
        },
        { c: "D", t: "Båd’ kryddade, båd’ kryddade" },
        {
          c: "    A7         D",
          t: "och klara hava vi.",
        },
        { c: "D", t: "Båd’ kryddade, båd’ kryddade" },
        {
          c: "    A7         D",
          t: "och klara hava vi.",
        },
        {
          c: "A7                 D",
          t: "Glugg glugg glugg, glugg glugg glugg …",
        },
        {
          c: "A7                 D",
          t: "Glugg glugg glugg, glugg glugg glugg …",
        },
      ],
    ],
  },
  {
    slug: "blinka-lilla-nubbe",
    title: "Blinka lilla nubbe",
    melody: "Blinka lilla stjärna",
    mode: "inline",
    key: "C-dur",
    time: "4/4",
    chords: ["C", "F", "G7"],
    sections: [
      [
        {
          c: "C           F     C",
          t: "Blinka lilla nubbe där,",
        },
        {
          c: "F       C          G7 C",
          t: "hur jag undrar var du är.",
        },
        {
          c: "C       F        C",
          t: "Står så ensam på vår duk,",
        },
        {
          c: "F        C        G7     C",
          t: "klar och kall och mycket ljuv.",
        },
        {
          c: "C           F     C",
          t: "Blinka lilla nubbe där —",
        },
        {
          c: "F       C     G7   C",
          t: "snart i magen nere är!",
        },
      ],
    ],
  },
  {
    slug: "sa-lunka-vi",
    title: "Så lunka vi så småningom",
    melody: "Egen melodi — Bellman, Fredmans sång nr 21",
    mode: "inline",
    key: "G-dur",
    time: "4/4",
    chords: ["G", "C", "D7"],
    sections: [
      [
        {
          c: "G                       D7",
          t: "Så lunka vi så småningom",
        },
        {
          c: "                          G",
          t: "från Bacchi buller och tumult,",
        },
        {
          c: "                        D7",
          t: "när döden ropar: ”Granne, kom,",
        },
        {
          c: "                  G",
          t: "ditt timglas är nu fullt.”",
        },
        {
          c: "C                        G",
          t: "Du gubbe, fäll din krycka ner,",
        },
        {
          c: "D7                       G",
          t: "och du, du yngling, lyd min lag:",
        },
        {
          c: "C                          G",
          t: "den skönsta nymf som åt dig ler,",
        },
        {
          c: "D7             G",
          t: "inunder armen tag.",
        },
      ],
      [
        {
          c: "                                D7",
          t: "— Tycker du att graven är för djup,",
        },
        {
          c: "                             G",
          t: "nå välan, så tag dig då en sup,",
        },
        {
          c: "C                G",
          t: "tag dig sen dito en,",
        },
        {
          c: "D7             G",
          t: "dito två, dito tre,",
        },
        {
          c: "       D7         G",
          t: "så dör du nöjdare!",
        },
      ],
    ],
    note: "Bellmans odödliga dryckesvisa från 1700-talet. Frågepartiet sjungs växelvis: en frågar, alla svarar.",
  },
  {
    slug: "gubben-noak",
    title: "Gubben Noak",
    melody: "Egen melodi — Bellman, Fredmans sång nr 35",
    mode: "inline",
    key: "C-dur",
    time: "2/4",
    chords: ["C", "F", "G7"],
    sections: [
      [
        {
          c: "C            G7",
          t: "Gubben Noak, gubben Noak",
        },
        {
          c: "       C",
          t: "var en hedersman.",
        },
        { c: "F", t: "När han gick ur arken" },
        { c: "C", t: "plantera’ han på marken" },
        {
          c: "G7                    C",
          t: "mycket vin, ja mycket vin, ja",
        },
        {
          c: "G7           C",
          t: "detta gjorde han.",
        },
      ],
    ],
  },
  {
    slug: "bort-allt-vad-oro-gor",
    title: "Bort allt vad oro gör",
    melody: "Egen melodi — Bellman, Fredmans sång nr 17",
    mode: "inline",
    key: "D-dur",
    time: "4/4",
    chords: ["D", "G", "A7"],
    sections: [
      [
        { c: "D", t: "Bort allt vad oro gör," },
        {
          c: "              A7      D",
          t: "bort allt vad hjärtat kväljer!",
        },
        {
          c: "G            D",
          t: "Bäst att man väljer",
        },
        {
          c: "G           D",
          t: "bland dessa buteljer",
        },
        {
          c: "A7  D",
          t: "sin maglikör!",
        },
        {
          c: "D                   A7",
          t: "Granne, gör du just som jag gör:",
        },
        {
          c: "                     D",
          t: "vet, denna oljan ger humör!",
        },
      ],
    ],
  },
  {
    slug: "punschen-kommer",
    title: "Punschen kommer",
    melody: "Egen melodi (trad. studentvisa)",
    mode: "inline",
    key: "C-dur",
    time: "3/4 (vals)",
    chords: ["C", "G7", "F", "D7"],
    sections: [
      [
        {
          c: "C                G7",
          t: "Punschen kommer, punschen kommer,",
        },
        {
          c: "         C",
          t: "ljuv och sval.",
        },
        {
          c: "                    G7",
          t: "Glasen imma, röster stimma",
        },
        {
          c: "      C",
          t: "i vår sal.",
        },
        {
          c: "F              C",
          t: "Skål för glada minnen!",
        },
        {
          c: "D7             G7",
          t: "Skål för varje vän!",
        },
        {
          c: "C                         G7",
          t: "När vi tömt vårt glas, vi genast",
        },
        {
          c: "          C",
          t: "fylla det igen!",
        },
      ],
    ],
    note: "Passar när kaffet och punschen kommer fram — kvällens andra akt.",
  },
  {
    slug: "ju-mer-vi-ar-tillsammans",
    title: "Ju mer vi är tillsammans",
    melody: "Ach du lieber Augustin (trad.)",
    mode: "inline",
    key: "G-dur",
    time: "3/4",
    chords: ["G", "D7"],
    sections: [
      [
        { c: "G", t: "Ju mer vi är tillsammans," },
        { c: "D7", t: "tillsammans, tillsammans," },
        {
          c: "             G",
          t: "ju mer vi är tillsammans,",
        },
        {
          c: "           D7 G",
          t: "ju gladare vi bli!",
        },
        { c: "G", t: "För mina vänner är dina vänner," },
        { c: "D7", t: "och dina vänner är mina vänner." },
        {
          c: "             G",
          t: "Ju mer vi är tillsammans,",
        },
        {
          c: "           D7 G",
          t: "ju gladare vi bli!",
        },
      ],
    ],
  },
  {
    slug: "uti-var-mage",
    title: "Uti vår mage",
    melody: "Uti vår hage",
    mode: "inline",
    key: "E-moll",
    time: "3/4",
    chords: ["Em", "Am", "B7", "G", "D"],
    sections: [
      [
        {
          c: "Em                   B7    Em",
          t: "Uti vår mage där växa begär,",
        },
        {
          c: "     B7        Em",
          t: "kom hjärtans kär.",
        },
        {
          c: "              Am            B7      Em",
          t: "Vill du mig något så träffas vi där.",
        },
        {
          c: "G                      D",
          t: "Kom kryddsill och kall potatis,",
        },
        {
          c: "Am                   B7",
          t: "kom brännvin och quantum satis,",
        },
        {
          c: "Em               Am",
          t: "kom allt som kan drickas,",
        },
        {
          c: "     B7        Em",
          t: "kom hjärtans fröjd!",
        },
      ],
    ],
    note: "Quantum satis = ”så mycket som behövs”. Sjungs vackert och vemodigt — tills sista raden.",
  },
  {
    slug: "snapskanon",
    title: "Snapskanon",
    melody: "Broder Jakob",
    mode: "enkel",
    key: "C-dur",
    time: "4/4",
    chords: ["C", "G7"],
    hint: "Sjungs som kanon i två eller fyra grupper, precis som Broder Jakob. Vampa C → G7 → C hela vägen — ett stadigt komp håller ihop rundsången.",
    sections: [
      [
        { t: "Helan, halvan, helan, halvan," },
        { t: "tersen med, tersen med." },
        { t: "Sedan tar vi kvarten, sedan tar vi kvarten," },
        { t: "kvinten med, kvinten med." },
      ],
    ],
    note: "Helan–halvan–tersen–kvarten–kvinten är den klassiska supordningen — här som rundsång tills bordet är i fatt.",
  },
];

export function getSong(slug: string): Song | undefined {
  return songs.find((s) => s.slug === slug);
}

export function getNeighbours(slug: string): {
  prev: Song | null;
  next: Song | null;
} {
  const i = songs.findIndex((s) => s.slug === slug);
  if (i === -1) return { prev: null, next: null };
  return {
    prev: i > 0 ? songs[i - 1] : null,
    next: i < songs.length - 1 ? songs[i + 1] : null,
  };
}

