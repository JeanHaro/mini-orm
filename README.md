# mini-orm

A minimal ORM built from scratch with TypeScript decorators and `reflect-metadata`. Built as a learning project to understand how TypeORM and Prisma work internally.

> ⚠️ This is a learning project — not intended for production use. For production, use [TypeORM](https://typeorm.io) or [Prisma](https://prisma.io).

```typescript
@Table('heroes')
class Hero {
    @PrimaryKey()
    id!: number;

    @Column()
    name!: string;

    @Column()
    power!: string;
}

const repo = new Repository(Hero);

repo.save({ name: 'Flash', power: 'Speed' } as Hero);
repo.findAll();    // [{ id: 1, name: 'Flash', power: 'Speed' }]
repo.findById(1);  // { id: 1, name: 'Flash', power: 'Speed' }
repo.delete(1);    // removes the record
```

---

## 🎯 Purpose

This project exists to answer the question: **how does an ORM actually work?**

By building it from scratch, you learn:
- How decorators store metadata on classes and properties
- How `reflect-metadata` enables runtime type information
- How a `Repository<T>` builds SQL queries dynamically from metadata
- How Generics guarantee type safety across the entire system
- The Singleton pattern for database connections

---

## 🏗️ Architecture

```
src/
├── decorators/
│   ├── table.decorator.ts       ← @Table('tableName')
│   ├── primary-key.decorator.ts ← @PrimaryKey()
│   └── column.decorator.ts      ← @Column()
├── repository/
│   ├── types.ts                 ← IRepository<T>, Constructor<T>
│   └── repository.ts            ← Repository<T> implementation
├── database/
│   └── connection.ts            ← SQLite Singleton connection
└── index.ts                     ← barrel exports
```

---

## ⚙️ How it works internally

### 1. Decorators store metadata

```typescript
// @Table stores the table name on the class
Reflect.defineMetadata('orm:table', 'heroes', Hero);

// @PrimaryKey stores the property name
Reflect.defineMetadata('orm:primaryKey', 'id', Hero);

// @Column accumulates all column names in an array
Reflect.defineMetadata('orm:columns', ['name', 'power'], Hero);
```

### 2. Repository reads metadata at runtime

```typescript
const repo = new Repository(Hero);
// Internally reads:
// tableName  = Reflect.getMetadata('orm:table', Hero)     → 'heroes'
// primaryKey = Reflect.getMetadata('orm:primaryKey', Hero) → 'id'
// columns    = Reflect.getMetadata('orm:columns', Hero)    → ['name', 'power']
```

### 3. SQL queries are built dynamically

```typescript
// findAll() generates:
// SELECT * FROM heroes

// findById(1) generates:
// SELECT * FROM heroes WHERE id = 1

// save(hero) generates:
// INSERT INTO heroes (name, power) VALUES (?, ?)

// delete(1) generates:
// DELETE FROM heroes WHERE id = 1
```

---

## 🚀 Usage

### 1. Define your entity

```typescript
import { Table, PrimaryKey, Column } from './src';

@Table('users')
class User {
    @PrimaryKey()
    id!: number;

    @Column()
    name!: string;

    @Column()
    email!: string;
}
```

### 2. Create the table manually

```typescript
import { getDatabase } from './src/database/connection';

const db = getDatabase();
db.prepare(`
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL
    )
`).run();
```

### 3. Use the Repository

```typescript
import { Repository } from './src';

const repo = new Repository(User);

// Create
repo.save({ name: 'Jean', email: 'jean@example.com' } as User);

// Read all
const users = repo.findAll();
console.log(users); // [{ id: 1, name: 'Jean', email: 'jean@example.com' }]

// Read by ID
const user = repo.findById(1);
console.log(user); // { id: 1, name: 'Jean', email: 'jean@example.com' }

// Delete
repo.delete(1);
```

---

## 📋 API Reference

### Decorators

| Decorator | Target | Description |
|-----------|--------|-------------|
| `@Table(name)` | Class | Maps the class to a database table |
| `@PrimaryKey()` | Property | Marks the property as the primary key |
| `@Column()` | Property | Marks the property as a table column |

### `Repository<T>`

| Method | SQL generated | Description |
|--------|---------------|-------------|
| `findAll()` | `SELECT * FROM table` | Returns all records |
| `findById(id)` | `SELECT * FROM table WHERE pk = ?` | Returns one record or null |
| `save(entity)` | `INSERT INTO table (...) VALUES (...)` | Inserts a new record |
| `delete(id)` | `DELETE FROM table WHERE pk = ?` | Deletes a record by ID |

---

## 🔧 Tech Stack

- **TypeScript** with `experimentalDecorators` and `emitDecoratorMetadata`
- **reflect-metadata** for runtime metadata storage
- **better-sqlite3** for SQLite database access
- **ts-node** for development execution

---

## 📚 What to learn next

After understanding how this works, explore the real ORMs:

- **[TypeORM](https://typeorm.io)** — decorator-based, same pattern as mini-orm but production-ready
- **[Prisma](https://prisma.io)** — schema-first, most popular in new projects
- **[MikroORM](https://mikro-orm.io)** — DDD-friendly, best separation of domain and persistence
- **[Drizzle](https://orm.drizzle.team)** — lightweight, SQL-first, great for edge computing

---

## 📄 License

MIT