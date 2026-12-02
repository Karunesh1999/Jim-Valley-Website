export interface BiographySection {
  id: string;
  era: string;
  title: string;
  paragraphs: string[];
  image?: string;
  imageCaption?: string;
  youtubeEmbed?: string;
}

export const BIOGRAPHY_SECTIONS: BiographySection[] = [
  {
    id: 'early-days',
    era: '1940s – 1957',
    title: 'Early Days & First Guitar',
    paragraphs: [
      'As a young boy, Jim Valley always felt a magical love toward music and dance. His parents and both grandmothers played piano, adding joy and life to family gatherings where they would sing happy songs together on road trips.',
      'In 1953, in the fourth grade, Jim learned the trumpet. Two years later, in seventh grade in 1955, hearing "Rock Around the Clock" swept him away. By age 15, he wrote his first song and formed his first band, Vince Valley and the Chain Gang.',
    ],
    image: 'jim-age15.gif',
    imageCaption: 'Jim Valley at age 15 with his first guitar.',
  },
  {
    id: 'the-viceroys',
    era: 'Late 1950s – Early 1960s',
    title: 'The Viceroys & Northwest Rock Pioneers',
    paragraphs: [
      'Soon after his early teenage band, Jim helped form The Viceroys, one of the foundational groups of the Pacific Northwest rock and roll explosion, playing legendary venues like Parker’s Ballroom alongside fellow Northwest icons.',
    ],
    image: 'viceroys-jv-mikerogers-fredzeufeldt-alberry-budpotter-parkersballroom.jpg',
    imageCaption: 'The Viceroys at Parker’s Ballroom (Jim Valley, Mike Rogers, Fred Zeufeldt, Al Berry, Bud Potter).',
  },
  {
    id: 'don-and-the-goodtimes',
    era: 'Mid 1960s',
    title: 'Don & The Goodtimes',
    paragraphs: [
      'Moving on to Don & The Goodtimes, Jim honed his songwriting, vocals, and high-energy stagecraft—writing and singing the garage rock classic "Little Sally Tease" and cementing his place in Northwest rock history.',
    ],
    image: 'jim-don-and-the-goodtimes-400.jpg',
    imageCaption: 'Jim Valley during his Don & The Goodtimes era.',
  },
  {
    id: 'paul-revere-and-the-raiders',
    era: '1966 – 1967',
    title: 'Paul Revere & The Raiders ("Harpo")',
    paragraphs: [
      'In 1966, Jim joined Paul Revere & The Raiders as lead guitarist—known to millions of fans nationwide as the affable "Harpo"—at the height of their national television fame on "Where the Action Is," "The Smothers Brothers Comedy Hour," and "Hollywood Palace."',
    ],
    image: 'jim-raiders-1966.jpg',
    imageCaption: 'Jim Valley ("Harpo") with Paul Revere & The Raiders in 1966.',
  },
  {
    id: 'going-solo',
    era: 'Late 1960s',
    title: 'Going Solo in Laurel Canyon',
    paragraphs: [
      'Post-Raiders came Jim’s sensitive Southern California singer-songwriter phase in L.A.’s famed Laurel Canyon scene, where he signed as a solo artist with Dunhill Records and recorded "Try, Try, Try."',
    ],
    image: 'jim-try-try-try.jpg',
    imageCaption: 'Jim Valley solo release "Try, Try, Try" on Dunhill Records.',
  },
  {
    id: 'return-to-northwest',
    era: '1970s',
    title: 'Return to the Northwest & The Shoestring Orchestra',
    paragraphs: [
      'Returning to his native Pacific Northwest, Jim participated in funky, bluesy folk-rock ensembles including The Shoestring Orchestra & Choir and collaborated with longtime musical friends.',
    ],
    image: 'shoestringorchestra-and-choir.jpg',
    imageCaption: 'The Shoestring Orchestra and Choir in the 1970s.',
  },
  {
    id: 'rainbow-planet',
    era: '1980 – Present',
    title: 'The Birth of Rainbow Planet & Children’s Music',
    paragraphs: [
      'In 1980, Jim was invited by a school administrator to create a "Friendship Workshop" in a troubled school and write a song that would "help us learn to get along." The song "Rainbow Planet" was born.',
      'The workshop was so transformative that Jim became an international troubadour—visiting twenty countries on five continents, earning Parent’s Choice awards, and weaving children’s own poetry and feelings into songs across numerous albums, books, a musical play, and a DVD.',
    ],
    image: 'jim-at-maui.gif',
    imageCaption: 'Jim Valley leading a Rainbow Planet children’s music workshop.',
  },
  {
    id: 'rolling-sea-and-recent',
    era: '2002 – 2025',
    title: 'Rolling Sea & Adult Contemporary Renaissance',
    paragraphs: [
      'In 2002, Jim paused children’s touring to release "Rolling Sea," a celebrated return to adult contemporary songwriting. Between 2020 and 2025, he followed with an extraordinary creative surge: "A Garden Faire" (2020), "Sit Upon the Moon" (2021), "Toward the Sacred" (2023), and "Hidden Gems" (2025).',
    ],
    image: 'jim-young-and-old.jpg',
    imageCaption: 'Jim Valley at the piano in 1979 and today.',
  },
  {
    id: 'jim-valley-project',
    era: '2017 – Present',
    title: 'The Jim Valley Project',
    paragraphs: [
      'Inspired by a March 2017 all-star tribute concert for fellow Northwest icon Buck Ormsby of the Fabulous Wailers, Jim formed the Jim Valley Project with bassist Billy Odden, drummer Jamie LeMessurier (later Billy "Pocket" Barner and Peter Beresford), and guitarist/singer-songwriter Russ Salton.',
    ],
    image: 'jvp-main.jpg',
    imageCaption: 'The Jim Valley Project performing live.',
  },
  {
    id: 'garden-and-philosophy',
    era: 'Ongoing',
    title: 'Gardening, Travel & Philosophy of Life',
    paragraphs: [
      'Away from the stage, one of Jim’s greatest joys is tending his flower garden in Gig Harbor, Washington—growing zinnias, lupine, and rhododendrons for over 30 years—and traveling the world with a spirit of kindness, curiosity, and stewardship of our Rainbow Planet.',
    ],
    image: '2011-garden1.jpg',
    imageCaption: 'Jim’s Gig Harbor flower garden, featured on the 2011 Gig Harbor Garden Tour.',
  },
];
