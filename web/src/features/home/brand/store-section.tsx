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
import { Gift } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { AnimateInView } from '@/components/animate-in-view'
import { Button } from '@/components/ui/button'
import { toIntlLocale } from '@/i18n/languages'
import { formatNumber } from '@/lib/format'
import {
  STORE_CREDIT_PACKS,
  STORE_CREDIT_URL,
  STORE_PRODUCTS_URL,
  STORE_URL,
  useStoreOffer,
} from '@/lib/model-hub-store'

import { STORE_CATEGORIES } from './constants'

/**
 * Sends visitors to Model Hub Store: API credit codes at ¥1 per $1 (instead
 * of topping up on this site at the exchange rate), plus the store catalog.
 */
export function StoreSection() {
  const { t, i18n } = useTranslation()
  const locale = toIntlLocale(i18n.resolvedLanguage || i18n.language)
  const offer = useStoreOffer()

  return (
    <section className='mh-sec' id='store'>
      <div className='mh-wrap'>
        <div className='mh-sec-head'>
          <AnimateInView>
            <span className='mh-kicker'>Model Hub Store</span>
            <h2 className='mh-h2'>
              {t('Buy API credit in the store: ¥1 = $1')}
            </h2>
            <p className='mh-lede'>
              {t(
                'Topping up here costs ¥{{rate}} per $1. Buy a credit code in the store and pay ¥1 per $1, about {{percent}}% less.',
                { rate: offer.rate, percent: offer.savePercent }
              )}
            </p>
          </AnimateInView>
          <Button
            className='mh-btn'
            render={
              <a href={STORE_CREDIT_URL} target='_blank' rel='noopener' />
            }
          >
            {t('Buy API credit')}
            <span className='mh-ar'>→</span>
          </Button>
        </div>

        {offer.promoActive && (
          <AnimateInView>
            <a
              className='mh-store-promo'
              href={STORE_URL}
              target='_blank'
              rel='noopener'
            >
              <Gift className='size-4 shrink-0' aria-hidden='true' />
              <span>
                {t(
                  'Limited time: every store order (except credit codes) comes with $10 of free credit'
                )}
              </span>
              <b>{t('{{n}} days left', { n: offer.promoDaysLeft })} →</b>
            </a>
          </AnimateInView>
        )}

        <div className='mh-packs'>
          {STORE_CREDIT_PACKS.map((yuan, i) => (
            <AnimateInView key={yuan} delay={i * 60}>
              <a
                className='mh-pack'
                href={STORE_CREDIT_URL}
                target='_blank'
                rel='noopener'
                aria-label={t('Pay ¥{{yuan}}, get ${{yuan}} of credit', {
                  yuan,
                })}
              >
                <span className='mh-pack-pay'>
                  {t('Pay')} <b>¥{yuan}</b>
                </span>
                <span className='mh-pack-get'>${yuan}</span>
                <span className='mh-pack-was'>
                  {t('Top up here: ¥{{amount}}', {
                    amount: formatNumber(yuan * offer.rate, locale),
                  })}
                </span>
              </a>
            </AnimateInView>
          ))}
        </div>

        <div className='mh-cells mh-store-steps'>
          <div className='mh-cell'>
            <span className='mh-n'>01 / {t('Place order')}</span>
            <h3>{t('Order a credit code in the store')}</h3>
            <p>
              {t(
                'Pay with Alipay or WeChat Pay. The code is delivered right after payment.'
              )}
            </p>
          </div>
          <div className='mh-cell'>
            <span className='mh-n'>02 / {t('Redeem code')}</span>
            <h3>{t('Redeem it in your wallet')}</h3>
            <p>
              {t(
                'Open Wallet in the console, paste the code and click Redeem. The credit arrives instantly.'
              )}
            </p>
          </div>
          <div className='mh-cell'>
            <span className='mh-n'>03 / {t('Use it')}</span>
            <h3>{t('Credit never expires')}</h3>
            <p>
              {t(
                'Use it on every model, billed per token like any other credit.'
              )}
            </p>
          </div>
        </div>

        <AnimateInView className='mh-store-more'>
          <h3>{t('Everything else is in the store too')}</h3>
          <p>
            {t(
              'Ready-made accounts, official top-ups and memberships for popular AI tools.'
            )}
          </p>
        </AnimateInView>
        <div className='mh-clients mh-store-cats'>
          {STORE_CATEGORIES.map((c, i) => (
            <AnimateInView key={c.name} delay={i * 60}>
              <a
                className='mh-client'
                href={STORE_PRODUCTS_URL}
                target='_blank'
                rel='noopener'
              >
                <span className='mh-store-cat'>
                  {t(c.name)}
                  <small>{t(c.items)}</small>
                </span>
                <span>→</span>
              </a>
            </AnimateInView>
          ))}
        </div>
      </div>
    </section>
  )
}
