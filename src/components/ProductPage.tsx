import { useMemo, useState } from 'react'
import { useCart } from '../cart/CartContext'
import { FINISHES, PRODUCTS } from '../data/products'
import { money } from '../lib/format'
import { ProductViewer } from '../three/Viewer3D'
import type { Finish, Product } from '../types'
import { ArrowIcon, CheckIcon, PauseIcon, PlayIcon, RotateIcon } from './icons'
import { ProductCard } from './ProductCard'

export function ProductPage({ product, notify }: { product: Product; notify: (text: string) => void }) {
  const { add } = useCart()
  const [color, setColor] = useState(product.colors[0])
  const [finish, setFinish] = useState<Finish>(product.finishes[0])
  const [qty, setQty] = useState(1)
  const [rotate, setRotate] = useState(true)
  const [resetSignal, setResetSignal] = useState(0)
  const [added, setAdded] = useState(false)

  const related = useMemo(
    () => PRODUCTS.filter((p) => p.id !== product.id && p.collection === product.collection).slice(0, 3),
    [product],
  )

  function handleAdd() {
    add(product, color.name, color.hex, finish, qty)
    setAdded(true)
    notify(`«${product.name}» (${color.name}, ${FINISHES[finish].name}) — в корзине`)
    window.setTimeout(() => setAdded(false), 1600)
  }

  return (
    <>
      <section className="shell product">
        <nav className="crumbs" aria-label="Хлебные крошки">
          <a href="#/">Главная</a>
          <span aria-hidden="true">/</span>
          <a href="#/catalog">Каталог</a>
          <span aria-hidden="true">/</span>
          <a href={`#/catalog?cat=${encodeURIComponent(product.category)}`}>{product.category}</a>
          <span aria-hidden="true">/</span>
          <b>{product.name}</b>
        </nav>

        <div className="product-grid">
          <div className="product-stage">
            <div className="stage stage-tall">
              <ProductViewer
                subject={{ kind: product.kind, color: color.hex, wood: product.wood, finish }}
                label={`${product.name}, ${color.name}, ${FINISHES[finish].name}`}
                autoRotate={rotate}
                resetSignal={resetSignal}
              />
              <p className="stage-hint">Потяните, чтобы повернуть · колесо — приблизить</p>
            </div>
            <div className="stage-tools">
              <button type="button" className="tool" onClick={() => setRotate((v) => !v)} aria-pressed={rotate}>
                {rotate ? <PauseIcon /> : <PlayIcon />}
                {rotate ? 'Остановить' : 'Вращать'}
              </button>
              <button type="button" className="tool" onClick={() => setResetSignal((n) => n + 1)}>
                <RotateIcon />
                Сбросить ракурс
              </button>
              <span className="tool-note">{product.size}</span>
            </div>
          </div>

          <div className="product-info">
            <p className="eyebrow">{product.collection}</p>
            <h1 className="product-title">{product.name}</h1>
            <p className="product-price">{money(product.price)}</p>
            <p className="product-desc">{product.desc}</p>

            <div className="option">
              <div className="option-head">
                <span className="option-label">Цвет</span>
                <span className="option-value">{color.name}</span>
              </div>
              <div className="swatches" role="group" aria-label="Цвет">
                {product.colors.map((c) => (
                  <button
                    key={c.hex}
                    type="button"
                    className={`swatch ${c.hex === color.hex ? 'is-active' : ''}`}
                    style={{ background: c.hex }}
                    title={c.name}
                    aria-label={c.name}
                    aria-pressed={c.hex === color.hex}
                    onClick={() => setColor(c)}
                  />
                ))}
              </div>
            </div>

            <div className="option">
              <div className="option-head">
                <span className="option-label">Отделка</span>
                <span className="option-value">{FINISHES[finish].note}</span>
              </div>
              <div className="segmented" role="group" aria-label="Отделка">
                {product.finishes.map((f) => (
                  <button
                    key={f}
                    type="button"
                    className={f === finish ? 'is-active' : undefined}
                    aria-pressed={f === finish}
                    onClick={() => setFinish(f)}
                  >
                    {FINISHES[f].name}
                  </button>
                ))}
              </div>
            </div>

            <div className="buy">
              <div className="stepper" role="group" aria-label="Количество">
                <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Меньше">
                  −
                </button>
                <output>{qty}</output>
                <button type="button" onClick={() => setQty((q) => Math.min(99, q + 1))} aria-label="Больше">
                  +
                </button>
              </div>
              <button type="button" className={`button button-wide ${added ? 'is-done' : ''}`} onClick={handleAdd}>
                {added ? (
                  <>
                    <CheckIcon /> Добавлено
                  </>
                ) : (
                  <>Добавить в корзину · {money(product.price * qty)}</>
                )}
              </button>
            </div>

            <dl className="specs">
              {product.specs.map((s) => (
                <div key={s.label}>
                  <dt>{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>

            <p className="product-note">
              Доставка по Санкт-Петербургу — 1 500 ₽, по России — расчёт после оформления. Подъём и сборка
              входят в стоимость доставки.
            </p>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="shell section">
          <div className="section-head section-head-row">
            <div>
              <p className="eyebrow">{product.collection}</p>
              <h2 className="section-title">Из той же коллекции</h2>
            </div>
            <a className="text-link" href="#/catalog">
              Весь каталог <ArrowIcon />
            </a>
          </div>
          <div className="grid">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </>
  )
}
