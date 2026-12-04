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
import { ArrowRight, Store } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { STORE_CREDIT_URL, useStoreOffer } from '@/lib/model-hub-store'

/**
 * Model Hub: point buyers to the store first. A credit code costs ¥1 per $1
 * there, against the exchange rate charged by a direct top-up on this page.
 */
export function StoreCreditBanner() {
  const { t } = useTranslation()
  const offer = useStoreOffer()

  return (
    <Alert className='border-primary/40 bg-primary/5 mb-4'>
      <Store className='text-primary' aria-hidden='true' />
      <AlertTitle className='flex flex-wrap items-center gap-2'>
        {t('Recommended: buy credit in Model Hub Store')}
        <span className='bg-primary text-primary-foreground rounded-md px-1.5 py-0.5 font-mono text-xs font-bold'>
          ¥1 = $1
        </span>
      </AlertTitle>
      <AlertDescription>
        <p>
          {t(
            'Topping up here costs ¥{{rate}} per $1. Buy a credit code in the store and pay ¥1 per $1, about {{percent}}% less.',
            { rate: offer.rate, percent: offer.savePercent }
          )}{' '}
          {t(
            'After paying, paste the code into the redemption box below and click Redeem.'
          )}
        </p>
        {offer.promoActive && (
          <p className='text-foreground mt-1 font-medium'>
            {t(
              'Limited time: every store order (except credit codes) comes with $10 of free credit'
            )}
          </p>
        )}
        <Button
          size='sm'
          className='mt-3'
          render={<a href={STORE_CREDIT_URL} target='_blank' rel='noopener' />}
        >
          {t('Buy API credit')}
          <ArrowRight className='size-4' aria-hidden='true' />
        </Button>
      </AlertDescription>
    </Alert>
  )
}
