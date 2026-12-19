# WinterGlow — сайт

Лендинг macOS-приложения WinterGlow: https://winterglow.app/ (RU) и https://winterglow.app/en/ (EN), инструкции по установке — `/install/` и `/en/install/`.

Стек: [Astro](https://astro.build/) + TypeScript + CSS, статический HTML. JavaScript на странице — только переключатель темы, появление блоков при прокрутке, запуск видео по нажатию и счётчик скачиваний.

## Локальный запуск

Нужен Node.js 22.23 или новее (в CI используется Node 24).

```sh
npm install
npm run dev        # http://localhost:4321 с автообновлением
npm run check      # проверка типов
npm run build      # сборка в dist/
npm run preview    # просмотр собранного dist/
```

## Структура

| Путь | Что там |
| --- | --- |
| `src/data/site.ts` | Версия, требования к macOS, размер DMG, ссылки на GitHub Releases. Флаг `release.available` |
| `src/i18n/strings.ts` | Все тексты интерфейса на русском и английском, включая alt-тексты и метаданные |
| `src/data/install.ts` | Текст инструкций по первому запуску (из `media-src/FIRST_LAUNCH_*.md`) |
| `src/components/` | Главная (`Home.astro`), инструкция (`InstallPage.astro`), кнопка скачивания со счётчиком, переключатели |
| `src/layouts/Base.astro` | `<head>` (SEO, Open Graph, hreflang, ранняя установка темы), шапка, подвал |
| `src/scripts/` | Тема, анимация появления, видео, счётчик скачиваний |
| `src/pages/sitemap.xml.ts` | Sitemap со ссылками hreflang |
| `public/appcast.xml` | Лента обновлений Sparkle — публикуется без изменений по адресу https://winterglow.app/appcast.xml |
| `public/media/` | Оптимизированные кадры (AVIF + WebP) и ролик |
| `media-src/` | Исходные материалы: скриншоты, иконка, документы First Launch |
| `scripts/prepare-media.mjs` | Генерация всех кадров, иконок, OG-картинок и ролика из `media-src/` |

## Замена кадров и видео

1. Положите новые исходники в `media-src/`:
   - `video_1999.mov` — запись экрана (в git не хранится из-за размера; без неё используется `media-src/frame-desktop.jpg`);
   - `app-icon.jpg` — иконка на белом фоне (скрипт вырезает скруглённый квадрат);
   - `settings-garlands-ru.png`, `settings-general-ru.png` — скриншоты окна настроек.
2. Установите ffmpeg (`brew install ffmpeg`) и запустите `npm run media`.
3. Скрипт пересоздаст `public/media/*` (широкий кадр для десктопа, вертикальную обрезку для телефона, крупные планы гирлянд у строки меню и Dock, кадры снега и настроек, ролик 7 с в WebM и MP4), фавиконки и `public/og-*.jpg`.
   Момент кадра (`FRAME_TIME`) и области обрезки задаются в начале и середине `scripts/prepare-media.mjs`.
4. Проверьте результат: `npm run build && npm run preview`.

## Выпуск новой версии

1. Соберите DMG и `appcast.xml` в Sparkle.
2. Создайте стабильный релиз в GitHub Releases с тегом из ссылки `enclosure url` в appcast.xml (например, `v1.1`) и приложите файл с именем ровно `WinterGlow.dmg`.
   Кнопка скачивания ведёт на `https://github.com/Savchukv/winterglow-site/releases/latest/download/WinterGlow.dmg` и автоматически начнёт отдавать новый файл.
3. Замените `public/appcast.xml` новым файлом без правок.
4. Обновите `release` в `src/data/site.ts` (версия, build, тег, минимальная macOS, размер, дата).
5. Закоммитьте и отправьте в `main`.

Пока стабильного релиза нет, поставьте `release.available = false` — вместо кнопки появится статус «Скоро для macOS» / “Coming soon for macOS”.

## Счётчик скачиваний

`src/scripts/counter.ts` после загрузки страницы запрашивает публичный API `https://api.github.com/repos/Savchukv/winterglow-site/releases` (без токена, с пагинацией) и суммирует `download_count` файлов `.dmg` только стабильных релизов: черновики, prerelease и релизы с тегами не вида `v1.2.3` или со словами test/beta/rc в названии исключаются. Значение кешируется в `localStorage` на 15 минут (лимит анонимного API — 60 запросов в час с одного IP). Если API недоступен, показывается последнее полученное значение, а если его нет — счётчик скрыт. Обновления через Sparkle скачивают тот же DMG, поэтому тоже учитываются.

## Публикация

Сайт публикуется GitHub Actions (`.github/workflows/deploy.yml`) при каждом пуше в `main`: `npm ci` → `npm run check` → `npm run build` → проверка, что `dist/appcast.xml` совпадает с `public/appcast.xml` → деплой на GitHub Pages.

В настройках репозитория: **Settings → Pages → Source: GitHub Actions**, custom domain `winterglow.app`, Enforce HTTPS включён.

После пуша проверьте:

```sh
curl -I https://winterglow.app/
curl -s https://winterglow.app/appcast.xml | head -5
curl -sIL https://github.com/Savchukv/winterglow-site/releases/latest/download/WinterGlow.dmg | grep -E "^HTTP|content-length"
```
