import { useState, type FormEvent } from 'react'
import { ArrowIcon, CheckIcon } from './icons'

const TOPICS = ['Вопрос по каталогу', 'Мебель по размерам', 'Запись в шоурум', 'Доставка и сборка']

export function Contacts({ notify }: { notify: (text: string) => void }) {
  const [sent, setSent] = useState(false)

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') ?? '').trim()
    form.reset()
    setSent(true)
    notify(`Спасибо, ${name}! Это демо: форма ничего не отправляет.`)
    window.setTimeout(() => setSent(false), 4000)
  }

  return (
    <section className="shell section">
      <p className="eyebrow">Контакты</p>
      <h1 className="section-title">Напишите нам</h1>
      <p className="section-lead">
        Отвечаем в рабочие дни в течение дня. Если нужен нестандартный размер — приложите размеры прямо в
        сообщении.
      </p>

      <div className="contacts-grid">
        <form className="form" onSubmit={submit}>
          <div className="form-row">
            <label>
              <span>Имя *</span>
              <input name="name" type="text" required minLength={2} placeholder="Как к вам обращаться" />
            </label>
            <label>
              <span>Телефон или e-mail *</span>
              <input name="contact" type="text" required minLength={5} placeholder="+7 900 000-00-00" />
            </label>
          </div>

          <label>
            <span>Тема</span>
            <select name="topic" defaultValue={TOPICS[0]}>
              {TOPICS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </label>

          <label>
            <span>Сообщение *</span>
            <textarea
              name="message"
              rows={5}
              required
              minLength={10}
              placeholder="Расскажите, что ищете: предмет, размеры, цвет"
            />
          </label>

          <label className="check">
            <input name="agree" type="checkbox" required />
            <span>Согласен на обработку данных. Проект учебный — ничего никуда не уходит.</span>
          </label>

          <button type="submit" className={`button ${sent ? 'is-done' : ''}`}>
            {sent ? (
              <>
                <CheckIcon /> Отправлено
              </>
            ) : (
              <>
                Отправить <ArrowIcon />
              </>
            )}
          </button>
          <p className="form-note">
            Поля со звёздочкой обязательны — проверка выполняется средствами HTML5 и браузер подскажет, что
            не заполнено.
          </p>
        </form>

        <aside className="contacts-side">
          <div className="info-block">
            <h3>Шоурум</h3>
            <p>
              Санкт-Петербург, ул. Малая Пушкарская, 14
              <br />
              вход со двора, второй этаж
            </p>
            <p className="muted">пн–сб 11:00–20:00, вс по записи</p>
          </div>
          <div className="info-block">
            <h3>Связь</h3>
            <p>
              <a href="tel:+78120000000">+7 812 000-00-00</a>
              <br />
              <a href="mailto:hello@len-i-dub.ru">hello@len-i-dub.ru</a>
            </p>
          </div>
          <div className="info-block">
            <h3>Цех</h3>
            <p>Ленинградская обл., Всеволожск, Промышленная 7</p>
            <p className="muted">экскурсии по пятницам, по предварительной записи</p>
          </div>
        </aside>
      </div>
    </section>
  )
}
