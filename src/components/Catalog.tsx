import { useMemo, useState } from 'react'
import { CATEGORIES, PRODUCTS } from '../data/products'
import { plural } from '../lib/format'
import { ProductCard } from './ProductCard'

type Sort = 'default' | 'cheap' | 'pricey'

export function Catalog({ category }: { category?: string }) {
  const [sort, setSort] = useState<Sort>('default')

  const items = useMemo(() => {
    const list = category ? PRODUCTS.filter((p) => p.category === category) : [...PRODUCTS]
    if (sort === 'cheap') list.sort((a, b) => a.price - b.price)
    if (sort === 'pricey') list.sort((a, b) => b.price - a.price)
    return list
  }, [category, sort])

  return (
    <section className="shell section">
      <div className="section-head">
        <div>
          <p className="eyebrow">Каталог</p>
          <h1 className="section-title">{category ?? 'Вся мебель'}</h1>
          <p className="section-lead">
            Каждый предмет — настоящая 3D-модель, собранная кодом на three.js. Поверните её, подберите цвет
            обивки и отделку: сцена пересчитывает материал сразу.
          </p>
        </div>
      </div>

      <div className="filters">
        <div className="chips" role="group" aria-label="Фильтр по категории">
          <a className={`chip ${!category ? 'is-active' : ''}`} href="#/catalog">
            Всё
          </a>
          {CATEGORIES.map((c) => (
            <a
              key={c}
              className={`chip ${category === c ? 'is-active' : ''}`}
              href={`#/catalog?cat=${encodeURIComponent(c)}`}
            >
              {c}
            </a>
          ))}
        </div>

        <label className="sort">
          <span>Сортировка</span>
          <select value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
            <option value="default">по коллекции</option>
            <option value="cheap">сначала дешевле</option>
            <option value="pricey">сначала дороже</option>
          </select>
        </label>
      </div>

      <p className="result-count">
        {items.length} {plural(items.length, ['предмет', 'предмета', 'предметов'])}
      </p>

      {items.length === 0 ? (
        <p className="empty">В этой категории пока пусто. Загляните в другие разделы каталога.</p>
      ) : (
        <div className="grid">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </section>
  )
}
