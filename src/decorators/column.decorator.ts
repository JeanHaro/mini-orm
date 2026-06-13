import 'reflect-metadata';

export const COLUMNS_KEY = 'orm:columns';

export function Column() {
    return function ( target: any, propertyKey: string ) {
        // Lee las columnas existentes
        const columns: string[] = Reflect.getMetadata(
            COLUMNS_KEY,
            target.constructor
        ) ?? []; // Si n oexiste arranca con array vacio

        // Agregamos la nueva columna
        columns.push(propertyKey);

        // Guardamos el array actualizado
        Reflect.defineMetadata(
            COLUMNS_KEY,
            columns,
            target.constructor
        );
    }
}