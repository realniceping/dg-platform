# План реализации системы управления задачами (Tickets)

## Context

Пользователь хочет добавить функциональность для работы с задачами (tickets) на основе уже существующей системы этапов задач (ticket_stages).

**Требования:**
1. Страница со списком всех задач в постраничном виде
2. Задачи группируются по этапам (ticket_stage)
3. Только пользователи активной организации видят задачи
4. Возможность зайти на отдельную страницу каждой задачи
5. В карточке/форме задачи: назначить исполнителя, установить дату сдачи, изменить название и описание

## Архитектурные решения

Будут использованы **существующие паттерны** проекта:
- **UUID primary keys** (tckt_id для tickets) как в TicketStage
- **Laravel Resource Controllers** с фильтром по org_id
- **Redux Toolkit + createAsyncThunk** как в ticket stages
- **Form Requests** для валидации
- **Drawer + таблица** для UI (как TicketStagesPage)
- **Ant Design + Tailwind CSS**

## Фаза 1: Бэкенд (Laravel)

### 1.1 Миграция таблицы tickets
**Файл:** `database/migrations/2026_02_21_create_tickets_table.php`

Структура:
- `tckt_id` (UUID, primary key)
- `ticket_stage_id` (UUID, FK на ticket_stages, onDelete cascade)
- `org_id` (UUID, FK на organizations, onDelete cascade) - для быстрой фильтрации
- `name` (string)
- `description` (text, nullable)
- `creator_user_id` (UUID, FK на users, onDelete restrict)
- `assign_user_id` (UUID, FK на users, nullable, onDelete set null)
- `due_at` (timestamp, nullable)
- `created_at`, `updated_at`

Индексы: primary `tckt_id`, composite `(org_id, ticket_stage_id)`, foreign keys

### 1.2 Модель Ticket
**Файл:** `app/Models/Ticket.php`

Структура:
```php
class Ticket extends Model {
  use HasUuids;
  protected $primaryKey = 'tckt_id';
  protected $fillable = ['ticket_stage_id', 'org_id', 'name', 'description', 'creator_user_id', 'assign_user_id', 'due_at'];

  public function ticketStage(): BelongsTo
  public function organization(): BelongsTo
  public function creator(): BelongsTo
  public function assignee(): BelongsTo
}
```

### 1.3 Form Requests
**Файлы:**
- `app/Http/Requests/StoreTicketRequest.php`
- `app/Http/Requests/UpdateTicketRequest.php`

Правила:
- `name`: required, string, max:255
- `ticket_stage_id`: required, uuid, exists в ticket_stages, должен быть в текущей org
- `description`: sometimes, string, max:5000
- `assign_user_id`: sometimes, uuid, nullable, exists в users (из той же org)
- `due_at`: sometimes, date, after:now

### 1.4 TicketController
**Файл:** `app/Http/Controllers/TicketController.php`

Методы (Resource Controller):
- **index()** - paginated список (15 на странице), фильтр по org_id, eager load creator/assignee
- **store()** - создание (creator_user_id = Auth::id(), org_id = user.selected_org_id)
- **show()** - получение одной задачи с проверкой org_id
- **update()** - обновление (name, description, assign_user_id, due_at)
- **destroy()** - удаление с проверкой org_id

### 1.5 Обновить routes/api.php
Добавить: `Route::apiResource('/tickets', TicketController::class);`

### 1.6 Обновить relationships в моделях
- **TicketStage.php**: добавить `tickets(): HasMany`
- **Organization.php**: добавить `tickets(): HasMany`
- **User.php**: добавить `createdTickets(): HasMany`, `assignedTickets(): HasMany`

## Фаза 2: Фронтенд (React)

### 2.1 Типы (types.d.ts)
Добавить:
```typescript
type Ticket = {
  tckt_id: string;
  ticket_stage_id: string;
  org_id: string;
  name: string;
  description?: string;
  creator_user_id: string;
  assign_user_id?: string;
  due_at?: string;
  created_at?: string;
  updated_at?: string;
  creator?: User;
  assignee?: User;
  ticketStage?: TicketStage;
};

type CreateTicketPayload = {
  name: string;
  ticket_stage_id: string;
  description?: string;
  assign_user_id?: string;
  due_at?: string;
};

type UpdateTicketPayload = {
  tckt_id: string;
  name?: string;
  description?: string;
  assign_user_id?: string;
  due_at?: string;
};

type TicketsListResponse = {
  data: Ticket[];
  current_page: number;
  per_page: number;
  total: number;
  last_page: number;
};
```

### 2.2 Store API (store/api/ticketApi.ts)
Создать 5 async thunks:
- `fetchTickets()` - GET /api/tickets (с pagination params)
- `createTicket()` - POST /api/tickets
- `getTicket(id)` - GET /api/tickets/{id}
- `updateTicket()` - PUT /api/tickets/{id}
- `deleteTicket(id)` - DELETE /api/tickets/{id}

### 2.3 Redux Slice (store/slices/ticketSlice.ts)
State:
```typescript
{
  items: Ticket[];
  currentDetail: Ticket | null;
  isLoading: boolean;
  isDetailLoading: boolean;
  error: string | null;
  currentPage: number;
  pageSize: number;
  total: number;
  lastPage: number;
}
```

Reducers для каждого thunk с обновлением pagination данных

### 2.4 Обновить store/index.ts
Добавить ticketReducer в configureStore

### 2.5 Компонент TicketForm.tsx
Универсальная форма для create и update:
- Поле "Название" (required)
- Select "Этап" (required, disabled при редактировании)
- Textarea "Описание"
- Select "Исполнитель" (опциональный, список пользователей организации)
- DatePicker "Дата сдачи" (опциональная)
- Кнопка Submit

### 2.6 Компонент TicketCard.tsx
Карточка задачи для отображения в таблице:
- Название
- Исполнитель
- Дата сдачи (с индикатором просрочки)
- Иконки edit/delete

### 2.7 Компонент TicketsList.tsx
Таблица с группировкой по этапам:
- Для каждого этапа: подсекция с задачами
- Столбцы: название, исполнитель, дата сдачи, действия
- Сортировка: по position этапа, по due_at внутри этапа
- Использовать Ant Design Table

### 2.8 Страница TicketsPage.tsx
Главная страница со списком:
- Заголовок "Все задачи" + кнопка "Новая задача"
- Компонент TicketsList
- Ant Design Pagination (управление currentPage, pageSize)
- Drawer с TicketForm для create/edit
- useEffect для fetchTickets при mount
- Обработка org_id (как в TicketStagesPage)

### 2.9 Страница TicketDetailPage.tsx
Отдельная страница для одной задачи:
- Back button
- Два столбца: основной контент (описание) + боковая панель (детали)
- Кнопки Edit и Delete
- Drawer с TicketForm для редактирования
- useParams для получения ticketId
- useEffect для getTicket при mount

### 2.10 Обновить App.tsx
Добавить маршруты:
```tsx
<Route path="/tickets" element={<TicketsPage />} />
<Route path="/tickets/:ticketId" element={<TicketDetailPage />} />
```

### 2.11 Обновить Sidebar.tsx
Добавить в menuConfig:
```tsx
{
  key: '/tickets',
  icon: <FileTextOutlined />,
  label: 'Задачи',
}
```

## Порядок реализации

### День 1 - Бэкенд Foundation
1. ✅ Создать миграцию tickets таблицы
2. ✅ Создать модель Ticket
3. ✅ Создать Form Requests
4. ✅ Создать TicketController
5. ✅ Обновить routes/api.php
6. ✅ Обновить relationships в TicketStage, Organization, User

### День 2 - Фронтенд Foundation
1. ✅ Обновить types.d.ts
2. ✅ Создать ticketApi.ts
3. ✅ Создать ticketSlice.ts
4. ✅ Обновить store/index.ts

### День 3 - Фронтенд UI компоненты
1. ✅ Создать TicketForm.tsx
2. ✅ Создать TicketCard.tsx
3. ✅ Создать TicketsList.tsx

### День 4 - Фронтенд страницы и маршруты
1. ✅ Создать TicketsPage.tsx
2. ✅ Создать TicketDetailPage.tsx
3. ✅ Обновить App.tsx
4. ✅ Обновить Sidebar.tsx

### День 5 - Тестирование
1. ✅ End-to-end тестирование (CRUD)
2. ✅ Проверка пагинации
3. ✅ Проверка фильтрации и группировки
4. ✅ Обработка ошибок
5. ✅ UX улучшения

## Таблица файлов

### Создать (новые файлы)
1. `database/migrations/2026_02_21_create_tickets_table.php`
2. `app/Models/Ticket.php`
3. `app/Http/Requests/StoreTicketRequest.php`
4. `app/Http/Requests/UpdateTicketRequest.php`
5. `app/Http/Controllers/TicketController.php`
6. `web/src/store/api/ticketApi.ts`
7. `web/src/store/slices/ticketSlice.ts`
8. `web/src/components/Tickets/TicketForm.tsx`
9. `web/src/components/Tickets/TicketCard.tsx`
10. `web/src/components/Tickets/TicketsList.tsx`
11. `web/src/pages/TicketsPage.tsx`
12. `web/src/pages/TicketDetailPage.tsx`

### Модифицировать (существующие файлы)
1. `routes/api.php` - добавить apiResource
2. `app/Models/TicketStage.php` - добавить tickets() relationship
3. `app/Models/Organization.php` - добавить tickets() relationship
4. `app/Models/User.php` - добавить createdTickets(), assignedTickets()
5. `web/src/types.d.ts` - добавить типы
6. `web/src/store/index.ts` - добавить ticketReducer
7. `web/src/App.tsx` - добавить маршруты
8. `web/src/components/Sidebar.tsx` - добавить меню item

## Ключевые особенности реализации

### Безопасность
- Все запросы проверяют `user.selected_org_id`
- Form Requests валидируют relationships (exists в базе)
- Каскады удаления предотвращают orphaned records

### Производительность
- Indeces на `(org_id, ticket_stage_id)` для быстрого поиска
- Eager loading creator/assignee в контроллере
- Pagination 15 records на странице

### UI/UX
- Disabled поля при редактировании (stage_id, creator_user_id)
- Loading spinners при fetching
- Error и success messages на русском
- Индикаторы просрочки (если due_at < now)

## Проверка успешности реализации

### Бэкенд
- [ ] `POST /api/tickets` создаёт задачу с creator_user_id = текущий пользователь
- [ ] `GET /api/tickets?page=1&per_page=15` возвращает paginated список
- [ ] `GET /api/tickets/{id}` с eager load creator, assignee, ticketStage
- [ ] `PUT /api/tickets/{id}` обновляет только разрешённые поля
- [ ] `DELETE /api/tickets/{id}` удаляет и возвращает success message
- [ ] Все запросы проверяют и фильтруют по org_id

### Фронтенд
- [ ] TicketsPage загружает список задач при mount
- [ ] Пагинация работает (при клике на номер страницы - новый fetchTickets)
- [ ] TicketsPage группирует задачи по этапам (по ticket_stage_id)
- [ ] Форма создания очищается после submit
- [ ] Форма редактирования заполняется начальными данными
- [ ] TicketDetailPage загружает данные по id из URL
- [ ] Delete работает с подтверждением и navigates обратно на TicketsPage
- [ ] Sidebar меню item '/tickets' работает и открывает TicketsPage

## Критические файлы для реализации

1. **TicketController.php** - Core CRUD с org_id фильтром и правильным response format
2. **Ticket.php** - Data model с relationships (creator, assignee, stage, organization)
3. **migrations/create_tickets_table.php** - Database schema с индексами
4. **store/api/ticketApi.ts** - Все async thunks для API operations
5. **components/Tickets/TicketsList.tsx** - Main list компонент с grouping и pagination
