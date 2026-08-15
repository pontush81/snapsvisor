// Allsångslåtar till gitarren.
// Texterna är upphovsrättsskyddade och ligger därför INTE här — varje låt
// länkar till en publik/licensierad sida med text och ackord. Ackordföljderna
// nedan är vanliga kompversioner (lägereldsnivå) och kan skilja sig från
// originalinspelningen.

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
    title: "Kom hem nu",
    artist: "Lars Winnerbäck",
    chords: ["C", "Am", "F", "G", "Em"],
    hint: "Intro: F C G C · F Am G C · F G Em Am G",
    url: "https://www.everhill.se/winnerback/",
    urlLabel: "everhill.se",
    lang: "sv",
  },
  {
    title: "Om du lämnade mig nu",
    artist: "Lars Winnerbäck & Miss Li",
    chords: ["G", "D", "Em", "C"],
    capo: "Capo 1",
    url: "https://www.everhill.se/winnerback/",
    urlLabel: "everhill.se",
    lang: "sv",
  },
  {
    title: "Söndermarken",
    artist: "Lars Winnerbäck",
    chords: ["G", "D", "C", "Am"],
    hint: "Förenklad kompversion — se länken för hela sättningen.",
    url: "https://www.everhill.se/winnerback/",
    urlLabel: "everhill.se",
    lang: "sv",
  },
  {
    title: "Öppna landskap",
    artist: "Ulf Lundell",
    chords: ["E", "A", "B7"],
    url: ug("Öppna landskap Ulf Lundell"),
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
    title: "Tusen bitar",
    artist: "Björn Afzelius",
    chords: ["D", "G", "A7"],
    url: ug("Tusen bitar Björn Afzelius"),
    urlLabel: "Ultimate Guitar",
    lang: "sv",
  },
  {
    title: "Känn ingen sorg för mig Göteborg",
    artist: "Håkan Hellström",
    chords: ["G", "C", "D", "Em"],
    url: ug("Känn ingen sorg för mig Göteborg"),
    urlLabel: "Ultimate Guitar",
    lang: "sv",
  },
  {
    title: "Änglahund",
    artist: "Hasse Andersson",
    chords: ["C", "F", "G7"],
    url: ug("Änglahund Hasse Andersson"),
    urlLabel: "Ultimate Guitar",
    lang: "sv",
  },
  {
    title: "En stund på jorden",
    artist: "Laleh",
    chords: ["C", "G", "Am", "F"],
    hint: "Förenklad kompversion.",
    url: ug("En stund på jorden Laleh"),
    urlLabel: "Ultimate Guitar",
    lang: "sv",
  },
  {
    title: "Svag",
    artist: "Victor Leksell",
    chords: ["Am", "F", "C", "G"],
    capo: "Capo 4",
    hint: "Förenklad kompversion.",
    url: ug("Svag Victor Leksell"),
    urlLabel: "Ultimate Guitar",
    lang: "sv",
  },

  // ── Engelskt ───────────────────────────────────────────────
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
    title: "Save Tonight",
    artist: "Eagle-Eye Cherry",
    chords: ["Am", "F", "C", "G"],
    hint: "Samma fyra ackord hela låten.",
    url: ug("Save Tonight Eagle-Eye Cherry"),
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
    title: "Good Riddance (Time of Your Life)",
    artist: "Green Day",
    chords: ["G", "Cadd9", "D", "Em"],
    url: ug("Good Riddance Time of Your Life Green Day"),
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
    title: "Fast Car",
    artist: "Tracy Chapman",
    chords: ["C", "G", "Em", "D"],
    capo: "Capo 2",
    url: ug("Fast Car Tracy Chapman"),
    urlLabel: "Ultimate Guitar",
    lang: "en",
  },
  {
    title: "Knockin' on Heaven's Door",
    artist: "Bob Dylan",
    chords: ["G", "D", "Am7", "C"],
    url: ug("Knockin on Heavens Door Bob Dylan"),
    urlLabel: "Ultimate Guitar",
    lang: "en",
  },
  {
    title: "Let It Be",
    artist: "The Beatles",
    chords: ["C", "G", "Am", "F"],
    url: ug("Let It Be Beatles"),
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
    title: "Zombie",
    artist: "The Cranberries",
    chords: ["Em", "C", "G", "D"],
    hint: "Samma fyra ackord hela låten.",
    url: ug("Zombie Cranberries"),
    urlLabel: "Ultimate Guitar",
    lang: "en",
  },
  {
    title: "Hey There Delilah",
    artist: "Plain White T's",
    chords: ["D", "F#m", "Bm", "G", "A"],
    url: ug("Hey There Delilah Plain White T's"),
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
  {
    title: "Perfect",
    artist: "Ed Sheeran",
    chords: ["G", "Em", "C", "D"],
    capo: "Capo 1",
    url: ug("Perfect Ed Sheeran"),
    urlLabel: "Ultimate Guitar",
    lang: "en",
  },
  {
    title: "Someone You Loved",
    artist: "Lewis Capaldi",
    chords: ["C", "G", "Am", "F"],
    url: ug("Someone You Loved Lewis Capaldi"),
    urlLabel: "Ultimate Guitar",
    lang: "en",
  },
];
