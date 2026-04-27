# Grand Palace — Casino Affiliate SEO Site

Премиальный SEO-лендинг для привлечения игроков в онлайн-казино.
Стек: Vite + React + TypeScript + Tailwind, без backend — деплоится на любой статический хостинг.

## 🚀 Деплой на GitHub Pages

### Шаг 1. Создайте репозиторий на GitHub
Загрузите код в новый репозиторий, например `my-casino-site`.

### Шаг 2. Включите GitHub Pages
В репозитории: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

### Шаг 3. Готово
Workflow `.github/workflows/deploy.yml` запустится автоматически при пуше в `main`.
Сайт будет доступен по адресу:
```
https://<username>.github.io/<repo-name>/
```

`BASE_PATH` подставится автоматически из имени репозитория.

### Если используете user-site (`username.github.io`) или кастомный домен
В файле `.github/workflows/deploy.yml` замените:
```yaml
BASE_PATH: /${{ github.event.repository.name }}/
```
на:
```yaml
BASE_PATH: /
```

Для кастомного домена дополнительно создайте файл `public/CNAME` с одной строкой —
вашим доменом (например `mycasino.com`).

## 🔧 Локальный запуск

```bash
npm install
npm run dev      # http-сервер на :8080
npm run build    # сборка в dist/
npm run preview  # просмотр прод-сборки
```

## 🧭 Роутинг
Используется `HashRouter` (`/#/path`) — это самый надёжный режим для GitHub Pages
без серверной конфигурации. Если переходите на `BrowserRouter`, файл `404.html`
с копией `index.html` уже создаётся в workflow для SPA-фолбэка.

## 🔍 SEO
- Семантический HTML, единственный H1
- Мета-теги (title, description, OG, Twitter Card) — `index.html`
- JSON-LD: `WebSite` и `FAQPage` schema
- `robots.txt`, `sitemap.xml` в `/public`
- Перед деплоем замените `https://example.com/` в `index.html`, `robots.txt`,
  `sitemap.xml` на свой домен.

## ⚖️ Ответственная игра
Сайт включает обязательный disclaimer 18+ и ссылки на BeGambleAware, GamCare.
Перед использованием проверьте требования законодательства вашей юрисдикции.
