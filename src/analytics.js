import { analyticsId } from './config'

// Loads GA4 only when a Measurement ID has been configured.
if (analyticsId && typeof window !== 'undefined') {
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() { window.dataLayer.push(arguments) }
  window.gtag('js', new Date())
  window.gtag('config', analyticsId, { send_page_view: false })

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${analyticsId}`
  document.head.appendChild(script)
}

export function trackEvent(eventName, params = {}) {
  if (!analyticsId || typeof window.gtag !== 'function') return
  window.gtag('event', eventName, params)
}

export function trackContactClick(channel, product = 'general') {
  trackEvent('contact_click', { channel, product })
}
