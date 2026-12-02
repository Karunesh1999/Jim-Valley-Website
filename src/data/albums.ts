export interface Album {
  slug: string;
  title: string;
  year: string;
  category: 'adult-contemporary' | 'rainbow-planet';
  subtitle: string;
  description: string;
  coverImage: string;
  backCoverImage?: string;
  extraImages?: string[];
  tracks?: string[];
  credits?: string[];
  reviews?: Array<{ quote: string; author?: string }>;
  youtubeEmbed?: string;
  pressReleasePdf?: string;
  price?: string;
  availability?: string;
  streamingLinks: {
    spotify?: string;
    appleMusic?: string;
    amazonMusic?: string;
    tidal?: string;
    youtube?: string;
  };
}

export const ALBUMS: Album[] = [
  {
    slug: 'hidden-gems',
    title: 'Hidden Gems',
    year: '2025',
    category: 'adult-contemporary',
    subtitle: 'Retrospective Collection (1975–2024)',
    description:
      'Jim Valley’s newest collection—a retrospective spanning from 2024 with his band The Jim Valley Project back to 1975 with The Shoestring Orchestra and multi-instrumentalist Jim Hoke, who adds his magic to ten of these songs. Full of sunshine, whimsy, ballads, and Rock & Roll.',
    coverImage: 'hidden-gems-front-final-728.jpg',
    backCoverImage: 'hidden-gems-back-cover-600.jpg',
    extraImages: ['hidden-gems-inside-left-final-600.jpg', 'cd-label-2-600.jpg'],
    credits: [
      'Musicians: Larz Nefzger, Jim Hoke, Marc Willett, Danny Deardoff, Don Wilhelm, Jon Keliehor, Rick Boice, Mike Garland, Alec Jupp, Denny Davison, Russ Salton, Billy Odden, Pete Beresford, Jamie LeMessurier, John Stephan, Murl Saunders, Sabrina Brazier, Valerie Rosa, John Goforth, Rusty Reid',
      'Cover photo: Patty McFerran',
      'Back photo and graphics: Chuck Woodstock',
      'Mixing and mastering: Larz Nefzger',
    ],
    price: '$15.00',
    availability: 'Personally autographed CD + free postage (via official shop)',
    streamingLinks: {
      spotify: 'https://open.spotify.com/artist/1TSxcDvIWoyF3oRFOJMVhi',
      appleMusic: 'https://music.apple.com/us/artist/jim-valley/59363174',
      amazonMusic: 'https://music.amazon.com/artists/B001BMKFWO/jim-valley',
      tidal: 'https://tidal.com/browse/artist/4790014',
      youtube: 'https://www.youtube.com/channel/UCFPv9sOE0ENLQTmcVGxZXTg',
    },
  },
  {
    slug: 'toward-the-sacred',
    title: 'Toward the Sacred',
    year: '2023',
    category: 'adult-contemporary',
    subtitle: 'Songs of Spirit, Poetry & Connection',
    description:
      'A deeply personal collection leaning "toward the sacred"—bonding with and loving the Universe. Features co-writing inspirations from A.A. Milne ("Vespers") and three songs adapted from the poetry of Rumi, alongside "Children of the Same World."',
    coverImage: 'tts-front-cover-3-600.jpg',
    backCoverImage: 'tts-back-4-600.jpg',
    price: '$15.00',
    availability: 'Personally autographed CD + free postage (via official shop)',
    streamingLinks: {
      spotify: 'https://open.spotify.com/artist/1TSxcDvIWoyF3oRFOJMVhi',
      appleMusic: 'https://music.apple.com/us/artist/jim-valley/59363174',
      amazonMusic: 'https://music.amazon.com/artists/B001BMKFWO/jim-valley',
      tidal: 'https://tidal.com/browse/artist/4790014',
    },
  },
  {
    slug: 'sit-upon-the-moon',
    title: 'Sit Upon the Moon',
    year: '2021',
    category: 'adult-contemporary',
    subtitle: '14 Original Songs for Vocals, Guitar & Piano',
    description:
      '"These recordings, some new, some old, are among my favorites. They have found their way from the magic unfolding of nature. From dreams, both night and day. From relationships. From travel experiences. From yearnings."',
    coverImage: 'sotm-cover-800.jpg',
    backCoverImage: 'sutm-backcover-800.jpg',
    extraImages: ['jim-young-and-old.jpg'],
    tracks: [
      'Laugh With Me Sunshine',
      'Sunshine Moonglow',
      'As I Walk',
      'Early in the Morning',
      'Sit Upon the Moon',
      'Garden Bower',
      'Silverly, Silverly',
      'Feather',
      'Neptune',
      'Peta & Rita',
      'Enchanted Lions',
      'Some Silver Mornings',
      'Wonder',
      'Song to Autumn',
    ],
    reviews: [
      {
        quote:
          'To me, the songs in Sit Upon the Moon revive feelings of love and the joy of life. These are songs that interpret nature as well as individual emotion - and on to a higher joyful revelation. The lyrics and tunes are poetic (but not predictable) and songful.',
      },
    ],
    youtubeEmbed: 'https://www.youtube.com/embed/4wZdOMedtcg',
    pressReleasePdf: '/assets/pdfs/jim-valley/sit-upon-the-moon-press-release.pdf',
    price: '$15.00',
    availability: 'Personally autographed CD + free postage (via official shop)',
    streamingLinks: {
      spotify: 'https://open.spotify.com/artist/1TSxcDvIWoyF3oRFOJMVhi',
      appleMusic: 'https://music.apple.com/us/artist/jim-valley/59363174',
      amazonMusic: 'https://music.amazon.com/artists/B001BMKFWO/jim-valley',
      tidal: 'https://tidal.com/browse/artist/4790014',
    },
  },
  {
    slug: 'a-garden-faire',
    title: 'A Garden Faire',
    year: '2020',
    category: 'adult-contemporary',
    subtitle: '14 Calming & Inspiring Piano Instrumentals',
    description:
      'A 14-song compilation of calming and inspiring instrumentals featuring Jim Valley on piano, with multi-instrumentalists Bruce Kurnow, Jim Hoke, and Austin Hoke.',
    coverImage: 'gardenfaire-cover-800.jpg',
    backCoverImage: 'gardenfaire-backcover-500.jpg',
    extraImages: ['gardenfaire-credits-700.jpg'],
    tracks: [
      'Ebb & Flow',
      'Celtic Wedding',
      'Resilience',
      'Spring Fandango',
      'Walter Popsicle',
      'Really Pretty',
      'Lamp Light',
      'Candle Light',
      'Starling',
      'Prayer Wheel',
      'Healing Song',
      'Lavender Dreams',
      "Blake's Song",
      'If I Were A Bird Tonight',
    ],
    reviews: [
      {
        quote: "This touches the heart and carries it to the most wonderful place. It's mesmerizing.",
        author: 'Nancy Immel',
      },
    ],
    youtubeEmbed: 'https://www.youtube.com/embed/0cn9FrZQVIQ',
    price: '$15.00',
    availability: 'Personally autographed CD + free postage (via official shop)',
    streamingLinks: {
      spotify: 'https://open.spotify.com/artist/1TSxcDvIWoyF3oRFOJMVhi',
      appleMusic: 'https://music.apple.com/us/artist/jim-valley/59363174',
      amazonMusic: 'https://music.amazon.com/artists/B001BMKFWO/jim-valley',
    },
  },
  {
    slug: 'rolling-sea',
    title: 'Rolling Sea',
    year: '2002',
    category: 'adult-contemporary',
    subtitle: 'Return to Adult Contemporary Songwriting',
    description:
      'In 2002, Jim put his children’s tours on brief hiatus to make a celebrated return to adult contemporary music with Rolling Sea—many of whose originals remain staples in Jim Valley Project live shows.',
    coverImage: 'rolling-sea002.jpg',
    backCoverImage: 'rolling-sea-backcover.gif',
    price: '$15.00',
    availability: 'Personally autographed CD + free postage (via official shop)',
    streamingLinks: {
      spotify: 'https://open.spotify.com/artist/1TSxcDvIWoyF3oRFOJMVhi',
      appleMusic: 'https://music.apple.com/us/artist/jim-valley/59363174',
      amazonMusic: 'https://music.amazon.com/artists/B001BMKFWO/jim-valley',
    },
  },
  // Rainbow Planet Children's Music Series
  {
    slug: 'rainbow-planet',
    title: 'Rainbow Planet',
    year: '1980s (Series)',
    category: 'rainbow-planet',
    subtitle: 'Original Rainbow Planet Children’s Album',
    description:
      'Born from Jim’s very first 1980 Friendship Workshop, featuring the signature anthem "Rainbow Planet" ("I am special, You are special, We are special together").',
    coverImage: 'rainbow-planet-cover3.jpg',
    price: '$9.99',
    availability: 'Listed on Rainbow Planet Store (verify current stock)',
    streamingLinks: {
      spotify: 'https://open.spotify.com/artist/1TSxcDvIWoyF3oRFOJMVhi',
      appleMusic: 'https://music.apple.com/us/artist/jim-valley/59363174',
    },
  },
  {
    slug: 'friendship-train',
    title: 'Friendship Train',
    year: 'Rainbow Planet Series',
    category: 'rainbow-planet',
    subtitle: 'Songs of Community, Movement & Joy',
    description:
      'All aboard for friendship, fantasy, and fun! Features interactive classroom favorites including "Friendship Train" and movement-ready singalongs.',
    coverImage: 'trainbanner2.jpg',
    price: '$9.99',
    availability: 'Listed on Rainbow Planet Store (verify current stock)',
    streamingLinks: {
      spotify: 'https://open.spotify.com/artist/1TSxcDvIWoyF3oRFOJMVhi',
    },
  },
  {
    slug: 'mcfiddle-deedee',
    title: 'McFiddle DeeDee / Imagine That',
    year: 'Rainbow Planet Series',
    category: 'rainbow-planet',
    subtitle: 'Whimsical Stories & Imagination',
    description:
      'Playful storytelling and imaginative songs crafted for classrooms, assemblies, and family road trips.',
    coverImage: 'mcfiddle.jpg',
    price: '$9.99',
    availability: 'Marked Currently Out of Stock on source store',
    streamingLinks: {
      spotify: 'https://open.spotify.com/artist/1TSxcDvIWoyF3oRFOJMVhi',
    },
  },
  {
    slug: 'dinosaur-ride',
    title: 'Dinosaur Ride',
    year: 'Rainbow Planet Series',
    category: 'rainbow-planet',
    subtitle: 'Prehistoric Adventures in Song',
    description:
      'High-energy children’s music celebrating curiosity, movement, and childhood wonder.',
    coverImage: 'dinosaurride3.jpg',
    price: '$9.99',
    availability: 'Marked Currently Out of Stock on source store',
    streamingLinks: {
      spotify: 'https://open.spotify.com/artist/1TSxcDvIWoyF3oRFOJMVhi',
    },
  },
  {
    slug: 'we-have-a-dream',
    title: 'We Have a Dream',
    year: 'Rainbow Planet Series',
    category: 'rainbow-planet',
    subtitle: 'Ecology, World Cultures & Hope',
    description:
      'Features "We Have a Dream," "Pachamama," "Rain Forest," "Friends Around the World," and "Plant a Seed."',
    coverImage: 'wehaveadream-cover.jpg',
    tracks: [
      'How We Love to Sing',
      'Witchi Tai',
      'Eco',
      'Wecology',
      'Waterfall',
      'Find a Penny',
      'Home',
      'Friends Around the World',
      'Plant a Seed',
      'Pachamama',
      'Add Your Happiness',
      'La Bamba',
      'Leprechaun Song',
      'Rain Forest',
      'Father Eternity',
      'We Have a Dream',
    ],
    price: '$9.99',
    availability: 'Listed on Rainbow Planet Store (verify current stock)',
    streamingLinks: {
      spotify: 'https://open.spotify.com/artist/1TSxcDvIWoyF3oRFOJMVhi',
    },
  },
  {
    slug: 'rainbow-garden',
    title: 'Rainbow Garden',
    year: 'Rainbow Planet Series',
    category: 'rainbow-planet',
    subtitle: 'Nature, Seasons & Student Co-Written Songs',
    description:
      'Inspired by Jim’s own flower garden in Gig Harbor and co-written with students, featuring "Rainbow," "Cooperation," "As I Walk," "Funky Monkey," and "Song to Autumn."',
    coverImage: 'rainbow-garden-cover3.gif',
    extraImages: ['jim-in-garden.gif'],
    tracks: [
      'As I Walk',
      'Cooperation',
      'Aeo, I Am',
      "O'opu",
      'Children of the Same World',
      'Neptune',
      'Rainbow',
      'Snow',
      'Animals, Animals',
      'Rainbow Garden',
      'Funky Monkey',
      'Pita and Rita',
      'Go to the Moon',
      'Song to Autumn',
      'Jungle in the Bedroom',
      'Laugh With Me Sunshine',
    ],
    price: '$9.99',
    availability: 'Listed on Rainbow Planet Store (verify current stock)',
    streamingLinks: {
      spotify: 'https://open.spotify.com/artist/1TSxcDvIWoyF3oRFOJMVhi',
    },
  },
  {
    slug: 'rainbow-dreams',
    title: 'Rainbow Dreams',
    year: 'Rainbow Planet Series',
    category: 'rainbow-planet',
    subtitle: 'Gentle Lullabies & Dreamy Melodies',
    description:
      'Soothing bedtime and quiet-time songs including "Vespers" and "Peace," accompanied by downloadable lyrics & credits PDFs.',
    coverImage: 'rainbowdreams-frontcover.jpg',
    extraImages: ['jim-rainbowdreams-inside.jpg'],
    price: '$9.99',
    availability: 'Listed on Rainbow Planet Store (verify current stock)',
    streamingLinks: {
      spotify: 'https://open.spotify.com/artist/1TSxcDvIWoyF3oRFOJMVhi',
    },
  },
  {
    slug: 'family',
    title: 'Family',
    year: 'Rainbow Planet Series',
    category: 'rainbow-planet',
    subtitle: 'Celebrating Family & Community',
    description:
      'Referenced in Jim Valley’s official discography celebrating family bonds and shared music across generations.',
    coverImage: 'box-tapes.gif',
    availability: 'Archival release (verify availability)',
    streamingLinks: {
      spotify: 'https://open.spotify.com/artist/1TSxcDvIWoyF3oRFOJMVhi',
    },
  },
  {
    slug: 'dance-inside-your-heart',
    title: 'Dance Inside Your Heart',
    year: 'Rainbow Planet Series',
    category: 'rainbow-planet',
    subtitle: 'Movement & Joyful Expression',
    description:
      'Referenced in Jim Valley’s official biography and children’s music catalog.',
    coverImage: 'rainbowplanet-blue.png',
    availability: 'Archival release (verify availability)',
    streamingLinks: {
      spotify: 'https://open.spotify.com/artist/1TSxcDvIWoyF3oRFOJMVhi',
    },
  },
];

export function getAlbumBySlug(slug: string): Album | undefined {
  return ALBUMS.find((a) => a.slug === slug);
}
