import 'reflect-metadata';

export const TABLE_KEY = 'orm:table';

export function Table ( tableName: string ) {
    return function ( constructor: Function ) {
        // guarda tableName en la metadata de constructor
        // usando TABLE_KEY como key
        Reflect.defineMetadata(
            TABLE_KEY, 
            tableName, 
            constructor
        );
    }
}