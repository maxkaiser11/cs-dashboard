import type { InventoryItem } from '../inventory/types'
import { parseItemName } from '../inventory/itemDisplay'
import { DEFAULT_ACCENT, accentForFinish, type Accent } from './finishColors'

/** ★ knives and gloves are what people "see" as their loadout, so they count extra. */
const STAR_WEIGHT = 1.5

/**
 * The inventory's main color: each colored item votes for its accent, weighted by
 * market value. Slaughter knife + Slingshot gloves → "red".
 */
export function pickInventoryAccent(items: InventoryItem[]): Accent {
  const votes = new Map<Accent, number>()

  for (const item of items) {
    if (!item.priceCents) continue
    const { finish, isStar } = parseItemName(item)
    const accent = accentForFinish(finish, item.phase)
    if (!accent) continue
    const weight = item.priceCents * (isStar ? STAR_WEIGHT : 1)
    votes.set(accent, (votes.get(accent) ?? 0) + weight)
  }

  let best: Accent = DEFAULT_ACCENT
  let bestWeight = 0
  for (const [accent, weight] of votes) {
    if (weight > bestWeight) {
      best = accent
      bestWeight = weight
    }
  }
  return best
}

// Must match the key read by the inline script in index.html.
const STORAGE_KEY = 'cs-dashboard:accent'

export function applyAccent(accent: Accent) {
  document.documentElement.dataset.accent = accent
  try {
    localStorage.setItem(STORAGE_KEY, accent)
  } catch {
    // Storage blocked — the theme just won't be remembered before the next load.
  }
}

