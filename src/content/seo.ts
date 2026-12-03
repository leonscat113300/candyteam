import { SiteSEOConfig } from '../types/content';
import { STUDIO_ASSETS } from './assets';

export const INITIAL_SEO_CONFIG: SiteSEOConfig = {
  siteName: 'CandyGame',
  titleTemplate: '%s | CandyGame',
  defaultSeo: {
    title: 'CandyGame — Mobile Game Studio | Brain Challenge & Color World',
    description:
      'CandyGame is an independent mobile game studio crafting Brain Challenge and Color World—playful puzzle and kids coloring games for Android on Google Play.',
    canonicalUrl: '/',
    ogImage: STUDIO_ASSETS.homeHeroStudio.url,
    keywords: [
      'CandyGame',
      'CandyGame Studio',
      'Mobile Game Development Studio',
      'Android Games',
      'Google Play Games',
      'Brain Challenge',
      'Color World',
      'Offline Puzzle Game',
      'Kids Coloring Game',
    ],
  },
  pages: {
    home: {
      title: 'CandyGame — Mobile Game Studio | Brain Challenge & Color World',
      description:
        'Discover Brain Challenge and Color World by CandyGame—creative puzzle brain teasers and relaxing kids coloring games built for Android on Google Play.',
      canonicalUrl: '/',
      ogImage: STUDIO_ASSETS.homeHeroStudio.url,
      keywords: [
        'CandyGame',
        'Mobile Game Studio',
        'Android Puzzle Games',
        'Brain Challenge',
        'Color World',
        'Google Play',
      ],
    },
    games: {
      title: 'Android Games Catalog — Puzzle & Casual Titles | CandyGame',
      description:
        'Explore official CandyGame Android titles on Google Play, including Brain Challenge offline puzzle teasers and Color World creative coloring fun for kids.',
      canonicalUrl: '/games.html',
      ogImage: STUDIO_ASSETS.homeHeroStudio.url,
      keywords: [
        'CandyGame Games',
        'Android Game Catalog',
        'Brain Challenge Android',
        'Color World Android',
        'Google Play Casual Games',
      ],
    },
    'brain-challenge': {
      title: 'Brain Challenge — Offline Logic & Puzzle Game | CandyGame',
      description:
        'Challenge your mind with Brain Challenge by CandyGame. Solve creative puzzles, tricky riddles, and clever brain teasers on Android—playable offline anytime.',
      canonicalUrl: '/brain-challenge.html',
      ogImage: STUDIO_ASSETS.brainChallengeIcon.url,
      keywords: [
        'Brain Challenge',
        'Brain Teaser Game',
        'Offline Puzzle Game Android',
        'Logic Riddles',
        'CandyGame',
      ],
    },
    'color-world': {
      title: 'Color World — Creative Kids Coloring Game | CandyGame',
      description:
        'Explore Color World by CandyGame! Paint adorable characters, fill charming drawings with bright colors, and enjoy relaxing kids coloring fun on Android.',
      canonicalUrl: '/color-world.html',
      ogImage: STUDIO_ASSETS.colorWorldIcon.url,
      keywords: [
        'Color World',
        'Kids Coloring Game Android',
        'Creative Painting App',
        'Casual Coloring Game',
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
        'Reach CandyGame at support@candygame.bond for player support on Brain Challenge or Color World, press inquiries, and publishing collaborations.',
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
