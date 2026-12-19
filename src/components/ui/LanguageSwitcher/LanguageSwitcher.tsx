import { useTranslation } from 'react-i18next'

import { SUPPORTED_LANGUAGES } from '../../../i18n'

export const LanguageSwitcher = () => {
  const { i18n, t } = useTranslation()

  return (
    <div role="group" aria-label={t('common.language')}>
      {SUPPORTED_LANGUAGES.map((lng) => (
        <button
          key={lng}
          type="button"
          aria-pressed={i18n.resolvedLanguage === lng}
          onClick={() => i18n.changeLanguage(lng)}
        >
          {lng.toUpperCase()}
        </button>
      ))}
    </div>
  )
}