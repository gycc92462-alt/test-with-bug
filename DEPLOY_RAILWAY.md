## 🚂 Деплой проекта на Railway (backend + frontend)

Проект состоит из двух частей:

- **Backend**: `tech-int3-server` (Express, порт 3001, уже есть `Dockerfile`)
- **Frontend**: `frontend` (Vite + React, уже есть `Dockerfile` с Nginx)

Ниже — пошаговая инструкция, что именно нажимать и что куда вписывать в Railway.

---

## 1. Подготовка репозитория

- Убедись, что все изменения закоммичены и запушены в удалённый репозиторий (GitHub/GitLab/Bitbucket).
- В корне репо должны быть папки:
  - `tech-int3-server`
  - `frontend`

---

## 2. Создаём проект в Railway

1. Зайди на `https://railway.app` и войди через GitHub.
2. Нажми **New Project** → **Deploy from Repo**.
3. Выбери репозиторий с этим проектом.
4. Railway создаст новый **Project**. Дальше внутри него нужно поднять **два сервиса**:
   - сервис backend
   - сервис frontend

---

## 3. Сервис backend (`tech-int3-server`)

1. Внутри проекта Railway нажми **New** → **Service** → **Repo** (или **Deploy from Repo**, если предлагает).
2. Выбери **тот же репозиторий**.
3. В настройках сервиса укажи:
   - **Root Directory / Monorepo root**: `tech-int3-server`
   - Тип билда: **Dockerfile** (Railway сам найдёт `tech-int3-server/Dockerfile`).
4. Нажми **Deploy**.

### Что важно по окружению

- В `Dockerfile` уже прописан:
  - `EXPOSE 3001`
  - `ENV PORT=3001`
  - `CMD ["npm", "start"]`
- Railway сам пробросит переменную `PORT`, но наш сервер тоже настроен на `3001`, так что всё ок.

После успешного деплоя:

1. Зайди в сервис backend.
2. Перейди на вкладку **Settings** → **Domains**.
3. Скопируй публичный URL вида:
   - `https://your-backend-name.up.railway.app`
4. Полный API URL для фронта будет:
   - `https://your-backend-name.up.railway.app/api/v1`

Запиши этот URL — он нужен будет при настройке фронтенда.

---

## 4. Сервис frontend (`frontend`)

1. Внутри того же Railway-проекта нажми **New** → **Service** → **Repo**.
2. Снова выбери **тот же репозиторий**.
3. В настройках этого сервиса:
   - **Root Directory / Monorepo root**: `frontend`
   - Тип билда: **Dockerfile** (Railway найдёт `frontend/Dockerfile`).

### Переменные окружения фронтенда

1. Зайди во вкладку **Variables** (или **Environment**).
2. Добавь переменную:

   - **Name**: `VITE_API_URL`
   - **Value**: `https://your-backend-name.up.railway.app/api/v1`

   Вместо `your-backend-name` подставь реальный домен backend-сервиса из предыдущего шага.

3. Сохрани переменные.

### Деплой фронтенда

1. Нажми **Deploy** (или перезапусти деплой, если он уже запускался).
2. Railway соберёт фронт через `frontend/Dockerfile`:
   - Stage 1: `npm run build` → создаётся `dist`
   - Stage 2: Nginx раздаёт статику на порту `80`

После успешного деплоя:

1. Зайди в сервис frontend.
2. Открой вкладку **Settings** → **Domains**.
3. Там будет публичный URL вида:
   - `https://your-frontend-name.up.railway.app`

Именно этот URL можно отдавать тестировщикам.

---

## 5. Что и где менять, если нужно

- Если backend будет использовать другой путь (например, `/api` вместо `/api/v1`), то в Railway:
  - Зайди в сервис frontend → **Variables**
  - Обнови `VITE_API_URL` на нужный URL.
  - Перезапусти деплой фронта.

- Если хочешь запускать backend в dev-режиме (с `nodemon`), можно вместо Dockerfile сделать сервис на Nixpacks и указать:
  - **Install Command**: `npm install`
  - **Start Command**: `npm start`
  - Но при использовании уже готового `Dockerfile` это не требуется.

---

## 6. Краткое резюме действий в Railway (что именно ты делаешь)

1. Создаёшь **Project** из репозитория.
2. Внутри проекта создаёшь **Service 1**:
   - Root: `tech-int3-server`
   - Build: Dockerfile
   - Ждёшь, пока задеплоится.
   - Берёшь его публичный URL и формируешь `VITE_API_URL = <этот_URL>/api/v1`.
3. Создаёшь **Service 2**:
   - Root: `frontend`
   - Build: Dockerfile
   - В Variables добавляешь `VITE_API_URL` с URL backend-а.
   - Деплой.
4. Готово: 
   - Backend доступен по своему Railway-домену.
   - Frontend доступен по своему Railway-домену и ходит к backend по `VITE_API_URL`, который ты указал.

