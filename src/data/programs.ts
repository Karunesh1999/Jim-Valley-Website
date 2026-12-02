export interface ProgramInfo {
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  highlights: string[];
  image: string;
  pdfLink?: string;
}

export const RAINBOW_PILLARS = [
  'Creativity & Imagination',
  'Friendship & Kindness',
  'Self-Esteem ("I am special, You are special, We are special together")',
  'Cultural Diversity & Global Awareness',
  'Environmental Awareness & Ecology',
  'Music, Movement & Sign Language',
];

export const RAINBOW_PROGRAMS: ProgramInfo[] = [
  {
    slug: 'school-assemblies',
    title: 'School Assemblies',
    subtitle: 'Singing, Movement, Sign Language & Stories',
    summary:
      'In Jim Valley’s Rainbow Planet assemblies, the school community enjoys a celebration of singing, movement, sign language, and stories with no preparation required. Assemblies can be designed to fit your school’s mission and goals.',
    highlights: [
      'One-day program: three 40–50 minute sessions divided by grade level OR two sessions with a culminating assembly',
      'Addresses getting along, working together, and friendship',
      'No advance preparation required',
      'All aboard for friendship, fantasy, and fun!',
    ],
    image: 'kids.jpg',
  },
  {
    slug: 'school-workshops',
    title: 'School Workshops & Residencies',
    subtitle: 'One-Day Workshops to Week-Long Residencies',
    summary:
      'A cooperative adventure in creative expression for children and teachers. Songwriting, group singing, and movement are explored through themes of friendship, nature, culture, and imagination.',
    highlights: [
      'One-day workshops or week-long residencies (2–3 sessions per group + culminating celebration)',
      'Jim weaves students’ creative writings and poetry into original songs on the spot',
      'Leaves a recorded CD of student-created songs with the school',
      'Optional evening family concert bringing families together',
    ],
    image: 'workshops.jpg',
    pdfLink: '/assets/pdfs/rainbow-planet/workshop_format.pdf',
  },
  {
    slug: 'school-adventures',
    title: 'School Adventures',
    subtitle: 'Stories from 30+ Years of Visiting Schools Worldwide',
    summary:
      'Memorable moments from schools across the United States and abroad—like Libby School in Spokane, Washington, where classes created friendship posters and a student’s "bip bop" rhythm turned into an instant classroom song.',
    highlights: [
      'Cooperative class poems set to melody on the spot (slow, fast, ballad, rock & roll, or country)',
      'Friendship posters portraying kindness and stewardship of our fragile planet',
      'Giving every student permission to be their creative self',
    ],
    image: 'workshop.jpg',
  },
  {
    slug: 'family-concerts',
    title: 'Family Concerts',
    subtitle: 'Interactive Musical Adventures for All Ages',
    summary:
      'Lively concerts combining original upbeat Rainbow Planet tunes with classic rock & roll favorites like "Splish Splash," "Hand Jive," and "Johnny B. Goode." Available for community concert series, parks, festivals, and school family nights.',
    highlights: [
      'High-steppin’ energy from a former member of Paul Revere & The Raiders',
      'Interactive group singing and movement for children and adults alike',
      'Family Evening School Concerts paired with school residencies',
    ],
    image: 'nightconcert.jpg',
  },
  {
    slug: 'educational-conferences',
    title: 'Educational Conferences',
    subtitle: 'Keynote Presentations & Educator Workshops',
    summary:
      'A popular keynote presenter at state, national, and international conferences (including NESA in Dubai, KTOTS in Houston, and Gifted & Special Ed in Sun Valley, ID), Jim models how to weave music, movement, and sign language into everyday learning.',
    highlights: [
      'Handouts of movement diagrams, group singing ideas, and creative writing activities',
      'Practical ways to connect music, movement, creativity, and literacy',
      'Keynote and breakout session formats available',
    ],
    image: 'conference.jpg',
  },
];

export const PRESS_ARTICLES = [
  {
    title: 'Poems Become Songs at School Program (Bittersweet Elementary)',
    publication: 'South Bend Tribune',
    author: 'Alicia Smith, Staff Writer',
    date: 'January 2011',
    excerpt:
      'Students at Bittersweet Elementary School in Mishawaka saw one of their poems become an instant song during Jim Valley’s presentation.',
    pdfUrl: '/assets/pdfs/rainbow-planet/southbendtribune-2011.pdf',
  },
  {
    title: 'Pied Piper Performs: Charismatic Valley Sings, Dances for McNary Elementary',
    publication: 'The Oregonian / Local Press Archive',
    author: 'Press Archive',
    date: 'Archival Feature',
    excerpt:
      'Jim Valley danced, sang and conversed with McNary Elementary School students in Umatilla—one stop on a worldwide itinerary including Russia, India, Egypt, South America, and Saudi Arabia.',
    pdfUrl: '/assets/pdfs/rainbow-planet/oregonian.pdf',
  },
  {
    title: 'Gig Harbor Garden Tour Feature',
    publication: 'Peninsula Gateway',
    author: 'Peninsula Gateway',
    date: 'June 2011',
    excerpt:
      'Jim’s Gig Harbor flower garden—featuring zinnias, lupine, and rhododendrons—was featured as part of the June 2011 Gig Harbor Garden Tour.',
    imageUrl: '/assets/rainbow-planet/home/gateway.jpg',
  },
  {
    title: 'Democrat News School Visit Feature',
    publication: 'Democrat News',
    author: 'Press Archive',
    date: 'Archival Feature',
    excerpt: 'Coverage of Jim Valley’s Rainbow Planet school residency and student songwriting.',
    pdfUrl: '/assets/pdfs/rainbow-planet/democrat-news.pdf',
  },
  {
    title: 'The Huntley Farmside Feature',
    publication: 'The Huntley Farmside',
    author: 'Press Archive',
    date: 'Archival Feature',
    excerpt: 'Newspaper feature highlighting Jim Valley’s interactive music and movement program.',
    pdfUrl: '/assets/pdfs/rainbow-planet/the-huntley-farmside.pdf',
  },
  {
    title: 'Grand Fork News Feature',
    publication: 'Grand Fork News',
    author: 'Press Archive',
    date: 'Archival Feature',
    excerpt: 'Archival press coverage of Jim Valley’s Rainbow Planet school workshops.',
    pdfUrl: '/assets/pdfs/rainbow-planet/grand-fork-news.pdf',
  },
];
