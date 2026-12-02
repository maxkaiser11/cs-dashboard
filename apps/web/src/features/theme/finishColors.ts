/**
 * The accent palettes the app can switch between. Each one has a matching
 * `:root[data-accent="…"]` block in theme.css.
 */
export const ACCENTS = ['amber', 'red', 'orange', 'gold', 'green', 'teal', 'blue', 'purple', 'pink'] as const
export type Accent = (typeof ACCENTS)[number]

export const DEFAULT_ACCENT: Accent = 'amber'

/**
 * Dominant color of a finish, by its name (the part after " | ", without wear).
 * Steam's image CDN doesn't send CORS headers, so we can't sample the icons in the
 * browser — this table is the source of truth instead. It focuses on knife/glove
 * finishes and popular high-value skins, since those dominate an inventory's value.
 * Finishes not listed fall back to the keyword rules below, then to "no color".
 */
const FINISH_ACCENTS: Record<string, Accent> = {
  // ---- Knife finishes ----
  Slaughter: 'red',
  'Crimson Web': 'red',
  Autotronic: 'red',
  Fade: 'pink',
  'Marble Fade': 'orange',
  Doppler: 'purple',
  'Gamma Doppler': 'green',
  Lore: 'gold',
  'Tiger Tooth': 'gold',
  'Case Hardened': 'blue',
  'Blue Steel': 'blue',
  'Bright Water': 'blue',
  Freehand: 'blue',
  Ultraviolet: 'purple',
  'Black Laminate': 'red',
  'Damascus Steel': 'teal',
  'Rust Coat': 'orange',
  'Boreal Forest': 'green',
  'Forest DDPAT': 'green',
  'Safari Mesh': 'gold',
  Scorched: 'orange',

  // ---- Glove finishes ----
  Slingshot: 'red',
  Vice: 'pink',
  "Pandora's Box": 'purple',
  Superconductor: 'blue',
  'Hedge Maze': 'green',
  Omega: 'gold',
  Amphibious: 'teal',
  'Bronze Morph': 'orange',
  Arid: 'gold',
  'Crimson Kimono': 'red',
  'Crimson Weave': 'red',
  'King Snake': 'green',
  'Emerald Web': 'green',
  'Imperial Plaid': 'red',
  Overtake: 'blue',
  'Racing Green': 'green',
  'Lunar Weave': 'purple',
  Convoy: 'green',
  'Rezan the Red': 'red',
  'Cobalt Skulls': 'blue',
  Overprint: 'blue',
  Polygon: 'red',
  Spearmint: 'teal',
  'Cool Mint': 'teal',
  'Big Game': 'orange',
  Jade: 'green',
  Nocts: 'purple',
  Mogul: 'orange',
  Badlands: 'orange',
  Leather: 'orange',
  Charred: 'orange',
  'Needle Point': 'red',
  'Finish Line': 'blue',
  'Smoke Out': 'blue',
  Turtle: 'green',
  Eclipse: 'purple',
  'CAUTION!': 'gold',
  'Blood Pressure': 'red',
  'Field Agent': 'green',
  Buckshot: 'gold',

  // ---- Popular weapon finishes ----
  Bloodsport: 'red',
  Redline: 'red',
  Vulcan: 'blue',
  'Fire Serpent': 'green',
  'Wild Lotus': 'green',
  'Gold Arabesque': 'gold',
  'Fuel Injector': 'orange',
  'Neon Revolution': 'green',
  'Neon Rider': 'pink',
  Asiimov: 'orange',
  'Hyper Beast': 'teal',
  'Dragon Lore': 'gold',
  Medusa: 'gold',
  Gungnir: 'blue',
  'The Prince': 'gold',
  'Lightning Strike': 'purple',
  'Hot Rod': 'red',
  Howl: 'red',
  Printstream: 'purple',
  'Kill Confirmed': 'red',
  'Fever Dream': 'pink',
  'Water Elemental': 'red',
  Blaze: 'orange',
  'Emerald Pinstripe': 'green',
  'Neo-Noir': 'red',
  'Desolate Space': 'purple',
  'Golden Coil': 'gold',
  "Chantico's Fire": 'red',
  Cyrex: 'red',
  'Mecha Industries': 'blue',
  'Player Two': 'pink',
  Nightwish: 'purple',
  Empress: 'red',
  'Phantom Disruptor': 'purple',
  'Head Shot': 'blue',
  Inheritance: 'gold',
  'Food Chain': 'green',
  Wildfire: 'orange',
  Hydroponic: 'green',
  'Aquamarine Revenge': 'teal',
  'Frontside Misty': 'blue',
  'Point Disarray': 'blue',
  'Bullet Rain': 'red',
  'Neon Queen': 'pink',
  'Containment Breach': 'green',
  Dragonfire: 'red',
  Cortex: 'pink',
}

/** Rough color words in finish names, for finishes missing from the table. */
const KEYWORD_ACCENTS: [RegExp, Accent][] = [
  [/\b(crimson|blood|ruby|red|scarlet|cherry|rose|fire|inferno|flame)\b/i, 'red'],
  [/\b(orange|copper|bronze|rust|amber|sunset|tiger)\b/i, 'orange'],
  [/\b(gold|golden|yellow|sun|desert|sand)\b/i, 'gold'],
  [/\b(emerald|jade|green|lime|forest|toxic|acid|serpent|lotus)\b/i, 'green'],
  [/\b(teal|cyan|aqua|aquamarine|mint|turquoise)\b/i, 'teal'],
  [/\b(sapphire|blue|cobalt|azure|navy|ice|frost|ocean|water|steel)\b/i, 'blue'],
  [/\b(purple|violet|ultraviolet|amethyst|lavender|doppler)\b/i, 'purple'],
  [/\b(pink|magenta|fuchsia|bubblegum|fade)\b/i, 'pink'],
]

/** Doppler / Gamma Doppler phases have their own very distinct colors. */
const PHASE_ACCENTS: Record<string, Accent> = {
  Ruby: 'red',
  Sapphire: 'blue',
  'Black Pearl': 'purple',
  Emerald: 'green',
  'Phase 1': 'purple',
  'Phase 2': 'pink',
  'Phase 3': 'teal',
  'Phase 4': 'blue',
}

/** Returns the dominant accent of an item's finish, or null if unknown / colorless. */
export function accentForFinish(finish: string | null, phase: string | null): Accent | null {
  if (phase && PHASE_ACCENTS[phase]) return PHASE_ACCENTS[phase]
  if (!finish) return null
  const exact = FINISH_ACCENTS[finish]
  if (exact) return exact
  for (const [re, accent] of KEYWORD_ACCENTS) if (re.test(finish)) return accent
  return null
}
