export const PROSAFE_EMAIL = 'info.prosafebiologicals@gmail.com'
export const FORMSUBMIT_AJAX_URL = `https://formsubmit.co/ajax/${PROSAFE_EMAIL}`

/**
 * Builds a standard mailto: URL with optional subject and body.
 */
export function buildMailtoUrl({ to = PROSAFE_EMAIL, subject = '', body = '' } = {}) {
  const params = []
  if (subject) params.push(`subject=${encodeURIComponent(subject)}`)
  if (body) params.push(`body=${encodeURIComponent(body)}`)
  return `mailto:${to}${params.length ? `?${params.join('&')}` : ''}`
}

/**
 * Builds a Gmail Web Compose URL (fallback for desktop/laptop browsers with no default mail app).
 */
export function buildGmailComposeUrl({ to = PROSAFE_EMAIL, subject = '', body = '' } = {}) {
  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to
  })
  if (subject) params.set('su', subject)
  if (body) params.set('body', body)
  return `https://mail.google.com/mail/?${params.toString()}`
}

/**
 * Opens the user's email client reliably on BOTH mobile phones and laptops/desktops:
 * - On mobile devices: triggers native mailto: directly (opens Mail / Gmail app).
 * - On desktop/laptop: triggers mailto: first; if the browser keeps focus (no default mail app
 *   configured), automatically falls back to Gmail Web Compose in a new tab.
 */
export function openEmailClient(options = {}) {
  const mailtoUrl = buildMailtoUrl(options)
  const gmailUrl = buildGmailComposeUrl(options)

  const isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || '')
  if (isMobile) {
    window.location.href = mailtoUrl
    return
  }

  let handledByOsApp = false
  const onBlur = () => {
    handledByOsApp = true
    window.removeEventListener('blur', onBlur)
  }
  window.addEventListener('blur', onBlur)

  // Attempt native desktop mail app via hidden anchor
  const link = document.createElement('a')
  link.href = mailtoUrl
  link.style.display = 'none'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)

  // If no OS mail app claimed focus within 600ms, open Gmail web compose
  setTimeout(() => {
    window.removeEventListener('blur', onBlur)
    if (!handledByOsApp && document.hasFocus()) {
      window.open(gmailUrl, '_blank', 'noopener,noreferrer')
    }
  }, 600)
}
