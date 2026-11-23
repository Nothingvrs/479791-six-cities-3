# Six Cities — сервис поиска жилья

SPA для поиска жилья в аренду в шести городах Европы: карта с метками, фильтры и сортировка, страницы объявлений с отзывами и избранное.

**Демо:** <https://nothingvrs.github.io/479791-six-cities-3/>

| Главная | Объявление | Вход |
| --- | --- | --- |
| ![Главная](screenshots/main.png) | ![Объявление](screenshots/offer.png) | ![Вход](screenshots/login.png) |

## Стек

- TypeScript, React 16
- Redux, redux-thunk, reselect
- React Router 5 (HashRouter — работает на статическом хостинге без настройки сервера)
- Leaflet (карта), axios
- Webpack 4, ts-loader
- Тесты: Jest, Enzyme, react-test-renderer — **30 сьютов, 64 теста, 17 снапшотов**

## Что реализовано

- Шесть городов (Paris, Cologne, Brussels, Amsterdam, Hamburg, Dusseldorf), переключение города обновляет список и карту
- Список предложений с сортировкой (popular / price / rating), карточки с рейтингом и закладками
- Карта Leaflet: метки объявлений, подсветка при наведении на карточку
- Страница объявления: галерея, удобства, рейтинг, блок отзывов, похожие предложения
- Избранное (для авторизованных) и вход (демо-вход принимает любой email/пароль)
- Приватный маршрут `/favorite` с редиректом на страницу входа

## Данные

Учебный backend `htmlacademy-react-3.appspot.com` больше не работает (503). Запросы приложения обслуживает локальный мок-адаптер [`src/mock-server.tsx`](src/mock-server.tsx): 18 объявлений, комментарии, избранное и демо-авторизация. Слой `src/api.tsx` и редьюсеры не менялись — адаптер подключается как обычный axios adapter.

## Структура

```
src/
  api.tsx            axios-клист (мок-адаптер вместо API)
  mock-server.tsx    данные и обработка запросов
  reducer/           redux: data (объявления) + user (авторизация)
  components/        main, offer-card, offer-card-details, offers-map, sign-in...
  hocs/              withFilters, withForm, withHoverItem
  utils/utils.tsx    адаптеры данных, помощники
public/              index.html, css, img, fonts + bundle.js (сборка)
```

## Запуск

Нужен Node 16 (инструменты 2020 года: webpack 4, jest 25).

```bash
npm install
npm start      # dev-сервер на http://localhost:1337
npm test       # eslint + jest
npm run build  # production-сборка в public/
```

## Деплой

При пуше в `master` GitHub Actions собирает проект и публикует `public/` на GitHub Pages ([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)).

## Учебный проект

Курс «JavaScript, уровень 3 (React)», HTML Academy.
Автор: [Роман Верещагин](https://github.com/Nothingvrs).
