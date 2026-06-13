export interface IRepository<T> {
    findAll(): T[];
    findById(id: number): T | null;
    save(entity: T): void;
    delete(id: number): void;
}

export type Constructor<T> = new (...args: any[]) => T;

