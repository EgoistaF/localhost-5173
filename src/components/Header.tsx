import { useEffect, useState } from 'react'
import { useCart } from '../cart/CartContext'
import type { Route } from '../lib/useHashRoute'
import { CartIcon } from './icons'

const LINKS: { href: string; label: string; match: Route['name'] }[] = [
  { href: '#/catalog', label: 'Каталог', match: 'catalog' },
  { href: '#/about', label: 'О студии', match: 'about' },
  { href: '#/contacts', label: 'Контакты', match: 'contacts' },
]

export function Header({ route, onOpenCart }: { route: Route; onOpenCart: () => void }) {
  const { count } = useCart()
  const [open, setOpen] = useState(false)

  // закрываем мобильное меню при переходе
  useEffect(() => setOpen(false), [route])

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <a className="brand" href="#/" aria-label="ЛЁН И ДУБ — на главную">
          <span className="brand-mark" aria-hidden="true">
            ЛД
          </span>
          <span className="brand-text">
            <span className="brand-word">
              ЛЁН <i>и</i> ДУБ
            </span>
            <small>мебельная студия</small>
          </span>
        </a>

        <nav className={`nav ${open ? 'is-open' : ''}`} aria-label="Основная навигация">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={route.name === l.match ? 'is-active' : undefined}
              aria-current={route.name === l.match ? 'page' : undefined}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button type="button" className="cart-button" onClick={onOpenCart}>
            <CartIcon />
            <span>Корзина</span>
            {count > 0 && <b className="badge">{count}</b>}
          </button>
          <button
            type="button"
            className={`burger ${open ? 'is-open' : ''}`}
            aria-expanded={open}
            aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}
