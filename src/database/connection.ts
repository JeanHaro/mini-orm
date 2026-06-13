import Database from 'better-sqlite3';

let instance: Database.Database | null = null;

// Patrón Singleton
export function getDatabase(): Database.Database {
    if ( instance ) return instance;

    instance = new Database('mini-orm.db');

    return instance;
}