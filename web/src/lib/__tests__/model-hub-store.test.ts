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
import { renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { useStoreOffer } from '@/lib/model-hub-store'

const statusState = vi.hoisted(() => ({
  status: null as Record<string, unknown> | null,
}))

vi.mock('@/hooks/use-status', () => ({
  useStatus: () => ({ status: statusState.status }),
}))

describe('useStoreOffer', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    statusState.status = null
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('uses the live top-up rate from status to compute the saving', () => {
    vi.setSystemTime(new Date('2026-12-04T00:00:00+08:00'))
    statusState.status = { price: 7.3 }

    const { result } = renderHook(() => useStoreOffer())

    expect(result.current.rate).toBe(7.3)
    expect(result.current.savePercent).toBe(86)
  })

  it('falls back to 7.3 when status has no usable rate', () => {
    vi.setSystemTime(new Date('2026-12-04T00:00:00+08:00'))
    statusState.status = { price: 0 }

    const { result } = renderHook(() => useStoreOffer())

    expect(result.current.rate).toBe(7.3)
  })

  it('reports the promotion and days left before it ends', () => {
    vi.setSystemTime(new Date('2026-12-29T12:00:00+08:00'))

    const { result } = renderHook(() => useStoreOffer())

    expect(result.current.promoActive).toBe(true)
    expect(result.current.promoDaysLeft).toBe(3)
  })

  it('turns the promotion off after 2026-12-31 23:59 Beijing time', () => {
    vi.setSystemTime(new Date('2027-01-01T00:00:00+08:00'))

    const { result } = renderHook(() => useStoreOffer())

    expect(result.current.promoActive).toBe(false)
    expect(result.current.promoDaysLeft).toBe(0)
  })
})
