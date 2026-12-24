/**
 * Hero art is pre-built by scripts/build-images.mjs into AVIF/WebP/JPEG at
 * 1600w and 900w. Frontmatter stores the extension-less base path
 * (e.g. "/images/metal-roofing"); these helpers expand it.
 */

export const srcset = (base: string, ext: 'avif' | 'webp' | 'jpg') =>
  `${base}-900.${ext} 900w, ${base}.${ext} 1600w`;

export const fallback = (base: string) => `${base}.jpg`;

/** Sized for a full-bleed hero. */
export const HERO_SIZES = '100vw';

/**
 * Alt text for each hero photo, keyed by base path. Written from looking at the
 * actual image: describe only what is visible in the frame.
 */
const HERO_ALT: Record<string, string> = {
  '/images/hot-springs-roofing-hero':
    'A two-story white house with a metal porch roof and a yellow front door, seen from the street',
  '/images/shingle-roofing':
    'A large new home wrapped in house wrap with a freshly installed dark shingle roof and a roofer on the ridge',
  '/images/metal-roofing':
    'A blue two-story home with a stone lower level and a light-colored metal roof, seen from the front yard',
  '/images/metal-roof-home':
    'A long blue house with a light metal roof and a wraparound deck, with a second metal-roofed building beside it',
  '/images/storm-damage':
    'A brick home with large patches of shingles torn off and bare decking showing after a storm',
  '/images/roof-repair':
    'A Speedy Gonzalez Roofing crew working at a two-story white house, with ladders set up and a company banner on the porch',
  '/images/hail-damage':
    'Close-up of an asphalt shingle with a hail bruise where the granules have been knocked off',
  '/images/hail-inspection':
    'A dark shake-style roof with many broken and lifted pieces and leaf debris after a storm',
  '/images/roof-inspection':
    'A chalk circle marking a damaged spot on brown asphalt shingles during a roof inspection',
  // Public-domain stock, not a Speedy job (see scripts/build-images.mjs).
  '/images/tpo-flat-roof': 'A flat membrane roof with white metal edging, overlooking a green yard',
};

/** Fails the build when a hero photo has no alt text, so a blank can't ship. */
export const heroAlt = (base: string) => {
  const alt = HERO_ALT[base];
  if (!alt) throw new Error(`No alt text for hero "${base}". Add it to HERO_ALT in src/data/images.ts`);
  return alt;
};
