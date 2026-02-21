# План: Добавление React Router и авторизации

## Контекст

Проект содержит Laravel 12 приложение с отдельным React 19 SPA (в папке `web/`). В данный момент:
- React приложение пусто (App.tsx не имеет контента)
- Авторизация реализована на уровне Laravel (session-based)
- Axios уже установлен в корневом `package.json`
- API маршруты еще не созданы
- React Router еще не установлен

Задача: Добавить React Router для навигации по приложению и интегрировать систему авторизации между React фронтенд и Laravel бэкенд.

## Архитектура решения

### Фронтенд (React)
- **React Router v6** для SPA навигации
- **Axios инстанс** с CSRF поддержкой для запросов на Laravel API
- **AuthContext** для управления состоянием авторизации
- **Защищенные маршруты** (ProtectedRoute)

### Бэкенд (Laravel)
- **API контроллеры** для login/logout (в `routes/api.php`)
- **Laravel Sanctum** CSRF middleware для API requests
- Использование встроенной session-based авторизации Laravel

## План реализации

### Фаза 1: Подготовка зависимостей

**Файлы к изменению:**
- `web/package.json` - добавить react-router-dom

**Действия:**
1. Установить `react-router-dom` в `web/package.json`

### Фаза 2: Создание Axios инстанса

**Новые файлы:**
- `web/src/api/axiosInstance.ts` - Axios клиент с CSRF поддержкой и базовыми перехватчиками

**Назначение:**
- Настроить Axios для работы с Laravel API
- Включить CSRF токен из localStorage/cookies
- Обработать ошибки авторизации (401 - редирект на login)

### Фаза 3: Создание системы авторизации в React

**Новые файлы:**
- `web/src/context/AuthContext.tsx` - контекст для управления состоянием пользователя и авторизации
- `web/src/hooks/useAuth.ts` - хук для использования AuthContext
- `web/src/services/authService.ts` - сервис с методами login/logout/getCurrentUser

**Функциональность:**
- Хранить информацию о текущем пользователе
- Функции login, logout, checkAuth
- Загружать данные пользователя при загрузке приложения (если он авторизован)

### Фаза 4: Создание страниц и компонентов

**Новые файлы:**
- `web/src/pages/LoginPage.tsx` - страница входа
- `web/src/pages/DashboardPage.tsx` - защищенная страница (доступна только авторизованным)
- `web/src/components/ProtectedRoute.tsx` - компонент для защиты маршрутов
- `web/src/components/Navbar.tsx` - навигационная панель с профилем и кнопкой выхода

### Фаза 5: Создание API контроллеров в Laravel

**Новые файлы:**
- `routes/api.php` - API маршруты для auth
- `app/Http/Controllers/Api/AuthController.php` - контроллер авторизации

**Эндпоинты:**
- `POST /api/login` - вход пользователя
- `POST /api/logout` - выход пользователя
- `GET /api/user` - получить текущего пользователя
- `POST /api/csrf-cookie` - получить CSRF токен (Sanctum)

### Фаза 6: Интеграция всего в App.tsx

**Файлы к изменению:**
- `web/src/main.tsx` - обернуть App с AuthProvider
- `web/src/App.tsx` - создать структуру с Router и всеми маршрутами

## Критические файлы

Будут созданы/изменены:
- `web/src/App.tsx` - главный компонент с Router
- `web/src/main.tsx` - инициализация с AuthProvider
- `web/src/context/AuthContext.tsx` - управление состоянием авторизации
- `web/src/services/authService.ts` - API сервис
- `web/src/api/axiosInstance.ts` - HTTP клиент
- `web/src/pages/LoginPage.tsx` - страница входа
- `web/src/pages/DashboardPage.tsx` - защищенная страница
- `web/src/components/ProtectedRoute.tsx` - защита маршрутов
- `web/package.json` - добавить зависимости
- `routes/api.php` - API маршруты
- `app/Http/Controllers/Api/AuthController.php` - контроллер авторизации

## Этапы выполнения

1. ✅ Установить react-router-dom
2. ✅ Создать Axios инстанс с CSRF поддержкой
3. ✅ Создать AuthContext и useAuth хук
4. ✅ Создать authService
5. ✅ Создать страницы (Login, Dashboard)
6. ✅ Создать ProtectedRoute и Navbar
7. ✅ Создать API контроллер (AuthController)
8. ✅ Создать API маршруты (routes/api.php)
9. ✅ Обновить App.tsx с Router
10. ✅ Обновить main.tsx с AuthProvider

## Проверка

После реализации:
1. Запустить `cd web && npm install && npm run dev`
2. Запустить `php artisan serve` (Laravel)
3. Проверить:
   - Открыть http://localhost:5173 (React dev server)
   - Без авторизации: перенаправляется на `/login`
   - На странице Login: есть форма входа
   - После успешного login: доступен Dashboard
   - На Dashboard: показывается информация о пользователе
   - Кнопка Logout: выходит и перенаправляет на login
