import LocalizedText from './LocalizedText.jsx'
import { Children } from 'react'
import { useLanguage } from './languageContext.js'

function Button({
  variant = 'primary',
  type = 'button',
  loading = false,
  disabled = false,
  className = '',
  children,
  ...props
}) {
  const { t } = useLanguage()
  const classes = ['ui-button', `ui-button--${variant}`, loading ? 'ui-button--loading' : '', className]
    .filter(Boolean)
    .join(' ')

  return (
    <button
      aria-busy={loading ? 'true' : undefined}
      className={classes}
      disabled={disabled || loading}
      type={type}
      {...props}
    >
      {loading ? <span role="status"><LocalizedText>{"Loading…"}</LocalizedText></span> : Children.map(children, child => typeof child === 'string' ? t(child) : child)}
    </button>
  )
}

export default Button
