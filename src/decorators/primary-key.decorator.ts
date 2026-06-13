import 'reflect-metadata';

export const PRIMARY_KEY_KEY = 'orm:primaryKey';

export function PrimaryKey() {
    return function ( target: any, propertyKey: string ) {
        // guarda propertyKey en la metadata de target.constructor
        // usando PRIMARY_KEY_KEY como key
        Reflect.defineMetadata(
            PRIMARY_KEY_KEY,
            propertyKey,
            target.constructor
        )
    }
}