/*
Copyright (C) 2023-2026 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

For commercial licensing, please contact support@quantumnous.com
*/
import { useStatus } from '@/hooks/use-status'

/**
 * Model Hub Store (store.model-hub.org) is our own shop. It sells Model Hub
 * credit codes at ¥1 per $1 of credit, plus ready-made AI accounts and
 * membership top-ups. Claims here must match the live store catalog.
 */
export const STORE_URL = 'https://store.model-hub.org'
export const STORE_PRODUCTS_URL = `${STORE_URL}/products`
export const STORE_CREDIT_URL = `${STORE_URL}/products/model-hub-credit`

/** Credit code packs on sale: pay ¥n, get $n of credit. */
export const STORE_CREDIT_PACKS = [5, 10, 50, 100, 200]

/** Store promotion: every store order (except credit codes) gets $10 credit. */
const STORE_PROMO_END = Date.parse('2026-12-31T23:59:59+08:00')

const DAY_MS = 24 * 60 * 60 * 1000

/**
 * Live numbers behind the store pitch: the direct top-up rate (¥ per $1)
 * from /api/status, how much cheaper the store is, and the promo window.
 */
export function useStoreOffer() {
  const { status } = useStatus()
  const price = status?.price
  const rate = typeof price === 'number' && price > 1 ? price : 7.3
  const now = Date.now()
  const promoActive = now < STORE_PROMO_END

  return {
    rate,
    savePercent: Math.floor((1 - 1 / rate) * 100),
    promoActive,
    promoDaysLeft: promoActive
      ? Math.max(1, Math.ceil((STORE_PROMO_END - now) / DAY_MS))
      : 0,
  }
}
