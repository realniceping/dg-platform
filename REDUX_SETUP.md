# Redux Setup Documentation

## Структура Redux Store

Redux Toolkit был добавлен в проект. Вот структура:

```
web/src/store/
├── index.ts              # Конфигурация store
├── hooks.ts              # Custom hooks (useAppDispatch, useAppSelector)
└── slices/
    └── authSlice.ts      # Auth slice с actions и reducers
```

## Использование в компонентах

### 1. useAuth Hook (рекомендуется)

Самый удобный способ - использовать обновленный `useAuth` hook:

```tsx
import { useAuth } from '../hooks/useAuth';

function MyComponent() {
  const { user, isLoading, isAuthenticated, error, login, logout } = useAuth();

  const handleLogin = async () => {
    try {
      await login('user@example.com', 'password');
      // Успешный вход
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  return (
    // ваш JSX
  );
}
```

### 2. Прямое использование Redux hooks

Если нужен больше контроля:

```tsx
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { login, logout, checkAuth } from '../store/slices/authSlice';

function MyComponent() {
  const dispatch = useAppDispatch();
  const { user, isLoading } = useAppSelector((state) => state.auth);

  const handleLogin = async () => {
    const result = await dispatch(login({ email, password }));
    if (!result.payload) {
      // Ошибка
    }
  };
}
```

## Auth State

Auth state имеет следующую структуру:

```tsx
interface AuthState {
  user: User | null;           // Данные текущего пользователя
  isLoading: boolean;          // Идет ли загрузка
  isAuthenticated: boolean;    // Авторизован ли пользователь
  error: string | null;        // Ошибка (если есть)
}

interface User {
  id: string;
  name: string;
  email: string;
}
```

## Async Actions (Thunks)

Доступны следующие async actions:

### `checkAuth()`
Проверяет статус авторизации при загрузке приложения.

```tsx
dispatch(checkAuth());
```

### `login({ email, password })`
Входит в систему.

```tsx
await dispatch(login({ email: string, password: string }));
```

### `logout()`
Выходит из системы.

```tsx
await dispatch(logout());
```

## Добавление новых Slices

Чтобы добавить новый slice (например, для управления пользовательскими данными):

1. Создайте новый файл в `store/slices/`:

```tsx
// store/slices/userSlice.ts
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchUserData = createAsyncThunk('user/fetchData', async () => {
  // Ваш API call
});

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    // sync actions
  },
  extraReducers: (builder) => {
    // async actions
  },
});

export default userSlice.reducer;
```

2. Добавьте в `store/index.ts`:

```tsx
import userReducer from './slices/userSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    user: userReducer, // Добавьте здесь
  },
});
```

## Миграция с AuthContext

AuthContext больше не используется, но файл все еще существует. Его можно удалить, если вы полностью перешли на Redux.

## DevTools

Redux Toolkit автоматически интегрируется с Redux DevTools. Вы можете отлаживать Redux actions в браузерном расширении.
