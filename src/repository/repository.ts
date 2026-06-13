import 'reflect-metadata';

// Data
import { getDatabase } from '../database/connection';

// Decoradores
// Keys
import { TABLE_KEY } from '../decorators/table.decorator';
import { PRIMARY_KEY_KEY } from '../decorators/primary-key.decorator';
import { COLUMNS_KEY } from '../decorators/column.decorator';

//  Tipos
import { IRepository, Constructor } from './types';

export class Repository<T> implements IRepository<T> {
    private tableName: string;
    private primaryKey: string;
    private columns: string[];

    // Obtenemos la instancia
    private db = getDatabase();

    constructor ( private Entity: Constructor<T> ) {
        // Lee la metadata guardada por los decoradores
        this.tableName = Reflect.getMetadata(TABLE_KEY, Entity);
        this.primaryKey = Reflect.getMetadata(PRIMARY_KEY_KEY, Entity);
        this.columns = Reflect.getMetadata(COLUMNS_KEY, Entity) ?? [];
    }

    findAll(): T[] {
        return this.db.prepare(
            `SELECT * FROM ${this.tableName}`
        ).all() as T[];
    }

    // Se da el id en el .get()
    findById (id: number): T | null {
        return this.db.prepare(
            `SELECT * FROM ${this.tableName} WHERE ${this.primaryKey} = ?`
        ).get(id) as T | null;
    }

    save (entity: T): void {
        const columnNames = this.columns.join(', ');
        const placeholders = this.columns.map( () => '?' ).join(', '); // En values se pondra ? ? a cada valor de cada columna para luego darle los valores en el run()
        const values = this.columns.map( col => ( entity as any )[col] );

        this.db.prepare(
            `INSERT INTO ${this.tableName} (${columnNames}) VALUES (${placeholders})`
        ).run(...values);
    }

    // Se le da el id en el .run()
    delete (id: number): void {
        this.db.prepare(
            `DELETE FROM ${this.tableName} WHERE ${this.primaryKey} = ?`
        ).run(id);
    }
}