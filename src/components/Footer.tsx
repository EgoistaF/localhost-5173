import { CATEGORIES } from '../data/products'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <div className="footer-brand">
          <span className="brand-mark" aria-hidden="true">
            ЛД
          </span>
          <p>
            ЛЁН <i>и</i> ДУБ — мебельная студия, Санкт-Петербург
          </p>
          <p className="muted">
            Учебный проект по веб-технологиям. Цены и адреса вымышлены, заказы не обрабатываются.
          </p>
        </div>

        <nav aria-label="Категории">
          <h4>Каталог</h4>
          <ul>
            {CATEGORIES.map((c) => (
              <li key={c}>
                <a href={`#/catalog?cat=${encodeURIComponent(c)}`}>{c}</a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Разделы">
          <h4>Студия</h4>
          <ul>
            <li>
              <a href="#/about">О студии</a>
            </li>
            <li>
              <a href="#/contacts">Контакты</a>
            </li>
            <li>
              <a href="#/catalog">Вся мебель</a>
            </li>
          </ul>
        </nav>

        <div>
          <h4>Сделано на</h4>
          <ul className="footer-tech">
            <li>React 19 · TypeScript</li>
            <li>three.js · React Three Fiber</li>
            <li>Vite</li>
          </ul>
        </div>
      </div>
      <div className="shell footer-bottom">
        <span>© {new Date().getFullYear()} ЛЁН И ДУБ</span>
        <span>3D-модели собраны кодом, без внешних файлов</span>
      </div>
    </footer>
  )
}
