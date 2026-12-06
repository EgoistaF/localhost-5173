import { useEffect, useState } from 'react'

export type Route =
  | { name: 'home' }
  | { name: 'catalog'; category?: string }
  | { name: 'product'; id: string }
  | { name: 'about' }
  | { name: 'contacts' }

function parse(hash: string): Route {
  const raw = hash.replace(/^#\/?/, '')
  const [path, query] = raw.split('?')
  const parts = path.split('/').filter(Boolean)

  if (parts.length === 0) return { name: 'home' }
  if (parts[0] === 'catalog') {
    const params = new URLSearchParams(query ?? '')
    const category = params.get('cat') ?? undefined
    return { name: 'catalog', category }
  }
  if (parts[0] === 'product' && parts[1]) return { name: 'product', id: decodeURIComponent(parts[1]) }
  if (parts[0] === 'about') return { name: 'about' }
  if (parts[0] === 'contacts') return { name: 'contacts' }
  return { name: 'home' }
}

/**
 * Маршрутизация на хэше адресной строки — без сторонних библиотек.
 * Благодаря ней у каждой страницы свой адрес (#/product/sofa-neva),
 * работают кнопки «назад/вперёд» браузера и ссылку можно скопировать.
 */
export function useHashRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parse(window.location.hash))

  useEffect(() => {
    const onChange = () => setRoute(parse(window.location.hash))
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return route
}

export function go(to: string): void {
  window.location.hash = to
}
