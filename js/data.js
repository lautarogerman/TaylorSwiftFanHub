// Datos estáticos del sitio: discografía y noticias.
// Las letras completas no se incluyen por derechos de autor; se enlaza a Genius.

const DISCOGRAPHY = [
  {
    id: "taylor-swift",
    title: "Taylor Swift",
    year: 2006,
    gradient: ["#7c9473", "#d9c9a3"],
    tracks: [
      "Tim McGraw", "Picture to Burn", "Teardrops on My Guitar", "A Place in This World",
      "Cold as You", "The Outside", "Tied Together with a Smile", "Stay Beautiful",
      "Should've Said No", "Mary's Song (Oh My My My)", "Our Song"
    ]
  },
  {
    id: "fearless",
    title: "Fearless",
    year: 2008,
    gradient: ["#d4a017", "#f5e1a4"],
    tracks: [
      "Fearless", "Fifteen", "Love Story", "Hey Stephen", "White Horse",
      "You Belong with Me", "Breathe", "Tell Me Why", "You're Not Sorry",
      "The Way I Loved You", "Forever & Always", "The Best Day", "Change"
    ]
  },
  {
    id: "speak-now",
    title: "Speak Now",
    year: 2010,
    gradient: ["#9b59b6", "#d9b3ff"],
    tracks: [
      "Mine", "Sparks Fly", "Back to December", "Speak Now", "Dear John", "Mean",
      "The Story of Us", "Never Grow Up", "Enchanted", "Better than Revenge",
      "Innocent", "Haunted", "Last Kiss", "Long Live"
    ]
  },
  {
    id: "red",
    title: "Red",
    year: 2012,
    gradient: ["#8b0000", "#ff6b6b"],
    tracks: [
      "State of Grace", "Red", "Treacherous", "I Knew You Were Trouble", "All Too Well",
      "22", "I Almost Do", "We Are Never Ever Getting Back Together", "Stay Stay Stay",
      "The Last Time", "Holy Ground", "Sad Beautiful Tragic", "The Lucky One",
      "Everything Has Changed", "Starlight", "Begin Again"
    ]
  },
  {
    id: "1989",
    title: "1989",
    year: 2014,
    gradient: ["#87ceeb", "#ffb6c1"],
    tracks: [
      "Welcome to New York", "Blank Space", "Style", "Out of the Woods",
      "All You Had to Do Was Stay", "Shake It Off", "I Wish You Would", "Bad Blood",
      "Wildest Dreams", "How You Get the Girl", "This Love", "I Know Places", "Clean"
    ]
  },
  {
    id: "reputation",
    title: "Reputation",
    year: 2017,
    gradient: ["#1a1a1a", "#4a5d23"],
    tracks: [
      "...Ready for It?", "End Game", "I Did Something Bad", "Don't Blame Me", "Delicate",
      "Look What You Made Me Do", "So It Goes...", "Gorgeous", "Getaway Car",
      "King of My Heart", "Dancing with Our Hands Tied", "Dress",
      "This Is Why We Can't Have Nice Things", "Call It What You Want", "New Year's Day"
    ]
  },
  {
    id: "lover",
    title: "Lover",
    year: 2019,
    gradient: ["#ff9ecd", "#a2d2ff"],
    tracks: [
      "I Forgot That You Existed", "Cruel Summer", "Lover", "The Man", "The Archer",
      "I Think He Knows", "Miss Americana & the Heartbreak Prince", "Paper Rings",
      "Cornelia Street", "Death by a Thousand Cuts", "London Boy", "Soon You'll Get Better",
      "False God", "You Need to Calm Down", "Afterglow", "Me!",
      "It's Nice to Have a Friend", "Daylight"
    ]
  },
  {
    id: "folklore",
    title: "Folklore",
    year: 2020,
    gradient: ["#6b6b6b", "#cfc9bd"],
    tracks: [
      "the 1", "cardigan", "the last great american dynasty", "exile", "my tears ricochet",
      "mirrorball", "seven", "august", "this is me trying", "illicit affairs",
      "invisible string", "mad woman", "epiphany", "betty", "peace", "hoax"
    ]
  },
  {
    id: "evermore",
    title: "Evermore",
    year: 2020,
    gradient: ["#8b4513", "#d2691e"],
    tracks: [
      "willow", "champagne problems", "gold rush", "'tis the damn season", "tolerate it",
      "no body, no crime", "happiness", "dorothea", "coney island", "ivy",
      "cowboy like me", "long story short", "marjorie", "closure", "evermore"
    ]
  },
  {
    id: "midnights",
    title: "Midnights",
    year: 2022,
    gradient: ["#191970", "#9370db"],
    tracks: [
      "Lavender Haze", "Maroon", "Anti-Hero", "Snow on the Beach", "You're on Your Own, Kid",
      "Midnight Rain", "Question...?", "Vigilante Shit", "Bejeweled", "Labyrinth",
      "Karma", "Sweet Nothing", "Mastermind"
    ]
  },
  {
    id: "ttpd",
    title: "The Tortured Poets Department",
    year: 2024,
    gradient: ["#4a3f35", "#a89f91"],
    tracks: [
      "Fortnight", "The Tortured Poets Department", "My Boy Only Breaks His Favorite Toys",
      "Down Bad", "So Long, London", "But Daddy I Love Him", "Fresh Out the Slammer",
      "Florida!!!", "Guilty as Sin?", "Who's Afraid of Little Old Me?",
      "I Can Fix Him (No Really I Can)", "loml", "I Can Do It with a Broken Heart",
      "The Smallest Man Who Ever Lived", "The Alchemy", "Clara Bow"
    ]
  },
  {
    id: "showgirl",
    title: "The Life of a Showgirl",
    year: 2025,
    gradient: ["#ff6f00", "#ffd700"],
    tracks: [
      "The Fate of Ophelia", "Elizabeth Taylor", "Opalite", "Father Figure",
      "Eldest Daughter", "Ruin the Friendship", "Actually Romantic", "Wi$h Li$t",
      "Wood", "Cancelled!", "Honey", "The Life of a Showgirl (feat. Sabrina Carpenter)"
    ]
  }
];

const NEWS = [
  {
    title: "Taylor Swift y Travis Kelce se casaron en el Madison Square Garden",
    date: "2026-07-03",
    excerpt: "La pareja se casó en una ceremonia de lujo en el Madison Square Garden de Nueva York, con invitados como Jennifer Lopez y Ed Sheeran, y luces rosas con el mensaje \"JUST MARRIED\" iluminando el estadio.",
    url: "https://www.cnn.com/2026/07/03/entertainment/live-news/taylor-swift-travis-kelce-wedding"
  },
  {
    title: "\"The Life of a Showgirl\": el 12º álbum de estudio rompe récords",
    date: "2025-10-03",
    excerpt: "Editado por Republic Records, logró el mayor debut de la historia en el Billboard 200 con más de 4 millones de unidades vendidas. \"The Fate of Ophelia\" se convirtió en la canción más escuchada en un día en Spotify.",
    url: "https://www.rollingstone.com/music/music-album-reviews/taylor-swift-the-life-of-a-showgirl-album-review-1235439733/"
  },
  {
    title: "Aparición especial en los iHeartRadio Music Awards",
    date: "2026-03-26",
    excerpt: "Taylor hizo su primera aparición en una entrega de premios en 2026, siendo la artista con más nominaciones de la ceremonia con un total de nueve.",
    url: "https://www.aol.com/articles/hear-music-edition-march-2026-155500364.html"
  },
  {
    title: "\"The Life of a Showgirl\" quedó fuera de las nominaciones al Grammy 2026",
    date: "2026-01-01",
    excerpt: "Pese al éxito comercial del álbum, no recibió nominaciones en la edición 2026 de los premios Grammy, algo que generó debate entre fans y críticos musicales.",
    url: "https://www.aol.com/articles/why-taylor-swift-didn-t-171800385.html"
  }
];

function geniusSearchUrl(albumTitle, trackTitle) {
  const query = encodeURIComponent(`Taylor Swift ${trackTitle}`);
  return `https://genius.com/search?q=${query}`;
}
