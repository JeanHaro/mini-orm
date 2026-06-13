import 'reflect-metadata';

// Exports
// Decoradores
export { Table } from './decorators/table.decorator';
export { PrimaryKey } from './decorators/primary-key.decorator';
export { Column } from './decorators/column.decorator';

// Repositorio
export { Repository } from './repository/repository';

// PRUEBA
// Imports - Decoradores
import { Table } from './decorators/table.decorator';
import { PrimaryKey } from './decorators/primary-key.decorator';
import { Column } from './decorators/column.decorator';

// Imports - Repositorio
import { Repository } from './repository/repository';

// Database
import { getDatabase } from './database/connection';

// Definimos la entidad
@Table('heroes')
class Hero {
    @PrimaryKey()
    id!: number;

    @Column()
    name!: string;

    @Column()
    power!: string;
}

// Creamos la tabla manualmente ( el ORM no hace migrations aún )
const db = getDatabase();
db.prepare(`
    CREATE TABLE IF NOT EXISTS heroes(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        power TEXT NOT NULL
    )    
`).run();

// Probamos el repositorio
const repo = new Repository(Hero);

// INSERT
const hero = { name: 'Flash', power: 'Velocidad' } as Hero;
repo.save(hero);
console.log('Hero guardado');

// SELECT ALL
const heroes = repo.findAll();
console.log('findAll:', heroes);

// SELECT BY ID
const found = repo.findById(1);
console.log('findById:', found);

// DELETE
repo.delete(1);
console.log('Heroe eliminado');
console.log('findAll después del delete', repo.findAll());