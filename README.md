# Социальное кино · mov.social

Арт-выставка лучших визуальных контент-креаторов: режиссёров, операторов,
моушн-дизайнеров, монтажёров, граф-дизайнеров и UX/UI. Кураторский рейтинг и
страницы артистов.

> Весь текст — `lorem ipsum`, авторы не указываются. Оригинальная реализация
> премиум-эстетики (тёмная тема, крупная типографика, 3D, плавный скролл).

## Стек (июнь 2026)

- **Next.js 16** (App Router, статический экспорт) + **React 19** + **TypeScript**
- **Tailwind CSS v4** (токены через `@theme`)
- **React Three Fiber + drei + three** — 3D-блоб на главной
- **Motion** (`motion/react`) — анимации появления
- **Lenis** — инерционный скролл
- Данные артистов: JSON-файл в `/data`, читается во время сборки

## Запуск

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # статический экспорт в ./out
```

## Структура

- `/` — главная: hero c 3D, маркиза, рейтинг артистов (фильтр по направлениям),
  направления, манифест, форма «Связаться» (открывает почтовый клиент).
- `/creators`, `/projects`, `/contact` — разделы витрины.
- `/artists/[slug]` — страница артиста (генерируется для каждого артиста).

## Деплой (GitHub Pages)

Сайт собирается как статический экспорт (`output: "export"`) и публикуется на
**GitHub Pages** из ветки `gh-pages`. Базовый путь project-сайта задаётся
переменными окружения при сборке.

Пересобрать и опубликовать:

```bash
# 1. собрать статику с базовым путём /<repo>
GITHUB_PAGES=true PAGES_BASE_PATH=/mov npm run build

# 2. опубликовать содержимое ./out в ветку gh-pages
git --work-tree=out checkout --orphan gh-pages 2>/dev/null || git --work-tree=out symbolic-ref HEAD refs/heads/gh-pages
git --work-tree=out add -A
git --work-tree=out commit -m "Deploy"
git push -f origin gh-pages
git checkout -f main
```

## Данные

- `data/artists.json` — артисты (читается при сборке для генерации страниц).
