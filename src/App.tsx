import { useCallback, useEffect, useRef, useState } from 'react'
import { CartProvider } from './cart/CartContext'
import { About } from './components/About'
import { CartDrawer } from './components/CartDrawer'
import { Catalog } from './components/Catalog'
import { Contacts } from './components/Contacts'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Home } from './components/Home'
import { ProductPage } from './components/ProductPage'
import { findProduct } from './data/products'
import { useHashRoute } from './lib/useHashRoute'
import { ArrowIcon } from './components/icons'

function Toast({ text }: { text: string | null }) {
  return (
    <div className={`toast ${text ? 'is-visible' : ''}`} role="status" aria-live="polite">
      {text}
    </div>
  )
}

function NotFound() {
  return (
    <section className="shell section">
      <p className="eyebrow">Страница 404</p>
      <h1 className="section-title">Такой страницы нет</h1>
      <p className="section-lead">Возможно, ссылка устарела. Каталог на месте — зайдите туда.</p>
      <a className="button" href="#/catalog">
        В каталог <ArrowIcon />
      </a>
    </section>
  )
}

export default function App() {
  const route = useHashRoute()
  const [cartOpen, setCartOpen] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  // при переходе между страницами возвращаемся наверх
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [route])

  const toastTimer = useRef<number | undefined>(undefined)
  const notify = useCallback((text: string) => {
    window.clearTimeout(toastTimer.current)
    setToast(text)
    toastTimer.current = window.setTimeout(() => setToast(null), 3000)
  }, [])

  const product = route.name === 'product' ? findProduct(route.id) : undefined

  return (
    <CartProvider>
      <a className="skip-link" href="#main">
        К основному содержанию
      </a>
      <Header route={route} onOpenCart={() => setCartOpen(true)} />

      <main id="main">
        {route.name === 'home' && <Home />}
        {route.name === 'catalog' && <Catalog category={route.category} />}
        {route.name === 'product' &&
          (product ? <ProductPage product={product} notify={notify} /> : <NotFound />)}
        {route.name === 'about' && <About />}
        {route.name === 'contacts' && <Contacts notify={notify} />}
      </main>

      <Footer />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} notify={notify} />
      <Toast text={toast} />
    </CartProvider>
  )
}
