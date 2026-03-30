# Homework 37 - Роли, Авторизация, Защита маршрутов, Владение задачами

Это домашнее задание по реализации системы авторизации и управления ролями в NestJS приложении с использованием Prisma.

## Задания

### ✅ Задание 1: Добавить роли в Prisma схему
- Добавлен enum Role с значениями USER и ADMIN
- Добавлено поле role в модель User с значением по умолчанию USER
- Выполнены миграции Prisma

### ✅ Задание 2: Создать RolesGuard и декоратор @Roles()
- `src/auth/enums/role.enum.ts` - TypeScript enum Role
- `src/auth/decorators/roles.decorator.ts` - Декоратор Roles()
- `src/auth/guards/roles.guard.ts` - RolesGuard с проверкой ролей

### ✅ Задание 3: Обновить JwtGuard и подключить гарды глобально
- Обновлен `src/auth/guards/auth.guard.ts` с Reflector и @Public()
- Создан `src/auth/decorators/public.decorator.ts`
- Обновлен `src/app.module.ts` с глобальными гардами
- Обновлен `src/auth/auth.controller.ts` с @Public() декораторами

### ✅ Задание 4: Защитить маршруты досок и задач ролями
- **BoardsController**: 
  - GET /boards, GET /boards/:id - любой авторизованный пользователь
  - POST /boards, PATCH /boards/:id, DELETE /boards/:id - только ADMIN
- **TasksController**:
  - GET /tasks, GET /tasks/:id, POST /tasks - любой авторизованный пользователь
  - PATCH /tasks/:id, DELETE /tasks/:id - владелец задачи ИЛИ ADMIN

### ✅ Задание 5: Владение задачами — userId из токена, не из тела
- Удален userId из CreateTaskDto
- Обновлен TasksController для извлечения userId из JWT
- Добавлена проверка владения в сервисе

### ✅ Бонусное задание
- Добавлен маршрут GET /users/me в UsersController

## Установка и запуск

1. Установить зависимости:
```bash
npm install
```

2. Запустить миграции Prisma:
```bash
npx prisma migrate dev --name add-role
npx prisma generate
```

3. Запустить приложение:
```bash
npm run start:dev
```

## Структура проекта

```
src/
├── auth/
│   ├── decorators/
│   │   ├── authorized.decorator.ts
│   │   ├── public.decorator.ts
│   │   └── roles.decorator.ts
│   ├── enums/
│   │   └── role.enum.ts
│   ├── guards/
│   │   ├── auth.guard.ts
│   │   └── roles.guard.ts
│   ├── auth.controller.ts
│   ├── auth.module.ts
│   └── auth.service.ts
├── boards/
│   ├── boards.controller.ts
│   ├── boards.module.ts
│   └── boards.service.ts
├── tasks/
│   ├── create-task.dto.ts
│   ├── tasks.controller.ts
│   ├── tasks.module.ts
│   └── tasks.service.ts
├── users/
│   ├── users.controller.ts
│   ├── users.module.ts
│   └── users.service.ts
├── app.module.ts
└── main.ts
```

## API Эндпоинты

### Auth (публичные)
- POST /auth/register - регистрация
- POST /auth/login - вход
- POST /auth/refresh - обновление токена

### Users
- GET /users/me - профиль текущего пользователя (требует авторизации)
- GET /users/:id - информация о пользователе

### Boards
- GET /boards - список досок (авторизованные)
- GET /boards/:id - доска по ID (авторизованные)
- POST /boards - создать доску (только ADMIN)
- PATCH /boards/:id - обновить доску (только ADMIN)
- DELETE /boards/:id - удалить доску (только ADMIN)

### Tasks
- GET /tasks - список задач (авторизованные)
- GET /tasks/:id - задача по ID (авторизованные)
- POST /tasks - создать задачу (авторизованные)
- PATCH /tasks/:id - обновить задачу (владелец или ADMIN)
- DELETE /tasks/:id - удалить задачу (владелец или ADMIN)

## Технологии

- **NestJS** - фреймворк для Node.js
- **Prisma** - ORM для работы с базой данных
- **SQLite** - база данных
- **JWT** - токены авторизации
- **TypeScript** - типизация
