import { useEffect } from 'react'
import { useMe } from '../auth/useMe'
import { useMyInventory } from '../inventory/hooks'
import { DEFAULT_ACCENT } from './finishColors'
import { applyAccent, pickInventoryAccent } from './inventoryAccent'

/** Keeps the app's accent color in sync with the logged-in user's inventory. */
export function useInventoryAccent() {
  const { data: user, isPending: userPending } = useMe()
  const { data: items } = useMyInventory({ enabled: !!user })

  useEffect(() => {
    if (userPending) return
    if (!user) applyAccent(DEFAULT_ACCENT)
    else if (items) applyAccent(pickInventoryAccent(items))
  }, [user, userPending, items])
}
