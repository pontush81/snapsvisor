// Peters allsång — gitarrlåtar för festen.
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

// ── BLOCKLISTA — LÄGG ALDRIG TILLBAKA DESSA ──────────────────────────
// Struket av Pontus (2026-08-15). Nya förslag får inte innehålla:
// Svenskt: Vi drar till fjällen, Strövtåg i hembygden, Ett sista glas,
//   Alla vill till himmelen, Boten Anna, En säng av rosor, Från och med du,
//   Främling, För sent för Edelweiss, Flickorna på TV2, Ta mig till havet,
//   Guld och gröna skogar, Leva livet, Vill ha dej, Jag kommer,
//   Diggiloo Diggiley, Fyra Bugg & en Coca-Cola, Michelangelo, Måndagsbarn,
//   17 år, Sommar och sol, Miljonär (saknar ackord), Tapetklister,
//   Välkommen hit, Winnerbäck-låtarna
//   Kom hem nu och Om du lämnade mig nu (men Kom ihåg mig, Nån annan
//   och Söndermarken är åter på Pontus uttryckliga begäran 2026-08-15),
//   Öppna landskap, Tusen bitar, En stund på jorden, Svag, Änglahund.
// Engelskt: Dancing Queen, Mamma Mia, Livin' on a Prayer,
//   Walking on Sunshine, I'm Gonna Be (500 Miles), Fast Car, Zombie,
//   Perfect, Someone You Loved, Hey There Delilah,
//   Knockin' on Heaven's Door, Let It Be, Good Riddance (Time of Your Life),
//   All Star, Wagon Wheel, Three Little Birds, Riptide, Ho Hey, Shotgun,
//   Counting Stars, Flowers, Mr. Brightside, Seven Nation Army,
//   Chelsea Dagger, I Gotta Feeling, Hey Ya!, Use Somebody, Viva La Vida,
//   Valerie, Little Talks, We Are Young, Wake Me Up, Shape of You,
//   Galway Girl, Party in the U.S.A., Can't Stop the Feeling.
// ─────────────────────────────────────────────────────────────────────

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
    title: "När vi två blir en",
    artist: "Gyllene Tider",
    chords: ["A", "D", "E"],
    hint: "Förenklad kompversion.",
    url: ug("När vi två blir en Gyllene Tider"),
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
    title: "Här kommer alla känslorna",
    artist: "Per Gessle",
    chords: ["G", "C", "D"],
    hint: "Förenklad kompversion.",
    url: ug("Här kommer alla känslorna Per Gessle"),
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
    title: "När hela världen står utanför",
    artist: "Jumper",
    chords: ["G", "C", "D", "Em"],
    hint: "Förenklad kompversion.",
    url: ug("När hela världen står utanför Jumper"),
    urlLabel: "Ultimate Guitar",
    lang: "sv",
  },

  {
    title: "Kom ihåg mig",
    artist: "Lars Winnerbäck",
    chords: ["C", "Am", "Em", "F", "G7"],
    hint: "Ackord enligt everhill — även Dm och Fmaj7 förekommer, se länken.",
    url: "https://www.everhill.se/winnerback/text/kom_ihag_mig.txt",
    urlLabel: "everhill.se",
    lang: "sv",
  },
  {
    title: "Nån annan",
    artist: "Lars Winnerbäck",
    chords: ["Em", "G", "D", "A", "F#7"],
    hint: "Ackord enligt everhill.",
    url: "https://www.everhill.se/winnerback/text/nan_annan.txt",
    urlLabel: "everhill.se",
    lang: "sv",
  },

  {
    title: "Trubaduren",
    artist: "Magnus Uggla",
    chords: ["G", "C", "D", "Em"],
    hint: "Förenklad kompversion.",
    url: ug("Trubaduren Magnus Uggla"),
    urlLabel: "Ultimate Guitar",
    lang: "sv",
  },
  {
    title: "Leende guldbruna ögon",
    artist: "Vikingarna",
    chords: ["G", "C", "D"],
    hint: "Förenklad kompversion — dansbandsklassikern alla kan.",
    url: ug("Leende guldbruna ögon Vikingarna"),
    urlLabel: "Ultimate Guitar",
    lang: "sv",
  },
  {
    title: "Jag vill ha en egen måne",
    artist: "Ted Gärdestad",
    chords: ["A", "F#m", "D", "E"],
    hint: "Förenklad kompversion.",
    url: ug("Jag vill ha en egen måne Ted Gärdestad"),
    urlLabel: "Ultimate Guitar",
    lang: "sv",
  },

  {
    title: "Söndermarken",
    artist: "Lars Winnerbäck",
    chords: ["Am", "C", "Dm", "G"],
    hint: "Ackord enligt everhill.",
    url: "https://www.everhill.se/winnerback/text/sondermarken.txt",
    urlLabel: "everhill.se",
    lang: "sv",
  },
  {
    title: "Don't Look Back in Anger",
    artist: "Oasis",
    chords: ["C", "G", "Am", "E7", "F"],
    hint: "Även Fm som färg i refrängen — se länken.",
    url: ug("Don't Look Back in Anger Oasis"),
    urlLabel: "Ultimate Guitar",
    lang: "en",
  },

  {
    title: "Kom",
    artist: "Lars Winnerbäck",
    chords: ["Em", "G", "D", "A", "F#7"],
    hint: "Ackord enligt everhill.",
    url: "https://www.everhill.se/winnerback/text/kom.txt",
    urlLabel: "everhill.se",
    lang: "sv",
  },

  {
    title: "En kungens man",
    artist: "Björn Afzelius",
    chords: ["Am", "G", "F", "E"],
    hint: "Förenklad kompversion — se länken för hela sättningen.",
    url: ug("En kungens man Björn Afzelius"),
    urlLabel: "Ultimate Guitar",
    lang: "sv",
  },
  {
    title: "Elden",
    artist: "Lars Winnerbäck",
    chords: ["A", "Asus4", "G", "D", "E"],
    hint: "Ackord enligt everhill.",
    url: "https://www.everhill.se/winnerback/text/elden.txt",
    urlLabel: "everhill.se",
    lang: "sv",
  },

  // ── Engelskt ───────────────────────────────────────────────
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
    title: "Twist and Shout",
    artist: "The Beatles",
    chords: ["D", "G", "A7"],
    url: ug("Twist and Shout Beatles"),
    urlLabel: "Ultimate Guitar",
    lang: "en",
  },
  {
    title: "Ob-La-Di, Ob-La-Da",
    artist: "The Beatles",
    chords: ["G", "C", "D7"],
    hint: "Förenklad kompversion i G.",
    url: ug("Ob-La-Di Ob-La-Da Beatles"),
    urlLabel: "Ultimate Guitar",
    lang: "en",
  },
  {
    title: "La Bamba",
    artist: "Ritchie Valens",
    chords: ["C", "F", "G"],
    hint: "Samma tre ackord hela låten.",
    url: ug("La Bamba Ritchie Valens"),
    urlLabel: "Ultimate Guitar",
    lang: "en",
  },
  {
    title: "Lemon Tree",
    artist: "Fools Garden",
    chords: ["Am", "E7", "G", "C", "F"],
    hint: "Förenklad kompversion — 90-talsklassiker.",
    url: ug("Lemon Tree Fools Garden"),
    urlLabel: "Ultimate Guitar",
    lang: "en",
  },
  {
    title: "Breakfast at Tiffany's",
    artist: "Deep Blue Something",
    chords: ["D", "G", "A"],
    hint: "Samma tre ackord hela låten.",
    url: ug("Breakfast at Tiffany's Deep Blue Something"),
    urlLabel: "Ultimate Guitar",
    lang: "en",
  },
  {
    title: "Mr. Jones",
    artist: "Counting Crows",
    chords: ["Am", "F", "Dm", "G", "C"],
    url: ug("Mr Jones Counting Crows"),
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
    title: "Hey Soul Sister",
    artist: "Train",
    chords: ["C", "G", "Am", "F"],
    capo: "Capo 4",
    url: ug("Hey Soul Sister Train"),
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
    title: "Hotel California",
    artist: "Eagles",
    chords: ["Bm", "F#7", "A", "E", "G", "D", "Em"],
    hint: "Klassiska rundgången — spelas ofta med capo 2 och Am-grepp.",
    url: ug("Hotel California Eagles"),
    urlLabel: "Ultimate Guitar",
    lang: "en",
  },
  {
    title: "Proud Mary",
    artist: "Creedence Clearwater Revival",
    chords: ["D", "A", "Bm", "G"],
    hint: "Introfiguren C–A hör till — se länken.",
    url: ug("Proud Mary CCR"),
    urlLabel: "Ultimate Guitar",
    lang: "en",
  },
  {
    title: "Friday I'm in Love",
    artist: "The Cure",
    chords: ["D", "G", "A", "Bm", "Em"],
    url: ug("Friday I'm in Love The Cure"),
    urlLabel: "Ultimate Guitar",
    lang: "en",
  },
];
