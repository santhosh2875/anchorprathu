// Every word, photo and clip on the anchor site lives here. Edit this file; the page follows.
// Facts: his portfolio + Instagram + his own voice brief (90+ events, 60+ weddings, etc.).
// Rule kept on purpose: each photo is used ONCE on the page, so nothing repeats.

export const HOST = {
  name: 'Prathu',
  full: 'Prathosh',
  line: 'Anchor and host from Chennai',
  tagline: 'The voice that runs your stage.',
  intro: 'College culturals of thousands, concerts, weddings and receptions, corporate nights. He reads the room, keeps the energy up, and never lets the mic go quiet.',
  base: 'Based in Chennai. Travels anywhere for the right stage.',
  phone: '+917904047456',
  phoneLabel: '79040 47456',
  email: 'vjprathuofficial@gmail.com',
  instagram: 'https://www.instagram.com/actorprathu',
  handle: '@actorprathu',
  followers: '147K',
};

// The hero video. It starts on the strongest frame (him pointing into the camera) and loops
// between loopFrom and loopTo, which keeps the dark opener and the end logo out of the loop.
export const HERO = {
  src: 'media/hero.mp4',
  poster: 'img/poster/hero.webp',     // the exact frame at `start`, so there's no jump
  ambient: 'img/poster/hero-ambient.webp',
  start: 9.0,
  loopFrom: 2.4,
  loopTo: 25.9,
  credit: 'Hero video by iGlow Studioz',
};

// The LED ticker under the hero: the signage of his world.
export const TICKER = [
  '90+ events hosted', 'Concerts', '60+ weddings and receptions', 'Corporate nights',
  'Sangeet', 'College culturals', 'Destination weddings', 'Birthday parties', 'Brand launches',
];

// The numbers are the pitch. Counted up once when they scroll into view.
export const STATS = [
  { n: 90, suffix: '+', label: 'Events hosted', sub: 'Stages across Tamil Nadu and beyond' },
  { n: 60, suffix: '+', label: 'Weddings and receptions', sub: 'From the muhurtham to the last dance' },
  { n: 5, suffix: '', label: 'Languages on the mic', sub: 'Tamil, English, Telugu, Malayalam, Hindi' },
  { n: 147, suffix: 'K', label: 'People follow him', sub: 'On Instagram, @actorprathu' },
];

// "He'll run your room": a photo grid sized by how big a part of his work each stage is.
// size: 'feature' (big), 'tall', 'wide' or '' (normal). Photos are matched to tile shapes.
// pos = which part of the photo to keep when the tile crops it.
export const HOSTS = [
  { title: 'College culturals', photo: 'fest-crowd', size: 'feature', pos: '55% 60%',
    line: 'Thousands of students on their feet. He holds a whole ground for hours and never lets it dip.' },
  { title: 'Destination weddings', photo: 'hero-tall', size: 'tall', pos: '50% 35%',
    line: 'Palace lawns, beach stages and hill resorts. He travels for it.' },
  { title: 'Weddings and receptions', photo: 'wedding-green', size: '', pos: '50% 30%',
    line: 'The whole evening on cue. Families at ease, every announcement landed.' },
  { title: 'Sangeet and parties', photo: 'party-dance', size: '', pos: '62% 40%',
    line: 'Games, dances and the couple’s entry. He keeps the floor full till the last song.' },
  { title: 'Corporate and brand', photo: 'corporate', size: 'tall', pos: '50% 30%',
    line: 'Launches, award nights and panels. Polished, bilingual and on time.' },
  { title: 'Concerts and live shows', photo: 'crowd-anthem', size: 'wide', pos: '40% 58%',
    line: 'Celebrity nights and music shows. The hype between the sets is his.' },
];

// The gallery: two sliding rows of photos that appear nowhere else on the page.
// v = portrait photo (shown 4:5), otherwise landscape (shown 3:2).
export const PHOTO_ROWS = [
  [
    { id: 'crowd-mic' }, { id: 'shades-up', v: true }, { id: 'laser-arms' }, { id: 'fest-arms' },
    { id: 'orange-mic', v: true }, { id: 'num00' }, { id: 'selfie-crowd' },
  ],
  [
    { id: 'fest-interact' }, { id: 'mall-stage', v: true }, { id: 'reception' }, { id: 'edge-crowd', v: true },
    { id: 'plaid-mic' }, { id: 'castle-mic', v: true },
  ],
];
export const PHOTOS = PHOTO_ROWS.flat().map((p) => p.id);

// Watch: real clips with their own frames as posters. The hero clip isn't repeated here.
export const CLIPS = [
  { src: 'media/live-2.mp4', poster: 'img/poster/live-2.webp', label: 'Hosting a reception' },
  { src: 'media/live-4.mp4', poster: 'img/poster/live-4.webp', label: 'On the main stage' },
  { src: 'media/live-1.mp4', poster: 'img/poster/live-1.webp', label: 'On the dance floor' },
];

// He's also an actor. Kept short, with a link to the full acting portfolio.
export const ACTING = {
  note: 'Anchor on Vijay TV and Jaya TV. On screen, he works across films, web series and music videos.',
  site: 'https://santhosh2875.github.io/actorprathu/',
  films: [
    { title: 'Hey Bruce', meta: 'Music video', poster: '', tag: 'New' },
    { title: 'Nee Forever', meta: 'Netflix film, 2025', poster: 'poster-neeforever' },
    { title: 'Trauma', meta: 'Film, 2025', poster: 'poster-trauma' },
    { title: 'Baby & Baby', meta: 'Film, 2025', poster: 'poster-babybaby' },
    { title: 'Madurai Payyanum Chennai Ponnum', meta: 'aha web series, 2025', poster: 'poster-mpcp' },
    { title: 'Singanallur Signal', meta: 'Film', poster: 'poster-signal', tag: 'Coming soon' },
  ],
};
