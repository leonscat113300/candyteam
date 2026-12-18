import { SiteSEOConfig } from '../types/content';
import { STUDIO_ASSETS } from './assets';

export const INITIAL_SEO_CONFIG: SiteSEOConfig = {
  siteName: 'CandyGame',
  titleTemplate: '%s | CandyGame',
  defaultSeo: {
    title: 'CandyGame — Mobile Game Studio | Brain Hero & Stickman Painter',
    description:
      'CandyGame is an independent mobile game studio crafting Brain Hero and Stickman Painter—playful brain puzzle and kids coloring games for Android on Google Play.',
    canonicalUrl: '/',
    ogImage: STUDIO_ASSETS.homeHeroStudio.url,
    keywords: [
      'CandyGame',
      'CandyGame Studio',
      'Mobile Game Development Studio',
      'Android Games',
      'Google Play Games',
      'Brain Hero',
      'Stickman Painter',
      'Offline Puzzle Game',
      'Kids Coloring Game',
    ],
  },
  pages: {
    home: {
      title: 'CandyGame — Mobile Game Studio | Brain Hero & Stickman Painter',
      description:
        'Discover Brain Hero and Stickman Painter by CandyGame—tricky brain puzzle challenges and magical kids coloring games built for Android on Google Play.',
      canonicalUrl: '/',
      ogImage: STUDIO_ASSETS.homeHeroStudio.url,
      keywords: [
        'CandyGame',
        'Mobile Game Studio',
        'Android Puzzle Games',
        'Brain Hero',
        'Stickman Painter',
        'Google Play',
      ],
    },
    games: {
      title: 'Android Games Catalog — Puzzle & Casual Titles | CandyGame',
      description:
        'Explore official CandyGame Android titles on Google Play, including Brain Hero offline puzzle challenges and Stickman Painter creative coloring fun for kids.',
      canonicalUrl: '/games.html',
      ogImage: STUDIO_ASSETS.homeHeroStudio.url,
      keywords: [
        'CandyGame Games',
        'Android Game Catalog',
        'Brain Hero Android',
        'Stickman Painter Android',
        'Google Play Casual Games',
      ],
    },
    'brain-hero': {
      title: 'Brain Hero — Fun Brain Puzzle Game & Tricky Challenges | CandyGame',
      description:
        'Challenge your mind with Brain Hero by CandyGame! Solve hundreds of tricky puzzles, brain teasers, and creative riddles on Android—even offline.',
      canonicalUrl: '/brain-hero.html',
      ogImage: STUDIO_ASSETS.brainHeroIcon.url,
      keywords: [
        'Brain Hero',
        'Brain Puzzle Game',
        'Brain Teaser Game',
        'Offline Puzzle Game Android',
        'Tricky Riddles',
        'CandyGame',
      ],
    },
    'stickman-painter': {
      title: 'Stickman Painter — Kids Coloring & Creative Drawing Game | CandyGame',
      description:
        'Explore Stickman Painter by CandyGame! Paint cute animals, fairy-tale castles, and vibrant coloring pages across 20 creative categories for kids on Android.',
      canonicalUrl: '/stickman-painter.html',
      ogImage: STUDIO_ASSETS.stickmanPainterIcon.url,
      keywords: [
        'Stickman Painter',
        'Kids Coloring Game Android',
        'Creative Drawing App',
        'Toddler Coloring Game',
        'CandyGame',
      ],
    },
    about: {
      title: 'About CandyGame — Independent Android Game Studio',
      description:
        'Learn how CandyGame designs tactile, expressive Android games with player-first clarity, playful art, and dependable performance for Google Play.',
      canonicalUrl: '/about.html',
      ogImage: STUDIO_ASSETS.aboutStudioStory.url,
      keywords: [
        'About CandyGame',
        'Indie Mobile Game Studio',
        'Android Game Developers',
        'CandyGame Philosophy',
      ],
    },
    contact: {
      title: 'Contact CandyGame — Player Support & Studio Inquiries',
      description:
        'Reach CandyGame at support@candygame.bond for player support on Brain Hero or Stickman Painter, press inquiries, and publishing collaborations.',
      canonicalUrl: '/contact.html',
      ogImage: STUDIO_ASSETS.homeHeroStudio.url,
      keywords: [
        'Contact CandyGame',
        'support@candygame.bond',
        'CandyGame Support',
        'Mobile Game Studio Contact',
      ],
    },
  },
};
