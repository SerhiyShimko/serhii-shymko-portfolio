import type { CSSProperties } from 'react'
import { useTranslation } from 'react-i18next'

import { SUPPORTED_LANGUAGES, type Language } from '../../../i18n'

import './LanguageSwitcher.scss'

export const LanguageSwitcher = () => {
  const { i18n, t } = useTranslation()

  const activeIndex = Math.max(
    0,
    SUPPORTED_LANGUAGES.indexOf(i18n.resolvedLanguage as Language),
  )

  return (
    <div
      className="language-switcher"
      role="group"
      aria-label={t('common.language')}
      style={
        {
          '--count': SUPPORTED_LANGUAGES.length,
          '--index': activeIndex,
        } as CSSProperties
      }
    >
      <span className="language-switcher__block" aria-hidden="true" />

      {SUPPORTED_LANGUAGES.map((lng) => (
        <button
          key={lng}
          type="button"
          className="language-switcher__option"
          lang={lng}
          aria-label={t(`common.languages.${lng}`)}
          aria-pressed={i18n.resolvedLanguage === lng}
          onClick={() => i18n.changeLanguage(lng)}
        >
          {lng.toUpperCase()}
        </button>
      ))}
    </div>
  )
}