# План: Разработка системы управления этапами задач (Ticket Stages)

## Контекст

Начинаем разработку сервиса для управления задачами (tickets). Все задачи привязаны к организациям. Этапы — это статусы, через которые проходит задача (например: "К выполнению", "В работе", "Завершено").

**Что буде реализовано:**
- Таблица базы данных `tickets_stages` с полями: id, name, color, org_id, is_completed, timestamps
- Полный CRUD функционал для управления этапами задач внутри организации
- API endpoints для работы с этапами
- Redux slice на фронтенде для управления состоянием этапов
- UI компоненты для отображения и управления этапами

---

## Архитектурные решения

### Следование существующим паттернам:

1. **UUID Primary Keys** - как во всех других моделях (User, Organization, Role)
2. **Resource Controller** - использование паттерна `index, store, show, update, destroy` как в OrganizationController
3. **Sanctum Authentication** - защита всех endpoints
4. **Организационная изоляция** - этапы привязаны к `org_id`, методы должны учитывать текущую организацию пользователя
5. **Redux Toolkit** - создание slice для управления этапами на фронтенде
6. **Axios API calls** - async thunks для коммуникации с бэкенду

---

## Критические файлы для модификации и создания

### Backend (Laravel)

**Создавать:**
1. `database/migrations/2026_02_21_xxxxxx_create_ticket_stages_table.php` - миграция
2. `app/Models/TicketStage.php` - модель
3. `app/Http/Controllers/TicketStageController.php` - контроллер

**Модифицировать:**
1. `routes/api.php` - добавить маршруты для ticket stages
2. `app/Models/Organization.php` - добавить relationship к TicketStage

### Frontend (React)

**Создавать:**
1. `web/src/store/slices/ticketStageSlice.ts` - Redux slice
2. `web/src/store/api/ticketStageApi.ts` - async thunks для API
3. `web/src/pages/TicketStagesPage.tsx` - страница управления этапами
4. `web/src/components/TicketStages/StagesList.tsx` - список этапов
5. `web/src/components/TicketStages/StageForm.tsx` - форма создания/редактирования этапа

**Модифицировать:**
1. `web/src/App.tsx` - добавить маршрут на страницу этапов
2. `web/src/components/Sidebar.tsx` - добавить ссылку на управление этапами
3. `web/src/store/index.ts` - добавить ticketStageReducer в store

---

## Техническое описание реализации

### 1. Migration (Backend)

**Таблица `tickets_stages`:**
- `id` (UUID) - первичный ключ
- `org_id` (UUID, foreign key) - ссылка на организацию
- `name` (string) - название этапа (e.g., "К выполнению", "В работе")
- `color` (string) - цвет для отображения в UI (e.g., "#FF5733")
- `is_completed` (boolean, default: false) - флаг завершения
- `position` (integer, nullable) - позиция в порядке следования этапов
- `created_at`, `updated_at` - временные метки

**Constraints:**
- Foreign key: `org_id` → `organizations.org_id` с `onDelete('cascade')`
- Unique constraint: `(org_id, name)` - нельзя создать два этапа с одинаковым названием в одной организации

### 2. TicketStage Model (Backend)

```php
class TicketStage extends Model {
  use HasUuids;
  protected $primaryKey = 'id';
  protected $fillable = ['org_id', 'name', 'color', 'is_completed', 'position'];
  public function organization(): BelongsTo { /* ... */ }
}
```

**Relationships:**
- `organization()` - BelongsTo Organization

### 3. TicketStageController (Backend)

**Methods:**
- `index(Request $request)` - получить все этапы текущей организации
- `store(Request $request)` - создать новый этап
- `show(string $id)` - получить конкретный этап (с проверкой доступа)
- `update(Request $request, string $id)` - обновить этап
- `destroy(string $id)` - удалить этап

**Валидация:**
- `name` - required, string, max:255
- `color` - required, regex для hex-цвета
- `is_completed` - optional, boolean

**Авторизация:**
- Пользователь может управлять только этапами своей текущей выбранной организации (`user.selected_org_id`)

### 4. API Routes (Backend)

```
GET    /api/organizations/{org_id}/stages       - список этапов организации
POST   /api/organizations/{org_id}/stages       - создать этап
GET    /api/organizations/{org_id}/stages/{id}  - получить этап
PUT    /api/organizations/{org_id}/stages/{id}  - обновить этап
DELETE /api/organizations/{org_id}/stages/{id}  - удалить этап
```

Альтернатива (проще):
```
GET    /api/stages           - список этапов текущей организации
POST   /api/stages           - создать этап
PUT    /api/stages/{id}      - обновить этап
DELETE /api/stages/{id}      - удалить этап
```

### 5. Redux Slice (Frontend)

**State:**
```typescript
interface TicketStagesState {
  items: TicketStage[];
  isLoading: boolean;
  error: string | null;
  selectedStageId: string | null;
}

interface TicketStage {
  id: string;
  org_id: string;
  name: string;
  color: string;
  is_completed: boolean;
  position?: number;
}
```

**Actions (async thunks):**
- `fetchTicketStages()` - загрузить этапы текущей организации
- `createTicketStage(payload)` - создать новый этап
- `updateTicketStage({ id, data })` - обновить этап
- `deleteTicketStage(id)` - удалить этап

### 6. API Integration (Frontend)

**Async Thunks в `ticketStageApi.ts`:**
```typescript
export const fetchTicketStages = createAsyncThunk(
  'ticketStages/fetch',
  async (_, { rejectWithValue }) => {
    const res = await http.get<{ stages: TicketStage[] }>("/stages");
    return res.data.stages;
  }
);

// Аналогично для create, update, delete
```

### 7. Pages & Components (Frontend)

**TicketStagesPage:**
- Основная страница для управления этапами
- Маршрут: `/ticket-stages`
- Отображает список этапов и форму для создания/редактирования

**StagesList:**
- Компонент для отображения всех этапов
- Показывает название, цвет, статус завершения
- Кнопки для редактирования и удаления

**StageForm:**
- Форма для создания или редактирования этапа
- Поля: название, выбор цвета (color picker), чекбокс для is_completed

---

## Порядок разработки

1. **Backend:**
   - Создать миграцию `create_ticket_stages_table.php`
   - Создать модель `TicketStage` с relationships
   - Создать контроллер `TicketStageController` с методами CRUD
   - Добавить маршруты в `routes/api.php`
   - Обновить модель `Organization` с relationship к TicketStage
   - Протестировать API endpoints (Postman/curl)

2. **Frontend:**
   - Создать Redux slice `ticketStageSlice.ts`
   - Создать async thunks `ticketStageApi.ts`
   - Добавить reducer в main store
   - Создать компоненты: `StagesList.tsx`, `StageForm.tsx`
   - Создать страницу `TicketStagesPage.tsx`
   - Добавить маршрут в `App.tsx`
   - Добавить ссылку в `Sidebar.tsx`

3. **Интеграция:**
   - Протестировать полный flow создания/редактирования/удаления этапов
   - Убедиться, что только этапы текущей организации отображаются
   - Проверить адаптивность на мобильных устройствах

---

## Проверка реализации

1. **API endpoints работают:**
   - Создать этап: `POST /api/stages` с данными
   - Получить список: `GET /api/stages`
   - Обновить: `PUT /api/stages/{id}`
   - Удалить: `DELETE /api/stages/{id}`

2. **Frontend функционирует:**
   - Страница `/ticket-stages` загружается и отображает этапы
   - Форма создания работает и добавляет этап в список
   - Редактирование обновляет этап в реальном времени
   - Удаление удаляет этап из списка

3. **Безопасность:**
   - Пользователь видит только этапы своей текущей организации
   - API возвращает 403 при попытке доступа к чужим этапам
   - При смене организации список этапов обновляется

---

## Примечания

- Следуем паттернам существующего проекта (UUID keys, Resource Controller, Sanctum auth, Redux Toolkit)
- Используем одноуровневые маршруты (`/api/stages`) вместо вложенных (`/api/organizations/{org_id}/stages`) для простоты и консистентности с существующей структурой
- На фронтенде текущая организация известна из `user.selected_org_id`, поэтому не нужно передавать её в запросах
- Позже, когда появятся задачи (Tickets), они будут связаны с этапами через foreign key `stage_id`
