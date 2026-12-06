import { useEffect, useState, type FormEvent } from 'react'
import { useCart } from '../cart/CartContext'
import { FINISHES, findProduct } from '../data/products'
import { money, plural } from '../lib/format'
import { ArrowIcon, CloseIcon, KindGlyph } from './icons'

const DELIVERY = 1500

export function CartDrawer({
  open,
  onClose,
  notify,
}: {
  open: boolean
  onClose: () => void
  notify: (text: string) => void
}) {
  const { lines, count, total, setQty, remove, clear } = useCart()
  const [checkout, setCheckout] = useState(false)

  // Esc закрывает панель, фон не прокручивается
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  useEffect(() => {
    if (!open) setCheckout(false)
  }, [open])

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = String(data.get('name') ?? '').trim()
    clear()
    setCheckout(false)
    onClose()
    notify(`${name || 'Готово'}, это учебное демо — заказ никуда не отправлен.`)
  }

  return (
    <div className={`drawer-root ${open ? 'is-open' : ''}`} aria-hidden={!open} inert={!open}>
      <div className="drawer-overlay" onClick={onClose} />
      <aside className="drawer" role="dialog" aria-modal="true" aria-label="Корзина">
        <div className="drawer-head">
          <div>
            <h2>Корзина</h2>
            <p className="muted">
              {count > 0
                ? `${count} ${plural(count, ['предмет', 'предмета', 'предметов'])}`
                : 'пока пусто'}
            </p>
          </div>
          <button type="button" className="icon-button" onClick={onClose} aria-label="Закрыть корзину">
            <CloseIcon />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="drawer-empty">
            <p>Здесь появятся выбранные предметы.</p>
            <a className="button" href="#/catalog" onClick={onClose}>
              В каталог <ArrowIcon />
            </a>
          </div>
        ) : (
          <>
            <ul className="cart-list">
              {lines.map((line) => {
                const product = findProduct(line.id)
                if (!product) return null
                return (
                  <li key={line.key}>
                    <span className="cart-thumb" style={{ background: line.colorHex }}>
                      <KindGlyph kind={product.kind} />
                    </span>
                    <div className="cart-main">
                      <a href={`#/product/${product.id}`} onClick={onClose}>
                        {product.name}
                      </a>
                      <p className="muted">
                        {line.colorName} · {FINISHES[line.finish].name}
                      </p>
                      <div className="cart-row">
                        <div className="stepper stepper-sm" role="group" aria-label="Количество">
                          <button type="button" onClick={() => setQty(line.key, line.qty - 1)} aria-label="Меньше">
                            −
                          </button>
                          <output>{line.qty}</output>
                          <button type="button" onClick={() => setQty(line.key, line.qty + 1)} aria-label="Больше">
                            +
                          </button>
                        </div>
                        <span className="cart-price">{money(product.price * line.qty)}</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="cart-remove"
                      onClick={() => remove(line.key)}
                      aria-label={`Убрать «${product.name}»`}
                    >
                      <CloseIcon />
                    </button>
                  </li>
                )
              })}
            </ul>

            <div className="drawer-foot">
              <div className="sum">
                <span>Предметы</span>
                <b>{money(total)}</b>
              </div>
              <div className="sum">
                <span>Доставка по городу</span>
                <b>{money(DELIVERY)}</b>
              </div>
              <div className="sum sum-total">
                <span>Итого</span>
                <b>{money(total + DELIVERY)}</b>
              </div>

              {!checkout ? (
                <button type="button" className="button button-wide" onClick={() => setCheckout(true)}>
                  Оформить заказ <ArrowIcon />
                </button>
              ) : (
                <form className="order-form" onSubmit={submit} noValidate={false}>
                  <label>
                    <span>Имя</span>
                    <input name="name" type="text" required minLength={2} placeholder="Асель" autoComplete="name" />
                  </label>
                  <label>
                    <span>Телефон</span>
                    <input
                      name="phone"
                      type="tel"
                      required
                      pattern="[\d\s()+\-]{10,20}"
                      placeholder="+7 900 000-00-00"
                      autoComplete="tel"
                    />
                  </label>
                  <label>
                    <span>Город</span>
                    <input name="city" type="text" required placeholder="Санкт-Петербург" />
                  </label>
                  <label className="check">
                    <input name="agree" type="checkbox" required />
                    <span>Согласен на обработку данных — это учебный проект, данные никуда не уходят.</span>
                  </label>
                  <button type="submit" className="button button-wide">
                    Подтвердить · {money(total + DELIVERY)}
                  </button>
                  <button type="button" className="text-link" onClick={() => setCheckout(false)}>
                    Вернуться к списку
                  </button>
                </form>
              )}
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
