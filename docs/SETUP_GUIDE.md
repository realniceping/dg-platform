# React Router + Авторизация - Инструкции по запуску

## Предварительные требования

- PHP 8.2+
- Node.js 18+
- PostgreSQL (или другая БД согласно .env)

## Установка

### 1. Установка зависимостей Laravel

```bash
# Из корневой папки проекта
composer install
```

### 2. Установка зависимостей React

```bash
cd web
npm install
cd ..
```

### 3. Конфигурация Laravel

```bash
# Скопировать .env файл (если еще не скопирован)
cp .env.example .env

# Сгенерировать APP_KEY (если еще не сгенерирован)
php artisan key:generate

# Запустить миграции для создания таблиц базы данных
php artisan migrate
```

### 4. Создание тестового пользователя (опционально)

```bash
# Откройте tinker
php artisan tinker

# И выполните в tinker:
>>> use App\Models\User;
>>> User::create(['name' => 'Test User', 'email' => 'test@example.com', 'password' => bcrypt('password')]);
```

## Запуск приложения

### Вариант 1: Два отдельных терминала

#### Терминал 1 - Laravel (порт 8000)
```bash
php artisan serve
```

#### Терминал 2 - React (порт 5173)
```bash
cd web
npm run dev
```

### Вариант 2: Один терминал с параллельным запуском

```bash
# Из корневой папки (если установлены зависимости)
npm run dev
```

Это использует `concurrently` для одновременного запуска обоих приложений.

## Тестирование авторизации

1. Откройте браузер и перейдите на `http://localhost:5173`
2. Вас автоматически перенаправит на страницу входа (`/login`)
3. Введите учетные данные:
   - Email: `test@example.com`
   - Password: `password`
4. После успешного входа вы будете перенаправлены на Dashboard
5. На Dashboard будут отображены:
   - Приветствие с вашим именем в навигационной панели
   - Информация о пользователе (ID, Name, Email)
6. Кнопка "Logout" в панели навигации позволяет выйти и вернуться на страницу входа

## API Endpoints

Все endpoints находятся по адресу `http://localhost:8000/api`:

- `POST /login` - Вход (требует email и password)
- `POST /logout` - Выход (требует аутентификации)
- `GET /user` - Получить информацию о текущем пользователе (требует аутентификации)
- `POST /csrf-cookie` - Получить CSRF токен

## Структура проекта React

```
web/src/
├── api/
│   └── axiosInstance.ts       # Конфигурация Axios с CSRF поддержкой
├── context/
│   └── AuthContext.tsx        # Context для управления состоянием авторизации
├── hooks/
│   └── useAuth.ts             # Хук для использования AuthContext
├── services/
│   └── authService.ts         # Сервис для работы с API
├── components/
│   ├── ProtectedRoute.tsx      # Компонент для защиты маршрутов
│   └── Navbar.tsx             # Навигационная панель
├── pages/
│   ├── LoginPage.tsx          # Страница входа
│   └── DashboardPage.tsx       # Защищённая страница Dashboard
├── App.tsx                    # Главный компонент с Router
├── main.tsx                   # Точка входа с AuthProvider
└── ...
```

## Структура проекта Laravel API

```
app/Http/Controllers/Api/
└── AuthController.php         # Контроллер для работы с аутентификацией

routes/
└── api.php                    # API маршруты
```

## Отладка

### Проблема: "Cannot POST /api/login"
- Убедитесь, что Laravel сервер запущен на `http://localhost:8000`
- Проверьте, что `routes/api.php` содержит правильные маршруты
- Убедитесь, что контроллер находится в `app/Http/Controllers/Api/AuthController.php`

### Проблема: CORS ошибка
- Убедитесь, что в `config/cors.php` включены правильные источники
- По умолчанию CORS включён для всех источников (`allowed_origins: ['*']`)

### Проблема: 401 Unauthorized при запросе /user
- Убедитесь, что вы авторизованы (сессия установлена)
- Проверьте, что cookies корректно отправляются (CORS с credentials)

## Дальнейшее развитие

После проверки базовой функциональности авторизации можно:

1. Добавить функцию регистрации (signup)
2. Добавить forgotten password recovery
3. Интегрировать API для других функций приложения
4. Добавить обработку ошибок и валидацию
5. Настроить TailwindCSS для оформления страниц
6. Добавить тесты (Jest, React Testing Library, PHPUnit)

## Полезные ссылки

- [React Router Documentation](https://reactrouter.com/)
- [Axios Documentation](https://axios-http.com/)
- [Laravel Authentication](https://laravel.com/docs/authentication)
- [Laravel API](https://laravel.com/docs/routing#api-routes)
