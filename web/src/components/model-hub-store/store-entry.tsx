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
import { ArrowRight, Check, ExternalLink, Store } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from '@/components/ui/hover-card'
import {
  STORE_CREDIT_URL,
  STORE_URL,
  useStoreOffer,
} from '@/lib/model-hub-store'
import { cn } from '@/lib/utils'

interface StoreEntryProps {
  /** Icon + short label, for narrow headers. */
  compact?: boolean
  className?: string
}

/**
 * Header link to Model Hub Store. Hovering (or keyboard focus) opens a panel
 * with the offer before the visitor leaves the site; a click goes to the store.
 */
export function StoreEntry(props: StoreEntryProps) {
  const { t } = useTranslation()
  const offer = useStoreOffer()

  return (
    <HoverCard>
      <HoverCardTrigger
        href={STORE_URL}
        target='_blank'
        rel='noopener'
        delay={120}
        closeDelay={180}
        aria-label={t('Model Hub Store: API credit at ¥1 per $1 (new window)')}
        className={cn(
          'bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-ring inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg ps-2.5 pe-1 text-xs font-semibold whitespace-nowrap shadow-sm transition-colors outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
          props.className
        )}
      >
        <Store className='size-3.5 shrink-0' aria-hidden='true' />
        <span>{props.compact ? t('Shop') : t('Model Hub Store')}</span>
        <span className='bg-background/95 text-foreground rounded-md px-1.5 py-0.5 font-mono text-[10.5px] leading-none font-bold'>
          ¥1=$1
        </span>
      </HoverCardTrigger>

      <HoverCardContent
        align='end'
        sideOffset={10}
        className='w-[min(22rem,calc(100vw-2rem))] overflow-hidden p-0'
      >
        <div className='bg-primary/12 border-b px-4 pt-3.5 pb-3'>
          <div className='flex items-center justify-between gap-2'>
            <span className='bg-primary text-primary-foreground rounded-md px-2 py-0.5 text-[11px] font-bold'>
              {t('Official store')}
            </span>
            {offer.promoActive && (
              <span className='text-muted-foreground font-mono text-[11px]'>
                {t('Offer ends in {{n}} days', { n: offer.promoDaysLeft })}
              </span>
            )}
          </div>
          <p className='mt-3 flex items-baseline gap-2 leading-none'>
            <span className='font-mono text-3xl font-extrabold tracking-tight'>
              ¥1 = $1
            </span>
            <span className='text-sm font-semibold'>{t('API credit')}</span>
          </p>
          <p className='text-muted-foreground mt-2 text-xs leading-relaxed'>
            {t(
              'Topping up here costs ¥{{rate}} per $1. Buy a credit code in the store and pay ¥1 per $1, about {{percent}}% less.',
              { rate: offer.rate, percent: offer.savePercent }
            )}
          </p>
        </div>

        <ul className='space-y-2 px-4 py-3 text-[13px] leading-snug'>
          <li className='flex gap-2'>
            <Check
              className='text-primary mt-0.5 size-4 shrink-0'
              aria-hidden='true'
            />
            <span>
              {t(
                'Credit codes from ¥5, delivered right after payment, never expire'
              )}
            </span>
          </li>
          <li className='flex gap-2'>
            <Check
              className='text-primary mt-0.5 size-4 shrink-0'
              aria-hidden='true'
            />
            <span>
              {t(
                'Ready-made accounts and memberships for Claude, ChatGPT, Gemini and Grok'
              )}
            </span>
          </li>
          {offer.promoActive && (
            <li className='flex gap-2'>
              <Check
                className='text-primary mt-0.5 size-4 shrink-0'
                aria-hidden='true'
              />
              <span>
                {t(
                  'Limited time: every store order (except credit codes) comes with $10 of free credit'
                )}
              </span>
            </li>
          )}
        </ul>

        <div className='flex flex-col gap-2 border-t px-4 py-3'>
          <a
            href={STORE_CREDIT_URL}
            target='_blank'
            rel='noopener'
            className='bg-primary text-primary-foreground hover:bg-primary/90 inline-flex h-9 items-center justify-center gap-2 rounded-lg text-sm font-semibold transition-colors'
          >
            {t('Buy API credit')}
            <ArrowRight className='size-4' aria-hidden='true' />
          </a>
          <a
            href={STORE_URL}
            target='_blank'
            rel='noopener'
            className='hover:bg-muted inline-flex h-9 items-center justify-center gap-2 rounded-lg border text-sm font-medium transition-colors'
          >
            {t('Browse the store')}
            <ExternalLink className='size-3.5' aria-hidden='true' />
          </a>
        </div>
      </HoverCardContent>
    </HoverCard>
  )
}
