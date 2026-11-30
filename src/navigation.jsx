import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { site } from './data/site'

const DEFAULT_ID = 'lobby'

const normalizePath = (pathname) => pathname.replace(/\/+$/, '') || '/'

const LEGACY_PATHS = {
  '/achievements': '/experience',
  '/education': '/experience',
}

const canonicalPath = (pathname) => LEGACY_PATHS[normalizePath(pathname)] ?? normalizePath(pathname)

const findNavItem = (target) =>
  site.nav.find((item) => item.id === target || item.path === target)

const resolveRouteId = () => {
  if (typeof window === 'undefined') return DEFAULT_ID
  const path = canonicalPath(window.location.pathname)
  return site.nav.find((item) => item.path === path)?.id ?? DEFAULT_ID
}

const NavigationContext = createContext(null)

export function NavigationProvider({ children }) {
  const [route, setRoute] = useState(resolveRouteId)

  useEffect(() => {
    const currentPath = normalizePath(window.location.pathname)
    const nextPath = canonicalPath(currentPath)
    if (nextPath !== currentPath) {
      window.history.replaceState({ page: 'experience' }, '', nextPath)
    } else if (!site.nav.some((item) => item.path === currentPath)) {
      window.history.replaceState({ page: DEFAULT_ID }, '', '/')
    }
  }, [])

  useEffect(() => {
    const onPopState = () => {
      setRoute(resolveRouteId())
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    const item = site.nav.find((entry) => entry.id === route)
    document.title =
      route === DEFAULT_ID
        ? 'AMIT // BATTLEGROUND — Full Stack Web Developer'
        : `${item.label} // AMIT — BATTLEGROUND`
  }, [route])

  const navigate = useCallback((target) => {
    const item = findNavItem(target)
    const id = item?.id ?? DEFAULT_ID
    const path = item?.path ?? '/'

    if (typeof window !== 'undefined') {
      const currentPath = normalizePath(window.location.pathname)
      if (currentPath !== path) {
        window.history.pushState({ page: id }, '', path)
      }
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    }
    setRoute(id)
  }, [])

  const value = useMemo(() => ({ route, navigate }), [navigate, route])

  return <NavigationContext.Provider value={value}>{children}</NavigationContext.Provider>
}

export function useNavigation() {
  const context = useContext(NavigationContext)
  if (!context) throw new Error('useNavigation must be used inside NavigationProvider')
  return context
}

export function shouldHandleRouteClick(event) {
  return !(
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  )
}