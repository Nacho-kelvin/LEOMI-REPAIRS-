import { useEffect } from 'react'

const BRAND = 'Leomi Appliances'
const ORIGIN = 'https://www.leomiappliancerepair.co.ke'
const DEFAULT_DESC =
  'Professional appliance repair in Nairobi and Kiambu: fridges, washing machines, air conditioners, microwaves, ovens and cooktops. Call or WhatsApp 0796 844 777.'

function setMeta(attr, key, value) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', value)
}

function setCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]')
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', 'canonical')
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

function setAlternate(href) {
  let el = document.head.querySelector('link[rel="alternate"][hreflang="en-KE"]')
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', 'alternate')
    el.setAttribute('hreflang', 'en-KE')
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

/**
 * Sets the document title, description, canonical URL, Open Graph and Twitter tags for the current page.
 * `jsonLd` (object or array) adds page-specific structured data and removes it again on navigation.
 */
export default function Seo({ title, description = DEFAULT_DESC, path = '/', image = '/og-image.jpg', noindex = false, jsonLd }) {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${BRAND}` : `${BRAND} | Appliance Repair in Nairobi & Kiambu`
    const url = ORIGIN + (path === '/' ? '/' : path)
    const img = image.startsWith('http') ? image : ORIGIN + image

    document.title = fullTitle
    setMeta('name', 'description', description)
    setMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow')
    setMeta('property', 'og:title', fullTitle)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:type', 'website')
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:image', img)
    setMeta('property', 'og:site_name', 'Leomi Appliances Solutions')
    setMeta('property', 'og:locale', 'en_KE')
    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', fullTitle)
    setMeta('name', 'twitter:description', description)
    setMeta('name', 'twitter:image', img)
    setCanonical(url)
    setAlternate(url)

    let script
    if (jsonLd) {
      script = document.createElement('script')
      script.type = 'application/ld+json'
      script.setAttribute('data-seo', 'page')
      script.textContent = JSON.stringify(jsonLd)
      document.head.appendChild(script)
    }
    return () => script?.remove()
    // jsonLd is built from static data; the page path identifies it
  }, [title, description, path, image, noindex]) // eslint-disable-line react-hooks/exhaustive-deps

  return null
}
