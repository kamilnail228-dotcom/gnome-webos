# GNOME WebOS 2.0 — структура

## Точка входа
`index.html` — подключает CSS и JS в строгом порядке.

## CSS (`css/`)
| Файл | Назначение |
|------|-----------|
| `base.css` | переменные темы, тосты, сброс |
| `desktop.css` | фон, топбар, док, обзор |
| `windows.css` | окна, кнопки, ручки ресайза |
| `popovers.css` | быстрые настройки, календарь |
| `apps.css` | стили всех приложений |
| `responsive.css` | мобильные медиа-запросы |

## JS (`js/`) — база
| Файл | Роль |
|------|------|
| `utils.js` | DOM-хелперы, toast |
| `state.js` | состояние + localStorage |
| `theme.js` | темы/акценты/обои |
| `windows.js` | менеджер окон |
| `dock.js` | док-панель |
| `overview.js` | режим Activities |
| `clock.js` | часы + календарь |
| `quick-settings.js` | панель быстрых настроек |

## JS (`js/`) — приложения
Каждый файл экспортирует `initXXX(body, winEl)`:
- `terminal.js`, `files.js`, `editor.js`, `calc.js`,
  `settings.js`, `about.js`, `store.js`, `notes.js`,
  `todo.js`, `paint.js`, `photos.js`, `music.js`,
  `games.js` (2048+Snake+Mines), `timer.js`,
  `code.js`, `chat.js`, `sysmon.js`

## JS (`js/`) — прочее
- `catalog.js` — APP_CATALOG + install/uninstall
- `main.js` — загрузка системы

## Поток данных