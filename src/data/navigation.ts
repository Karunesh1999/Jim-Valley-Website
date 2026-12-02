export interface NavItem {
  label: string;
  to: string;
  description?: string;
}

export interface NavGroup {
  label: string;
  to: string;
  items?: NavItem[];
}

export const MAIN_NAV_GROUPS: NavGroup[] = [
  { label: 'BIO', to: '/bio' },
  { label: 'JVP', to: '/jvp' },
  {
    label: 'MUSIC',
    to: '/music',
    items: [
      { label: 'Music & Discography', to: '/music', description: 'Explore all albums & streaming' },
      { label: 'Hidden Gems (2025)', to: '/music/hidden-gems', description: 'Latest retrospective collection' },
      { label: 'Toward the Sacred (2023)', to: '/music/toward-the-sacred', description: 'Spiritual & poetic songs' },
      { label: 'Sit Upon the Moon (2021)', to: '/music/sit-upon-the-moon', description: '14 original vocal & piano songs' },
      { label: 'A Garden Faire (2020)', to: '/music/a-garden-faire', description: 'Calming piano instrumentals' },
      { label: 'Rolling Sea (2002)', to: '/music/rolling-sea', description: 'Adult contemporary return' },
    ],
  },
  {
    label: 'RAINBOW PLANET',
    to: '/rainbow-planet',
    items: [
      { label: 'Rainbow Planet Overview', to: '/rainbow-planet', description: 'Children’s music & joyful education' },
      { label: 'Rainbow Planet Home', to: '/rainbow-planet/home', description: 'Welcome & featured video' },
      { label: 'About Jim & History', to: '/rainbow-planet/about-jim', description: 'Educational journey & press' },
      { label: 'School Programs', to: '/rainbow-planet/school-workshops', description: 'Assemblies, workshops & concerts' },
      { label: 'Teachers Hub', to: '/rainbow-planet/teachers', description: 'Lyrics, movements & lesson plans' },
      { label: 'Kids Hub', to: '/rainbow-planet/kids', description: 'Coloring pages, art & poetry' },
      { label: 'Rainbow Planet Store', to: '/rainbow-planet/store', description: 'Children’s CDs, books & DVDs' },
    ],
  },
  { label: 'SHOP', to: '/shop' },
  { label: 'CONTACT', to: '/contact' },
];

export const RAINBOW_PLANET_NAV = {
  about: [
    { label: 'About Jim', to: '/rainbow-planet/about-jim' },
    { label: 'Press & Media', to: '/rainbow-planet/press' },
    { label: 'History', to: '/rainbow-planet/history' },
    { label: "Jim's Garden", to: '/rainbow-planet/jims-garden' },
  ],
  programs: [
    { label: 'Mission', to: '/rainbow-planet/mission' },
    { label: 'Why Rainbow Planet?', to: '/rainbow-planet/why-rainbow-planet' },
    { label: 'School Assemblies', to: '/rainbow-planet/school-assemblies' },
    { label: 'School Workshops', to: '/rainbow-planet/school-workshops' },
    { label: 'School Adventures', to: '/rainbow-planet/school-adventures' },
    { label: 'Family Concerts', to: '/rainbow-planet/family-concerts' },
    { label: 'Educational Conferences', to: '/rainbow-planet/educational-conferences' },
  ],
  teachers: [
    { label: 'Teachers Hub', to: '/rainbow-planet/teachers' },
    { label: 'Song Lyrics', to: '/rainbow-planet/lyrics' },
    { label: 'Movements', to: '/rainbow-planet/movements' },
    { label: 'Lesson Plans', to: '/rainbow-planet/lesson-plans' },
    { label: 'Posters', to: '/rainbow-planet/posters' },
    { label: 'What Teachers Say', to: '/rainbow-planet/teacher-testimonials' },
  ],
  kids: [
    { label: 'Kids Hub', to: '/rainbow-planet/kids' },
    { label: 'Coloring Pages', to: '/rainbow-planet/coloring-pages' },
    { label: "Kids' Art", to: '/rainbow-planet/kids-art' },
    { label: "Kids' Poetry", to: '/rainbow-planet/kids-poetry' },
    { label: 'What Kids Say', to: '/rainbow-planet/kids-testimonials' },
  ],
  whatsNew: [
    { label: "What's New", to: '/rainbow-planet/whats-new' },
    { label: 'Media', to: '/rainbow-planet/media' },
    { label: 'Travelogue', to: '/rainbow-planet/travelogue' },
  ],
  musicAndStore: [
    { label: "Children's CDs", to: '/rainbow-planet/cds' },
    { label: 'DVDs', to: '/rainbow-planet/dvds' },
    { label: 'Books', to: '/rainbow-planet/books' },
    { label: 'Rainbow Planet Store', to: '/rainbow-planet/store' },
    { label: 'Videos', to: '/rainbow-planet/videos' },
    { label: 'Sample Music', to: '/rainbow-planet/sample-music' },
    { label: 'Rainbow Planet Contact', to: '/rainbow-planet/contact' },
  ],
};

export const STREAMING_PLATFORMS = {
  spotify: 'https://open.spotify.com/artist/1TSxcDvIWoyF3oRFOJMVhi?si=21vMmwKAQ1Odp9SUYQ0BFQ',
  appleMusic: 'https://music.apple.com/us/artist/jim-valley/59363174',
  amazonMusic: 'https://music.amazon.com/artists/B001BMKFWO/jim-valley',
  tidal: 'https://tidal.com/browse/artist/4790014',
  youtubeChannel: 'https://www.youtube.com/channel/UCFPv9sOE0ENLQTmcVGxZXTg',
};
