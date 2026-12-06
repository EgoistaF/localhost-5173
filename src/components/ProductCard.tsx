import { useState } from 'react'
import { money } from '../lib/format'
import { ThumbViewer } from '../three/Viewer3D'
import type { Product } from '../types'
import { ArrowIcon } from './icons'

export function ProductCard({ product }: { product: Product }) {
  const [color, setColor] = useState(product.colors[0])

  return (
    <article className="card">
      <div className="card-stage">
        {product.badge && <span className="card-badge">{product.badge}</span>}
        <ThumbViewer
          subject={{ kind: product.kind, color: color.hex, wood: product.wood, finish: product.finishes[0] }}
          label={`${product.name}, цвет «${color.name}»`}
        />
        <span className="card-hint">наведите, чтобы повернуть</span>
      </div>

      <div className="card-body">
        <p className="card-meta">{product.category}</p>
        <h3>
          <a href={`#/product/${product.id}`}>{product.name}</a>
        </h3>
        <p className="card-short">{product.short}</p>

        <div className="card-colors" role="group" aria-label={`Цвет для «${product.name}»`}>
          {product.colors.map((c) => (
            <button
              key={c.hex}
              type="button"
              className={`dot ${c.hex === color.hex ? 'is-active' : ''}`}
              style={{ background: c.hex }}
              title={c.name}
              aria-label={c.name}
              aria-pressed={c.hex === color.hex}
              onClick={() => setColor(c)}
            />
          ))}
        </div>

        <div className="card-foot">
          <span className="price">{money(product.price)}</span>
          <a className="card-link" href={`#/product/${product.id}`}>
            Открыть в 3D <ArrowIcon />
          </a>
        </div>
      </div>
    </article>
  )
}
