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
  category: "snapsvisa" | "allsang";
};

export const songs: Song[] = [
  {
    slug: "helan-gar",
    title: "Helan går",
    melody: "Egen melodi (trad.)",
    mode: "enkel",
    key: "C-dur",
    time: "2/4",
    chords: ["C", "G7"],
    hint: "C genom hela visan — byt till G7 på ”lallan lej” och tillbaka till C på ”Helan går!”.",
    sections: [
      [
        { t: "Helan går," },
        { t: "sjung hopp faderallan lallan lej!" },
        { t: "Helan går," },
        { t: "sjung hopp faderallan lej!" },
        { t: "Och den som inte helan tar," },
        { t: "han heller inte halvan får." },
        { t: "Helan gååååår —" },
        { t: "(sup!)" },
        { t: "sjung hopp faderallan lej!" },
      ],
    ],
    note: "Kräftskivans obligatoriska öppning. Glaset töms på den instrumentala paus­en före sista raden.",
    category: "snapsvisa",
  },
  {
    slug: "hell-and-gore",
    title: "Hell and Gore",
    melody: "Helan går — på ”engelska”",
    mode: "enkel",
    key: "C-dur",
    time: "2/4",
    chords: ["C", "G7"],
    hint: "Exakt samma komp som Helan går: C → G7 på ”Allan lay” → C.",
    sections: [
      [
        { t: "Hell and gore," },
        { t: "chung hop father Allan Allan lay!" },
        { t: "Hell and gore," },
        { t: "chung hop father Allan lay!" },
        { t: "And this one wants to hell and tar," },
        { t: "he also not the half one gets." },
        { t: "Hell and gooore —" },
        { t: "(drink!)" },
        { t: "chung hop father Allan lay!" },
      ],
    ],
    note: "Den fonetiska ”översättningen” — en garanterad skrattsuccé när gästerna läser innantill.",
    category: "snapsvisa",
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
    category: "snapsvisa",
  },
  {
    slug: "aldrig-vart-pa-snusen",
    title: "Jag har aldrig vart på snusen",
    melody: "My Bonnie Lies over the Ocean",
    mode: "inline",
    key: "C-dur",
    time: "3/4 (vals)",
    chords: ["C", "F", "D7", "G7"],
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
          c: "C          F",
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
    category: "snapsvisa",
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
    category: "snapsvisa",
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
    category: "snapsvisa",
  },
  {
    slug: "nu-tar-vi-den",
    title: "Nu tar vi den",
    melody: "O Tannenbaum",
    mode: "enkel",
    key: "G-dur",
    time: "3/4",
    chords: ["G", "D7", "C"],
    hint: "Vals: G på första raden, D7 → G på andra. ”För tar vi inte …” får C → G, avsluta D7 → G.",
    sections: [
      [
        { t: "Nu tar vi den, nu tar vi den," },
        { t: "den lilla fina nubben." },
        { t: "Nu tar vi den, nu tar vi den," },
        { t: "den lilla fina nubben." },
        { t: "För tar vi inte nubben nu," },
        { t: "så tar en annan nubben." },
        { t: "Nu tar vi den, nu tar vi den —" },
        { t: "den lilla fina nubben!" },
      ],
    ],
    category: "snapsvisa",
  },
  {
    slug: "sma-humlor",
    title: "Vi äro små humlor",
    melody: "Vi äro musikanter",
    mode: "enkel",
    key: "C-dur",
    time: "4/4",
    chords: ["C", "F", "G7"],
    hint: "C med G7 på radsluten. ”Bzz bzz bzz”-partiet: F → C → G7 → C.",
    sections: [
      [
        { t: "Vi äro små humlor vi, bzz bzz," },
        { t: "vi äro små humlor vi, bzz bzz." },
        { t: "Vi äro små humlor som tar oss en sup," },
        { t: "vi äro små humlor som tar oss en sup." },
        { t: "Bzz bzz bzz, bzz bzz bzz," },
        { t: "full är lilla humlan, bzz!" },
        { t: "Bzz bzz bzz, bzz bzz bzz," },
        { t: "full är lilla humlan, bzz!" },
      ],
    ],
    note: "Vifta med armarna som vingar på bzz-partiet. Obligatoriskt.",
    category: "snapsvisa",
  },
  {
    slug: "kraftvisan",
    title: "Kräftvisan",
    melody: "Räven raskar över isen",
    mode: "enkel",
    key: "D-dur",
    time: "2/4",
    chords: ["D", "G", "A7"],
    hint: "D med A7 på radsluten. ”Får jag lov …”-partiet: G → D → A7 → D.",
    sections: [
      [
        { t: "Kräftor kräva dessa drycker:" },
        { t: "helan, halvan, tersen, kvart!" },
        { t: "Får jag lov, ja får jag lov" },
        { t: "att ta mig lilla supen?" },
        { t: "Skalen ligger högt på faten," },
        { t: "månen över bordet lyser klart." },
        { t: "Får jag lov, ja får jag lov" },
        { t: "att ta mig lilla supen!" },
      ],
    ],
    note: "”Kräftor kräva dessa drycker” — Strindbergs bevingade ord, här som visa.",
    category: "snapsvisa",
  },
  {
    slug: "hej-tomtegubbar",
    title: "Hej tomtegubbar",
    melody: "Egen melodi (trad.)",
    mode: "enkel",
    key: "C-dur",
    time: "3/4",
    chords: ["C", "F", "D7", "G7"],
    hint: "C → G7 → C på ”slå i glasen”-raderna. ”En liten tid …”: F → C, ”med mycken möda …”: D7 → G7.",
    sections: [
      [
        { t: "Hej tomtegubbar, slå i glasen" },
        { t: "och låt oss lustiga vara!" },
        { t: "Hej tomtegubbar, slå i glasen" },
        { t: "och låt oss lustiga vara!" },
        { t: "En liten tid vi leva här," },
        { t: "med mycken möda och stort besvär." },
        { t: "Hej tomtegubbar, slå i glasen" },
        { t: "och låt oss lustiga vara!" },
      ],
    ],
    note: "Julvisa på papperet — snapsvisa i praktiken, året runt.",
    category: "snapsvisa",
  },
  {
    slug: "imse-vimse-kraftan",
    title: "Imse vimse kräftan",
    melody: "Imse vimse spindel",
    mode: "enkel",
    key: "C-dur",
    time: "3/4",
    chords: ["C", "G7"],
    hint: "Växla lugnt C → G7 → C, precis som i barnvisan.",
    sections: [
      [
        { t: "Imse vimse kräftan klättrar upp på fatet." },
        { t: "Ned faller nubben — vi fyller på igen!" },
        { t: "Upp stiger stämningen kring vårt glada bord," },
        { t: "och imse vimse kräftan möter supen vår." },
      ],
    ],
    note: "Gör gärna fingerrörelserna. Värdigheten är ändå förlorad vid det här laget.",
    category: "snapsvisa",
  },
  {
    slug: "sma-nubbarna",
    title: "Små nubbarna",
    melody: "Små grodorna",
    mode: "enkel",
    key: "D-dur",
    time: "2/4",
    chords: ["D", "A7"],
    hint: "D med A7 på varannan radslut — samma komp som runt midsommarstången.",
    sections: [
      [
        { t: "Små nubbarna, små nubbarna" },
        { t: "är ljuvliga att se." },
        { t: "Små nubbarna, små nubbarna" },
        { t: "är ljuvliga att se." },
        { t: "Båd’ kryddade, båd’ kryddade" },
        { t: "och klara hava vi." },
        { t: "Båd’ kryddade, båd’ kryddade" },
        { t: "och klara hava vi." },
        { t: "Glugg glugg glugg, glugg glugg glugg …" },
        { t: "Glugg glugg glugg, glugg glugg glugg …" },
      ],
    ],
    category: "snapsvisa",
  },
  {
    slug: "blinka-lilla-nubbe",
    title: "Blinka lilla nubbe",
    melody: "Blinka lilla stjärna",
    mode: "enkel",
    key: "C-dur",
    time: "4/4",
    chords: ["C", "F", "G7"],
    hint: "C — F — C på varje radpar, G7 före hemgång till C. Precis som vaggvisan.",
    sections: [
      [
        { t: "Blinka lilla nubbe där," },
        { t: "hur jag undrar var du är." },
        { t: "Står så ensam på vår duk," },
        { t: "klar och kall och mycket ljuv." },
        { t: "Blinka lilla nubbe där —" },
        { t: "snart i magen nere är!" },
      ],
    ],
    category: "snapsvisa",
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
    category: "snapsvisa",
  },
  {
    slug: "gubben-noak",
    title: "Gubben Noak",
    melody: "Egen melodi — Bellman, Fredmans sång nr 35",
    mode: "enkel",
    key: "C-dur",
    time: "2/4",
    chords: ["C", "F", "G7"],
    hint: "C med G7 på radsluten; F på ”plantera’ han på marken”. Enklare Bellman finns inte.",
    sections: [
      [
        { t: "Gubben Noak, gubben Noak" },
        { t: "var en hedersman." },
        { t: "När han gick ur arken" },
        { t: "plantera’ han på marken" },
        { t: "mycket vin, ja mycket vin, ja" },
        { t: "detta gjorde han." },
      ],
    ],
    category: "snapsvisa",
  },
  {
    slug: "bort-allt-vad-oro-gor",
    title: "Bort allt vad oro gör",
    melody: "Egen melodi — Bellman, Fredmans sång nr 17",
    mode: "enkel",
    key: "D-dur",
    time: "4/4",
    chords: ["D", "G", "A7"],
    hint: "D som grund, A7 på radsluten, G i mitten av de längre raderna. Raskt och glatt.",
    sections: [
      [
        { t: "Bort allt vad oro gör," },
        { t: "bort allt vad hjärtat kväljer!" },
        { t: "Bäst att man väljer" },
        { t: "bland dessa buteljer" },
        { t: "sin maglikör!" },
        { t: "Granne, gör du just som jag gör:" },
        { t: "vet, denna oljan ger humör!" },
      ],
    ],
    category: "snapsvisa",
  },
  {
    slug: "punschen-kommer",
    title: "Punschen kommer",
    melody: "Egen melodi (trad. studentvisa)",
    mode: "enkel",
    key: "C-dur",
    time: "3/4 (vals)",
    chords: ["C", "G7", "F"],
    hint: "Gungande vals: C → G7 → C. F på ”Skål för glada minnen”.",
    sections: [
      [
        { t: "Punschen kommer, punschen kommer," },
        { t: "ljuv och sval." },
        { t: "Glasen imma, röster stimma" },
        { t: "i vår sal." },
        { t: "Skål för glada minnen!" },
        { t: "Skål för varje vän!" },
        { t: "När vi tömt vårt glas, vi genast" },
        { t: "fylla det igen!" },
      ],
    ],
    note: "Passar när kaffet och punschen kommer fram — kvällens andra akt.",
    category: "snapsvisa",
  },
  {
    slug: "ju-mer-vi-ar-tillsammans",
    title: "Ju mer vi är tillsammans",
    melody: "Ach du lieber Augustin (trad.)",
    mode: "enkel",
    key: "G-dur",
    time: "3/4",
    chords: ["G", "D7"],
    hint: "Vals: G och D7 varannan rad, hem till G på ”gladare vi bli”.",
    sections: [
      [
        { t: "Ju mer vi är tillsammans," },
        { t: "tillsammans, tillsammans," },
        { t: "ju mer vi är tillsammans," },
        { t: "ju gladare vi bli!" },
        { t: "För mina vänner är dina vänner," },
        { t: "och dina vänner är mina vänner." },
        { t: "Ju mer vi är tillsammans," },
        { t: "ju gladare vi bli!" },
      ],
    ],
    category: "snapsvisa",
  },
  {
    slug: "fjariln-vingad",
    title: "Fjäriln vingad syns på Haga",
    melody: "Egen melodi — Bellman, Fredmans sång nr 64",
    mode: "inline",
    key: "D-dur",
    time: "2/4",
    chords: ["D", "Em", "G", "A7"],
    sections: [
      [
        {
          c: "D        A7         D",
          t: "Fjäriln vingad syns på Haga,",
        },
        {
          c: "Em       A7           D",
          t: "mellan dimmors frost och doft,",
        },
        {
          c: "D           A7        D",
          t: "sig sitt gröna skjul tillaga,",
        },
        {
          c: "G     D      A7    D",
          t: "och i blomman sin koj.",
        },
        {
          c: "D            A7       D",
          t: "Minsta kräk i kärr och syra,",
        },
        {
          c: "Em      A7           D",
          t: "nyss av solens värma väckt,",
        },
        {
          c: "D           A7          D",
          t: "till en ny högtidlig yra",
        },
        {
          c: "Em     A7          D",
          t: "eldas vid sefirens fläkt.",
        },
      ],
    ],
    note: "När skymningen faller och lyktorna tänds — då sitter den här perfekt.",
    category: "allsang",
  },
  {
    slug: "vem-kan-segla",
    title: "Vem kan segla förutan vind",
    melody: "Trad. folkvisa (Åland)",
    mode: "inline",
    key: "A-moll",
    time: "3/4",
    chords: ["Am", "Dm", "G", "C", "E7"],
    sections: [
      [
        {
          c: "Am            Dm",
          t: "Vem kan segla förutan vind?",
        },
        {
          c: "G            C      E7",
          t: "Vem kan ro utan åror?",
        },
        {
          c: "Am             Dm",
          t: "Vem kan skiljas från vännen sin",
        },
        {
          c: "     Am      E7     Am",
          t: "utan att fälla tårar?",
        },
      ],
      [
        {
          c: "Am            Dm",
          t: "Jag kan segla förutan vind,",
        },
        {
          c: "G           C      E7",
          t: "jag kan ro utan åror,",
        },
        {
          c: "Am              Dm",
          t: "men ej skiljas från vännen min",
        },
        {
          c: "     Am      E7     Am",
          t: "utan att fälla tårar.",
        },
      ],
    ],
    note: "Kvällens sista sång, när månen står över vattnet.",
    category: "allsang",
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

/** Alla unika ackord som används, för ackordtabellerna */
export const allChords = Array.from(
  new Set(songs.flatMap((s) => s.chords))
).sort();
