export interface AssetEntry {
  id: string;
  label: string;
  expectedFilename: string;
  url: string;
  kind: 'logo' | 'game-icon' | 'screenshot' | 'og-image' | 'illustration';
  fallbackKey: 'candygame-logo' | 'brain-hero' | 'brain-challenge' | 'stickman-painter' | 'color-world' | 'generic-game';
}

export const BRAIN_HERO_SCREENSHOTS: string[] = [
  './assets/aistudio/Screenshot_________-_______2d37cf6b.jpg',
  './assets/aistudio/Screenshot_________-_______2e3abdf2.jpg',
  './assets/aistudio/Screenshot_________-_______3503b188.jpg',
  './assets/aistudio/Screenshot_________-_______7920610d.jpg',
  './assets/aistudio/Screenshot_________-_______a2c67023.jpg',
  './assets/aistudio/Screenshot_________-_______472aa62f.jpg',
  './assets/aistudio/Screenshot_________-_______2588ad1f.jpg',
  './assets/aistudio/Screenshot_________-_______fd1c3923.jpg',
];

export const STICKMAN_PAINTER_SCREENSHOTS: string[] = [
  './assets/aistudio/Kawaii_Castle_Coloring_App_compressed_7035d989.webp',
  './assets/aistudio/Kawaii_Pencil_Coloring_App_compressed_e8f8b3bf.webp',
  './assets/aistudio/Kawaii_Soap_Dispenser_Coloring_App_compressed_6019aeb3.webp',
  './assets/aistudio/Kawaii_Space_Coloring_App_Scene_compressed_19f85069.webp',
  './assets/aistudio/Cheerful_Flower_Coloring_App_Scene_compressed_e88d2161.webp',
  './assets/aistudio/Colorful_Castle_Coloring_App_compressed_520ebb1e.webp',
  './assets/aistudio/Colorful_Kawaii_Cow_Drawing_App_compressed_2630f8f9.webp',
  './assets/aistudio/Kawaii_Bunny_Coloring_App_Screenshot_compressed_9b92fd47.webp',
];

/**
 * Central asset registry for CandyGame.
 */
export const STUDIO_ASSETS: Record<string, AssetEntry> = {
  logo: {
    id: 'studio-logo',
    label: 'CandyGame Studio Logo',
    expectedFilename: 'Candy_Team_Game_Studio_Logo_c7b30204.webp',
    url: './assets/aistudio/Candy_Team_Game_Studio_Logo_c7b30204.webp',
    kind: 'logo',
    fallbackKey: 'candygame-logo',
  },
  brainHeroIcon: {
    id: 'brain-hero-icon',
    label: 'Brain Hero Game Icon',
    expectedFilename: 'Kawaii_Brain_Puzzle_Icon-Photoroom_d3e2b289.png',
    url: './assets/aistudio/Kawaii_Brain_Puzzle_Icon-Photoroom_d3e2b289.png',
    kind: 'game-icon',
    fallbackKey: 'brain-hero',
  },
  stickmanPainterIcon: {
    id: 'stickman-painter-icon',
    label: 'Stickman Painter Game Icon',
    expectedFilename: 'gyf-Photoroom_3378e090.png',
    url: './assets/aistudio/gyf-Photoroom_3378e090.png',
    kind: 'game-icon',
    fallbackKey: 'stickman-painter',
  },
  pillarErgonomics: {
    id: 'pillar-ergonomics',
    label: 'Tactile Mobile Ergonomics Illustration',
    expectedFilename: 'pillar_ergonomics_1795677108435.jpg',
    url: './src/assets/images/pillar_ergonomics_1795677108435.jpg',
    kind: 'illustration',
    fallbackKey: 'generic-game',
  },
  pillarVisualIdentity: {
    id: 'pillar-visual-identity',
    label: 'Expressive Visual Identity Illustration',
    expectedFilename: 'pillar_visual_identity_1795677109221.jpg',
    url: './src/assets/images/pillar_visual_identity_1795677109221.jpg',
    kind: 'illustration',
    fallbackKey: 'generic-game',
  },
  pillarReplayability: {
    id: 'pillar-replayability',
    label: 'Focused Replayability Illustration',
    expectedFilename: 'pillar_replayability_1795677109473.jpg',
    url: './src/assets/images/pillar_replayability_1795677109473.jpg',
    kind: 'illustration',
    fallbackKey: 'generic-game',
  },
  aboutStudioStory: {
    id: 'about-studio-story',
    label: 'Our Studio Story Illustration',
    expectedFilename: 'about_studio_story_1795677109027.jpg',
    url: './src/assets/images/about_studio_story_1795677109027.jpg',
    kind: 'illustration',
    fallbackKey: 'generic-game',
  },
  aboutMissionVision: {
    id: 'about-mission-vision',
    label: 'Mission Illustration',
    expectedFilename: 'about_mission_vision_1795677109801.jpg',
    url: './src/assets/images/about_mission_vision_1795677109801.jpg',
    kind: 'illustration',
    fallbackKey: 'generic-game',
  },
  aboutVision: {
    id: 'about-vision',
    label: 'Vision Illustration',
    expectedFilename: 'about_vision_1795678955304.jpg',
    url: './src/assets/images/about_vision_1795678955304.jpg',
    kind: 'illustration',
    fallbackKey: 'generic-game',
  },
  aboutValueClarity: {
    id: 'about-value-clarity',
    label: 'Player-First Clarity Illustration',
    expectedFilename: 'about_value_clarity_1795677110888.jpg',
    url: './src/assets/images/about_value_clarity_1795677110888.jpg',
    kind: 'illustration',
    fallbackKey: 'generic-game',
  },
  aboutValueCraft: {
    id: 'about-value-craft',
    label: 'Creative Craftsmanship Illustration',
    expectedFilename: 'about_value_craft_1795677111493.jpg',
    url: './src/assets/images/about_value_craft_1795677111493.jpg',
    kind: 'illustration',
    fallbackKey: 'generic-game',
  },
  aboutValueEngineering: {
    id: 'about-value-engineering',
    label: 'Dependable Engineering Illustration',
    expectedFilename: 'about_value_engineering_1795677112020.jpg',
    url: './src/assets/images/about_value_engineering_1795677112020.jpg',
    kind: 'illustration',
    fallbackKey: 'generic-game',
  },
  homeHeroStudio: {
    id: 'home-hero-studio',
    label: 'CandyGame Mobile Studio Workspace',
    expectedFilename: 'hero_mobile_studio_1795718243643.jpg',
    url: './src/assets/images/hero_mobile_studio_1795718243643.jpg',
    kind: 'illustration',
    fallbackKey: 'generic-game',
  },
  teamHosseinKhan: {
    id: 'team-hossein-khan',
    label: 'Hossein Khan — Management & Game Design',
    expectedFilename: '1_7e654790.jpg',
    url: './assets/aistudio/1_7e654790.jpg',
    kind: 'illustration',
    fallbackKey: 'generic-game',
  },
  teamAmirhosseinKarimi: {
    id: 'team-amirhossein-karimi',
    label: 'Amirhossein Karimi — Development',
    expectedFilename: '2_7bbb7d9e.webp',
    url: './assets/aistudio/2_7bbb7d9e.webp',
    kind: 'illustration',
    fallbackKey: 'generic-game',
  },
  teamAmirrezaAfkar: {
    id: 'team-amirreza-afkar',
    label: 'Amirreza Afkar — Art & Graphics',
    expectedFilename: '3_7300c7f1.webp',
    url: './assets/aistudio/3_7300c7f1.webp',
    kind: 'illustration',
    fallbackKey: 'generic-game',
  },
};
