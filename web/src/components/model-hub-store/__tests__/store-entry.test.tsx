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
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { StoreEntry } from '@/components/model-hub-store/store-entry'
import { STORE_CREDIT_URL, STORE_URL } from '@/lib/model-hub-store'

vi.mock('@/hooks/use-status', () => ({
  useStatus: () => ({ status: { price: 7.3 } }),
}))

const ENTRY_NAME = /Model Hub Store: API credit at ¥1 per \$1/

describe('StoreEntry', () => {
  it('links to the store in a new tab with an accessible name', () => {
    render(<StoreEntry />)

    const link = screen.getByRole('link', { name: ENTRY_NAME })
    expect(link).toHaveAttribute('href', STORE_URL)
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveTextContent('Model Hub Store')
  })

  it('shows the short label when compact', () => {
    render(<StoreEntry compact />)

    expect(screen.getByRole('link', { name: ENTRY_NAME })).toHaveTextContent(
      'Shop'
    )
  })

  it('opens the offer panel on keyboard focus with a link to buy credit', async () => {
    const user = userEvent.setup()
    render(<StoreEntry />)

    await user.tab()

    const buy = await screen.findByRole('link', { name: /Buy API credit/ })
    expect(buy).toHaveAttribute('href', STORE_CREDIT_URL)
    expect(
      screen.getByText(/Topping up here costs ¥7.3 per \$1/)
    ).toBeInTheDocument()
  })
})
