import { findProduct } from '../data/products'
import { ProductViewer } from '../three/Viewer3D'
import { ArrowIcon } from './icons'

const STEPS = [
  {
    n: '01',
    title: 'Замер и эскиз',
    text: 'Приезжаем с рулеткой или работаем по вашему плану. На выходе — эскиз с реальными габаритами.',
  },
  {
    n: '02',
    title: 'Модель в браузере',
    text: 'Собираем предмет в 3D по тем же размерам и отправляем ссылку. Правки обсуждаем на модели, а не на словах.',
  },
  {
    n: '03',
    title: 'Цех',
    text: 'Массив сушим до 8% влажности, корпус собираем на шипах. Обивку шьём в своём ателье.',
  },
  {
    n: '04',
    title: 'Доставка и сборка',
    text: 'Привозим собранным, если проходит в лифт. Если нет — собираем на месте, упаковку забираем с собой.',
  },
]

export function About() {
  const shelf = findProduct('shelf-gran')

  return (
    <>
      <section className="shell section">
        <div className="about-grid">
          <div>
            <p className="eyebrow">О студии</p>
            <h1 className="section-title">Делаем мебель, которую не нужно угадывать</h1>
            <p className="section-lead">
              «ЛЁН И ДУБ» — небольшая мастерская в Санкт-Петербурге. Нас восемь человек: четверо в цехе, двое в
              ателье, конструктор и человек, который разговаривает с заказчиками.
            </p>
            <p className="prose">
              Главная проблема мебели в интернете — фотография. На ней не видно, насколько глубоко сиденье,
              какой угол у спинки и как ведёт себя ткань на свету. Поэтому каждый предмет каталога у нас живёт
              как 3D-модель: её можно повернуть, приблизить кромку и переключить отделку. Модели собраны
              вручную из геометрических примитивов — это не отсканированные фотографии, а те же размеры, по
              которым предмет потом собирают в цехе.
            </p>
            <dl className="about-stats">
              <div>
                <dt>11 лет</dt>
                <dd>в работе с массивом</dd>
              </div>
              <div>
                <dt>640+</dt>
                <dd>предметов собрано</dd>
              </div>
              <div>
                <dt>5 лет</dt>
                <dd>гарантия на каркас</dd>
              </div>
            </dl>
            <a className="button" href="#/catalog">
              Посмотреть каталог <ArrowIcon />
            </a>
          </div>

          <div className="about-stage">
            {shelf && (
              <div className="stage">
                <ProductViewer
                  subject={{ kind: shelf.kind, color: shelf.colors[0].hex, wood: shelf.wood, finish: 'matte' }}
                  label={shelf.name}
                  autoRotate
                />
                <p className="stage-caption">
                  <span>{shelf.name}</span> · можно повернуть
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="shell">
          <p className="eyebrow">Как проходит заказ</p>
          <div className="steps">
            {STEPS.map((s) => (
              <article key={s.n}>
                <span className="feature-n">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="shell section">
        <div className="tech">
          <div>
            <p className="eyebrow">Под капотом сайта</p>
            <h2 className="section-title">Чем сделана витрина</h2>
            <p className="section-lead">
              Это учебный проект по веб-технологиям: одностраничное приложение без готовых шаблонов и без
              сторонних 3D-файлов.
            </p>
          </div>
          <ul className="tech-list">
            <li>
              <b>React 19 + TypeScript</b>
              <span>компоненты, контекст корзины, строгая типизация данных каталога</span>
            </li>
            <li>
              <b>three.js + React Three Fiber</b>
              <span>сцена, камера, свет и материалы описаны как обычные компоненты</span>
            </li>
            <li>
              <b>Модели из примитивов</b>
              <span>боксы, цилиндры и скруглённые боксы — ни одного файла .glb в проекте</span>
            </li>
            <li>
              <b>Vite</b>
              <span>сборка и горячая перезагрузка, готовая публикация на GitHub Pages</span>
            </li>
            <li>
              <b>Маршрутизация на хэше</b>
              <span>свой адрес у каждой страницы, работают «назад» и «вперёд» в браузере</span>
            </li>
            <li>
              <b>localStorage</b>
              <span>корзина не теряется при перезагрузке страницы</span>
            </li>
          </ul>
        </div>
      </section>
    </>
  )
}
