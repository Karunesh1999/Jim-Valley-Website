export interface ColoringPageItem {
  id: string;
  title: string;
  image: string;
}

export const COLORING_PAGES: ColoringPageItem[] = [
  { id: 'rainbow-planet', title: 'Rainbow Planet', image: 'coloringbook-rainbowplanet.gif' },
  { id: 'friendship-train', title: 'Friendship Train', image: 'coloringbook-friendshiptrain.gif' },
  { id: 'bunny-bounce', title: 'Bunny Bounce', image: 'coloringbook-bunnybounce.gif' },
  { id: 'mcfiddle', title: 'McFiddle DeeDee', image: 'coloringbook-mcfiddle.gif' },
  { id: 'unicorn-song', title: 'Unicorn Song', image: 'coloringbook-unicornsong.gif' },
  { id: 'in-the-swamp', title: 'In the Swamp', image: 'coloringbook-intheswamp.gif' },
  { id: 'friendship', title: 'Friendship', image: 'coloringbook-friendship.gif' },
  { id: 'mermaids', title: 'Mermaids', image: 'coloringbook-mermaids.gif' },
  { id: 'butterflies', title: 'Butterflies', image: 'coloringbook-butterflies.gif' },
  { id: 'splish-splash', title: 'Splish Splash', image: 'coloringbook-splishsplash.gif' },
];

export const KIDS_ART_GALLERY = [
  { title: 'Diversity', image: 'diversity.jpg' },
  { title: 'Holding Hands', image: 'holding_hands.jpg' },
  { title: 'Smile Can Change the World', image: 'smile_can_change_world.jpg' },
  { title: 'Sun & Moon', image: 'sun_moon.jpg' },
  { title: 'Spaceship', image: 'spaceship.jpg' },
  { title: 'Unicorn', image: 'unicorn.jpg' },
  { title: 'Kids Artwork 1', image: 'kidsart.jpg' },
  { title: 'Kids Artwork 2', image: 'kidsart2.jpg' },
  { title: 'Diver & Whale', image: 'diverwhales2.gif' },
];

export const TEACHER_MOVEMENTS = [
  {
    title: 'Hand Jive — Lyric & Movement Sheet',
    image: 'lyrics-hand-jive.gif',
    description: 'Classic hand-jive rhythm and movement guide for classroom singalongs.',
  },
  {
    title: 'Penguins Are My Favorite Sort of Frogs — Movement Sheet',
    image: 'penguins-movements.jpg',
    description: 'Playful penguin waddle and hop movements.',
  },
  {
    title: 'Splish Splash — Lyric & Movement Sheet',
    image: 'lyrics-splish-splash.gif',
    description: 'High-energy rock & roll movement activity.',
  },
  {
    title: 'Joy-oy-oy — Lyric & Movement Sheet',
    image: 'joy-oy-oy-movements.jpg',
    description: 'Expressive joy and community movement diagram.',
  },
];

export const TEACHER_POSTERS = [
  { title: 'Kuwait School Welcome Poster', image: 'poster_kuwait.jpg' },
  { title: 'How We Love to Sing Poster', image: 'poster_howwelove.jpg' },
  { title: 'We Are Special Poster', image: 'poster_wearespecial.jpg' },
  { title: 'Children of the Same World Poster', image: 'poster-children-ofthe-same-.jpg' },
  { title: 'Change the World Poster', image: 'change_world_poster.jpg' },
  { title: 'Teacher Sneakers Poster', image: 'teacher_sneakers.jpg' },
  { title: 'Classroom Welcome Poster', image: 'teachers_2.jpg' },
  { title: 'School Banner Poster', image: 'teacher_3.jpg' },
];

export const LESSON_PLAN_RESOURCES = [
  {
    title: 'Rainbow Planet Workshop Format Guide',
    description: 'Complete overview of one-day and week-long school workshop schedules and teacher preparation tips.',
    pdfUrl: '/assets/pdfs/rainbow-planet/workshop_format.pdf',
  },
  {
    title: 'Friendship Movements Guide',
    description: 'Illustrated movement instructions for "Friendship Train" and classroom community building.',
    pdfUrl: '/assets/pdfs/rainbow-planet/friendship_movements.pdf',
  },
  {
    title: 'Rainbow Dreams Lyrics & Classroom Sheet',
    description: 'Official authorized PDF lyric sheet for the Rainbow Dreams album.',
    pdfUrl: '/assets/pdfs/rainbow-planet/rainbowdreamslyrics.pdf',
  },
  {
    title: 'Rainbow Dreams Credits & Notes',
    description: 'Production notes, instrumentation, and contributor credits for Rainbow Dreams.',
    pdfUrl: '/assets/pdfs/rainbow-planet/rainbowdreamscredits.pdf',
  },
];

export const SONG_LYRICS_INDEX = [
  { title: 'How We Love to Sing', album: 'We Have a Dream', sourceUrl: 'https://www.rainbowplanet.com/lyrics/we_love.html' },
  { title: 'Witchi Tai', album: 'We Have a Dream', sourceUrl: 'https://www.rainbowplanet.com/lyrics/we_witchi.html' },
  { title: 'Eco', album: 'We Have a Dream', sourceUrl: 'https://www.rainbowplanet.com/lyrics/we_eco.html' },
  { title: 'Wecology', album: 'We Have a Dream', sourceUrl: 'https://www.rainbowplanet.com/lyrics/we_wecology.html' },
  { title: 'Friends Around the World', album: 'We Have a Dream', sourceUrl: 'https://www.rainbowplanet.com/lyrics/we_friends.html' },
  { title: 'Plant a Seed', album: 'We Have a Dream', sourceUrl: 'https://www.rainbowplanet.com/lyrics/we_plant.html' },
  { title: 'Pachamama', album: 'We Have a Dream', sourceUrl: 'https://www.rainbowplanet.com/lyrics/we_pach.html' },
  { title: 'Rain Forest', album: 'We Have a Dream', sourceUrl: 'https://www.rainbowplanet.com/lyrics/we_rainforest.html' },
  { title: 'We Have a Dream', album: 'We Have a Dream', sourceUrl: 'https://www.rainbowplanet.com/lyrics/we_dream.html' },
  { title: 'As I Walk', album: 'Rainbow Garden', sourceUrl: 'https://www.rainbowplanet.com/lyrics/garden_walk.html' },
  { title: 'Cooperation', album: 'Rainbow Garden', sourceUrl: 'https://www.rainbowplanet.com/lyrics/garden_coop.html' },
  { title: 'Aeo, I Am', album: 'Rainbow Garden', sourceUrl: 'https://www.rainbowplanet.com/lyrics/garden_aeo.html' },
  { title: 'Children of the Same World', album: 'Rainbow Garden', sourceUrl: 'https://www.rainbowplanet.com/lyrics/garden_children.html' },
  { title: 'Rainbow', album: 'Rainbow Garden', sourceUrl: 'https://www.rainbowplanet.com/lyrics/garden_rainbow.html' },
  { title: 'Rainbow Garden', album: 'Rainbow Garden', sourceUrl: 'https://www.rainbowplanet.com/lyrics/garden_raingarden.html' },
  { title: 'Funky Monkey', album: 'Rainbow Garden', sourceUrl: 'https://www.rainbowplanet.com/lyrics/garden_funky.html' },
  { title: 'Laugh With Me Sunshine', album: 'Rainbow Garden', sourceUrl: 'https://www.rainbowplanet.com/lyrics/garden_laugh.html' },
];

export const VERIFIED_VIDEOS = [
  {
    id: 'Hx6tZBC_1mM',
    title: 'Jim Valley — Biographical & Musical Highlight',
    category: 'Biography & Classic Era',
  },
  {
    id: 'iBdHXvyoX68',
    title: 'The Jim Valley Project — Live Performance',
    category: 'Jim Valley Project',
  },
  {
    id: '50J2E8GM_VU',
    title: 'The Jim Valley Project — Concert Highlight',
    category: 'Jim Valley Project',
  },
  {
    id: '4wZdOMedtcg',
    title: 'Sit Upon the Moon — Album Feature',
    category: 'Adult Contemporary',
  },
  {
    id: '0cn9FrZQVIQ',
    title: 'A Garden Faire — Promo Video',
    category: 'Adult Contemporary',
  },
  {
    id: 'fYJ5AhU2v1E',
    title: 'The Rainbow Planet Experience',
    category: 'Rainbow Planet',
  },
  {
    id: '2K7xbu5vV5w',
    title: 'Music in Motion — "Rainbow Planet" Workshop',
    category: 'Rainbow Planet',
  },
  {
    id: 'IrBAHXqH4-g',
    title: "Jim's Garden — Inspiration for Rainbow Garden",
    category: 'Rainbow Planet',
  },
  {
    id: 'RIPqDZ4CmVg',
    title: 'Paul Revere & The Raiders — "Ups & Downs" (Where the Action Is)',
    category: 'Classic 1960s TV',
  },
];
