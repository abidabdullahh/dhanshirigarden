import { useEffect, useState } from 'react'
import { RouterContext } from './routerContext'

const KNOWN_ROUTES = [
  '/',
  '/en',
  '/en/contact',
  '/en/services',
  '/en/projects',
  '/en/gallery',
  '/en/about',
  '/en/blog',
  '/en/plant-doctor',
  '/en/privacy',
  '/store',
  '/services',
  '/projects',
  '/gallery',
  '/about',
  '/contact',
  '/privacy',
  '/admin',
  '/blog',
  '/toolkit',
  '/plant-doctor',
  '/doctor',
  '/studio',
  '/plant-wiki',
  '/wiki',
]

function normalizeRoutePath(rawPath = '/') {
  const path = rawPath.length > 1 ? rawPath.replace(/\/+$/, '') : rawPath
  if (path === '/en') return '/en'
  const sorted = [...KNOWN_ROUTES].filter((r) => r !== '/').sort((a, b) => b.length - a.length)
  for (const r of sorted) {
    if (path === r || path.startsWith(r + '/')) {
      return r
    }
  }
  return '/'
}

function getRouteFromLocation() {
  if (typeof window === 'undefined') return '/'

  // 1. Single Page App (SPA) redirect support for GitHub Pages 404 (e.g. /?/store)
  const search = window.location.search || ''
  if (search.startsWith('?/')) {
    const cleanSearch = search.slice(1).replace(/~and~/g, '&')
    const [pathPart, queryPart] = cleanSearch.split('&')
    const matched = normalizeRoutePath(pathPart)
    if (matched !== '/' || pathPart === '/' || pathPart === '/en' || pathPart === '/en/') {
      try {
        const newUrl = pathPart + (queryPart ? `?${queryPart}` : '') + (window.location.hash || '')
        window.history.replaceState(null, '', newUrl)
      } catch {}
      return matched
    }
  }

  // 2. Backwards-compatibility: If URL contains hash like `/#/store` or `#/projects`, normalize it to clean path
  const hash = window.location.hash || ''
  if (hash.startsWith('#/')) {
    const cleanHash = hash.replace(/^#\/?/, '/')
    const [matchedPath] = cleanHash.split('#')
    const matched = normalizeRoutePath(matchedPath)
    if (matched !== '/') {
      try {
        window.history.replaceState(null, '', matchedPath)
      } catch {}
      return matched
    }
  }

  // 3. Canonical HTML5 pathname check
  return normalizeRoutePath(window.location.pathname || '/')
}

export function RouterProvider({ children }) {
  const [route, setRoute] = useState(getRouteFromLocation)

  useEffect(() => {
    const handleLocationChange = () => {
      const nextRoute = getRouteFromLocation()
      setRoute(nextRoute)

      // Support sub-anchor scrolling (e.g. /services#irrigation)
      const hash = window.location.hash
      const subAnchorMatch = hash.match(/#([a-zA-Z0-9_-]+)$/)
      if (subAnchorMatch && subAnchorMatch[1]) {
        const el = document.getElementById(subAnchorMatch[1])
        if (el) {
          setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 50)
          return
        }
      }
      window.scrollTo({ top: 0, behavior: 'instant' })
    }

    window.addEventListener('popstate', handleLocationChange)
    return () => {
      window.removeEventListener('popstate', handleLocationChange)
    }
  }, [])

  const navigate = (nextPath, options = {}) => {
    if (typeof window === 'undefined') return
    const normalized = nextPath.startsWith('/') ? nextPath : `/${nextPath}`
    const [pathPart, anchorPart] = normalized.split('#')

    const targetRoute = normalizeRoutePath(pathPart)

    const targetUrl = anchorPart ? `${pathPart}#${anchorPart}` : pathPart
    if (options.replace) {
      window.history.replaceState(null, '', targetUrl)
    } else {
      window.history.pushState(null, '', targetUrl)
    }

    setRoute(targetRoute)

    if (anchorPart) {
      setTimeout(() => {
        const el = document.getElementById(anchorPart)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      }, 50)
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }

  return (
    <RouterContext.Provider value={{ route, navigate }}>
      {children}
    </RouterContext.Provider>
  )
}
