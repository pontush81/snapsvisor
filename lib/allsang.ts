// Peters allsång — glada och upptempo gitarrlåtar.
// Texterna är upphovsrättsskyddade och ligger därför INTE här — varje låt
// länkar till en publik sida med text och ackord. Ackordföljderna nedan är
// vanliga kompversioner (lägereldsnivå) och kan skilja sig från originalet.

export type AllsangSong = {
  title: string;
  artist: string;
  chords: string[];
  capo?: string;
  hint?: string;
  url: string;
  urlLabel: string;
  lang: "sv" | "en";
};

function ug(query: string): string {
  return (
    "https://www.ultimate-guitar.com/search.php?search_type=title&value=" +
    encodeURIComponent(query)
  );
}

export const allsangSongs: AllsangSong[] = [
  // ── Svenskt ────────────────────────────────────────────────
  {
    title: "Sommartider",
    artist: "Gyllene Tider",
    chords: ["A", "D", "E"],
    url: ug("Sommartider Gyllene Tider"),
    urlLabel: "Ultimate Guitar",
    lang: "sv",
  },
  {
    title: "Flickorna på TV2",
    artist: "Gyllene Tider",
    chords: ["A", "D", "E"],
    url: ug("Flickorna på TV2 Gyllene Tider"),
    urlLabel: "Ultimate Guitar",
    lang: "sv",
  },
  {
    title: "Sommaren är kort",
    artist: "Tomas Ledin",
    chords: ["Am", "F", "C", "G"],
    hint: "Förenklad kompversion i Am.",
    url: ug("Sommaren är kort Tomas Ledin"),
    urlLabel: "Ultimate Guitar",
    lang: "sv",
  },
  {
    title: "Sol, vind och vatten",
    artist: "Ted Gärdestad",
    chords: ["A", "D", "E", "F#m"],
    url: ug("Sol vind och vatten Ted Gärdestad"),
    urlLabel: "Ultimate Guitar",
    lang: "sv",
  },
  {
    title: "Ta mig till havet",
    artist: "Peter Lundblad",
    chords: ["G", "C", "D"],
    hint: "Förenklad kompversion.",
    url: ug("Ta mig till havet Peter Lundblad"),
    urlLabel: "Ultimate Guitar",
    lang: "sv",
  },
  {
    title: "Guld och gröna skogar",
    artist: "Hasse Andersson",
    chords: ["G", "C", "D"],
    url: ug("Guld och gröna skogar Hasse Andersson"),
    urlLabel: "Ultimate Guitar",
    lang: "sv",
  },
  {
    title: "Här kommer alla känslorna",
    artist: "Per Gessle",
    chords: ["G", "C", "D"],
    hint: "Förenklad kompversion.",
    url: ug("Här kommer alla känslorna Per Gessle"),
    urlLabel: "Ultimate Guitar",
    lang: "sv",
  },
  {
    title: "Leva livet",
    artist: "Jerry Williams",
    chords: ["C", "F", "G7"],
    hint: "Rakt rock’n’roll-komp.",
    url: ug("Leva livet Jerry Williams"),
    urlLabel: "Ultimate Guitar",
    lang: "sv",
  },
  {
    title: "Vill ha dej",
    artist: "Freestyle",
    chords: ["Am", "F", "C", "G"],
    hint: "Förenklad kompversion.",
    url: ug("Vill ha dej Freestyle"),
    urlLabel: "Ultimate Guitar",
    lang: "sv",
  },
  {
    title: "Jag kommer",
    artist: "Veronica Maggio",
    chords: ["C", "G", "Am", "F"],
    hint: "Förenklad kompversion.",
    url: ug("Jag kommer Veronica Maggio"),
    urlLabel: "Ultimate Guitar",
    lang: "sv",
  },

  // ── Engelskt ───────────────────────────────────────────────
  {
    title: "Dancing Queen",
    artist: "ABBA",
    chords: ["A", "D", "E", "F#m", "Bm"],
    url: ug("Dancing Queen ABBA"),
    urlLabel: "Ultimate Guitar",
    lang: "en",
  },
  {
    title: "Sweet Caroline",
    artist: "Neil Diamond",
    chords: ["A", "D", "E"],
    hint: "”Ba ba baaa!” — hela bordet sjunger.",
    url: ug("Sweet Caroline Neil Diamond"),
    urlLabel: "Ultimate Guitar",
    lang: "en",
  },
  {
    title: "Save Tonight",
    artist: "Eagle-Eye Cherry",
    chords: ["Am", "F", "C", "G"],
    hint: "Samma fyra ackord hela låten.",
    url: ug("Save Tonight Eagle-Eye Cherry"),
    urlLabel: "Ultimate Guitar",
    lang: "en",
  },
  {
    title: "Summer of '69",
    artist: "Bryan Adams",
    chords: ["D", "A", "Bm", "G"],
    url: ug("Summer of 69 Bryan Adams"),
    urlLabel: "Ultimate Guitar",
    lang: "en",
  },
  {
    title: "What's Up",
    artist: "4 Non Blondes",
    chords: ["A", "Bm", "D"],
    capo: "Capo 2",
    url: ug("What's Up 4 Non Blondes"),
    urlLabel: "Ultimate Guitar",
    lang: "en",
  },
  {
    title: "Wonderwall",
    artist: "Oasis",
    chords: ["Em7", "G", "Dsus4", "A7sus4", "Cadd9"],
    capo: "Capo 2",
    url: ug("Wonderwall Oasis"),
    urlLabel: "Ultimate Guitar",
    lang: "en",
  },
  {
    title: "Brown Eyed Girl",
    artist: "Van Morrison",
    chords: ["G", "C", "D", "Em"],
    url: ug("Brown Eyed Girl Van Morrison"),
    urlLabel: "Ultimate Guitar",
    lang: "en",
  },
  {
    title: "Stand By Me",
    artist: "Ben E. King",
    chords: ["G", "Em", "C", "D"],
    hint: "Samma loop hela låten.",
    url: ug("Stand By Me Ben E King"),
    urlLabel: "Ultimate Guitar",
    lang: "en",
  },
  {
    title: "Don't Stop Believin'",
    artist: "Journey",
    chords: ["C", "G", "Am", "F"],
    capo: "Capo 4",
    hint: "Förenklad kompversion.",
    url: ug("Don't Stop Believin Journey"),
    urlLabel: "Ultimate Guitar",
    lang: "en",
  },
  {
    title: "Free Fallin'",
    artist: "Tom Petty",
    chords: ["G", "C", "D"],
    capo: "Capo 3",
    hint: "Förenklad kompversion.",
    url: ug("Free Fallin Tom Petty"),
    urlLabel: "Ultimate Guitar",
    lang: "en",
  },
  {
    title: "Bad Moon Rising",
    artist: "Creedence Clearwater Revival",
    chords: ["D", "A", "G"],
    hint: "Tre ackord, fullt ös.",
    url: ug("Bad Moon Rising CCR"),
    urlLabel: "Ultimate Guitar",
    lang: "en",
  },
  {
    title: "Have You Ever Seen the Rain",
    artist: "Creedence Clearwater Revival",
    chords: ["C", "G", "Am", "F"],
    url: ug("Have You Ever Seen the Rain CCR"),
    urlLabel: "Ultimate Guitar",
    lang: "en",
  },
  {
    title: "Sweet Home Alabama",
    artist: "Lynyrd Skynyrd",
    chords: ["D", "C", "G"],
    hint: "Samma tre ackord runt, runt.",
    url: ug("Sweet Home Alabama Lynyrd Skynyrd"),
    urlLabel: "Ultimate Guitar",
    lang: "en",
  },
  {
    title: "I'm Gonna Be (500 Miles)",
    artist: "The Proclaimers",
    chords: ["E", "A", "B7"],
    hint: "Eller G–C–D med capo — ”da da da (da da da)!”",
    url: ug("500 Miles Proclaimers"),
    urlLabel: "Ultimate Guitar",
    lang: "en",
  },
  {
    title: "Twist and Shout",
    artist: "The Beatles",
    chords: ["D", "G", "A7"],
    url: ug("Twist and Shout Beatles"),
    urlLabel: "Ultimate Guitar",
    lang: "en",
  },
  {
    title: "Wagon Wheel",
    artist: "Old Crow Medicine Show",
    chords: ["G", "D", "Em", "C"],
    url: ug("Wagon Wheel Old Crow Medicine Show"),
    urlLabel: "Ultimate Guitar",
    lang: "en",
  },
  {
    title: "Riptide",
    artist: "Vance Joy",
    chords: ["Am", "G", "C"],
    hint: "Tre ackord hela låten — 91:ornas favorit.",
    url: ug("Riptide Vance Joy"),
    urlLabel: "Ultimate Guitar",
    lang: "en",
  },
  {
    title: "Ho Hey",
    artist: "The Lumineers",
    chords: ["F", "C", "Am", "G"],
    hint: "Alla ropar ”HO!” och ”HEY!” — självspelande.",
    url: ug("Ho Hey Lumineers"),
    urlLabel: "Ultimate Guitar",
    lang: "en",
  },
  {
    title: "I'm Yours",
    artist: "Jason Mraz",
    chords: ["C", "G", "Am", "F"],
    capo: "Capo 4",
    url: ug("I'm Yours Jason Mraz"),
    urlLabel: "Ultimate Guitar",
    lang: "en",
  },
  {
    title: "Take Me Home, Country Roads",
    artist: "John Denver",
    chords: ["G", "Em", "D", "C"],
    url: ug("Country Roads John Denver"),
    urlLabel: "Ultimate Guitar",
    lang: "en",
  },
];
