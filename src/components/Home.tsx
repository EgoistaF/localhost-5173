import { useState } from 'react'
import { FINISHES, PRODUCTS, findProduct } from '../data/products'
import { money } from '../lib/format'
import { ProductViewer } from '../three/Viewer3D'
import type { Finish } from '../types'
import { ArrowIcon, PauseIcon, PlayIcon } from './icons'
import { ProductCard } from './ProductCard'

const HERO_ID = 'sofa-neva'

function Hero() {
  const hero = findProduct(HERO_ID) ?? PRODUCTS[0]
  const [color, setColor] = useState(hero.colors[0])
  const [finish, setFinish] = useState<Finish>(hero.finishes[0])
  const [rotate, setRotate] = useState(true)

  return (
    <section className="hero">
      <div className="shell hero-inner">
        <div className="hero-copy">
          <p className="eyebrow">Мебельная студия · с 2014 года</p>
          <h1 className="hero-title">
            Мебель, которую
            <br />
            можно повернуть
            <br />
            <em>до покупки</em>
          </h1>
          <p className="hero-lead">
            Восемь предметов каталога существуют как настоящие 3D-модели. Крутите, рассматривайте стыки,
            меняйте обивку и отделку — и только потом решайте.
          </p>
          <div className="hero-cta">
            <a className="button" href="#/catalog">
              Смотреть каталог <ArrowIcon />
            </a>
            <a className="button button-ghost" href="#/about">
              Как мы делаем
            </a>
          </div>
          <dl className="hero-stats">
            <div>
              <dt>8</dt>
              <dd>предметов в 3D</dd>
            </div>
            <div>
              <dt>0</dt>
              <dd>внешних файлов моделей</dd>
            </div>
            <div>
              <dt>60 fps</dt>
              <dd>в браузере без плагинов</dd>
            </div>
          </dl>
        </div>

        <div className="hero-stage">
          <div className="stage">
            <ProductViewer
              subject={{ kind: hero.kind, color: color.hex, wood: hero.wood, finish }}
              label={`${hero.name}, ${color.name}, ${FINISHES[finish].name}`}
              autoRotate={rotate}
            />
            <button
              type="button"
              className="stage-toggle"
              onClick={() => setRotate((v) => !v)}
              aria-label={rotate ? 'Остановить вращение' : 'Включить вращение'}
            >
              {rotate ? <PauseIcon /> : <PlayIcon />}
            </button>
            <p className="stage-caption">
              <span>{hero.name}</span> · {money(hero.price)}
            </p>
          </div>

          <div className="hero-config">
            <div className="hero-config-row" role="group" aria-label="Цвет обивки">
              {hero.colors.map((c) => (
                <button
                  key={c.hex}
                  type="button"
                  className={`dot dot-lg ${c.hex === color.hex ? 'is-active' : ''}`}
                  style={{ background: c.hex }}
                  title={c.name}
                  aria-label={c.name}
                  aria-pressed={c.hex === color.hex}
                  onClick={() => setColor(c)}
                />
              ))}
            </div>
            <div className="hero-config-row" role="group" aria-label="Отделка">
              {hero.finishes.map((f) => (
                <button
                  key={f}
                  type="button"
                  className={`pill ${f === finish ? 'is-active' : ''}`}
                  aria-pressed={f === finish}
                  onClick={() => setFinish(f)}
                >
                  {FINISHES[f].name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const FEATURES = [
  {
    n: '01',
    title: 'Геометрия вместо фотографий',
    text: 'Ни одной подмены: то, что вы вращаете, построено из тех же размеров, по которым мебель собирают в цеху.',
  },
  {
    n: '02',
    title: 'Материал виден сразу',
    text: 'Лён, велюр и кожа отличаются шероховатостью и блеском. Сцена пересчитывает их мгновенно — без загрузки картинок.',
  },
  {
    n: '03',
    title: 'Работает у всех',
    text: 'WebGL, никаких плагинов и приложений. Телефон, планшет или ноутбук — витрина одна и та же.',
  },
]

export function Home() {
  const featured = PRODUCTS.filter((p) => ['armchair-hvoya', 'table-dubrava', 'lamp-veha'].includes(p.id))

  return (
    <>
      <Hero />

      <section className="shell section">
        <div className="section-head section-head-row">
          <div>
            <p className="eyebrow">Избранное</p>
            <h2 className="section-title">Три предмета, с которых начинают</h2>
          </div>
          <a className="text-link" href="#/catalog">
            Весь каталог <ArrowIcon />
          </a>
        </div>
        <div className="grid">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="band">
        <div className="shell">
          <p className="eyebrow">Почему витрина в 3D</p>
          <div className="features">
            {FEATURES.map((f) => (
              <article key={f.n}>
                <span className="feature-n">{f.n}</span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="shell section">
        <div className="cta">
          <div>
            <h2 className="section-title">Приходите с рулеткой</h2>
            <p className="section-lead">
              В шоуруме на Малой Пушкарской стоят все восемь предметов. Можно сесть, открыть ящики и сравнить
              отделки живьём — 3D-витрина лишь экономит вам дорогу.
            </p>
          </div>
          <a className="button" href="#/contacts">
            Записаться на визит <ArrowIcon />
          </a>
        </div>
      </section>
    </>
  )
}
