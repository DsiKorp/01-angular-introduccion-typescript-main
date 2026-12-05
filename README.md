# Ejercicios introductorios a TypeScript

Ejercicios de la sección 01 del curso de Angular de Fernando Herrera. Se trata de una base de práctica
para asentar los fundamentos de TypeScript antes de entrar en Angular.

El proyecto usa **Vite** únicamente como servidor de desarrollo y empaquetador: no hay código de Angular
todavía. Todo el código de los ejercicios vive en `src/topics/`.

## Requisitos

- Node.js 18 o superior
- npm

## Instalación

```bash
npm install
```

## Ejecución

1. Cambiar en `src/main.ts` el path del ejercicio que se quiera ejecutar (comentar los demás imports):

   ```ts
   import './topics/11-optional-chaining';
   ```

2. Correr el servidor de desarrollo:

   ```bash
   npm run dev
   ```

3. Revisar la salida de cada ejercicio en la **consola del navegador**.

## Comandos disponibles

| Comando             | Descripción                                              |
| ------------------- | -------------------------------------------------------- |
| `npm run dev`       | Levanta el servidor de desarrollo de Vite                 |
| `npm run build`     | Verifica tipos con `tsc` y genera el build de producción |
| `npm run preview`   | Sirve localmente el build de producción                   |
| `npx tsc --noEmit`  | Solo verificación de tipos (feedback rápido)             |

No hay runner de tests ni linter configurados. La verificación se hace con `tsc` y observando la consola del navegador.

## Estructura del proyecto

```
.
├── index.html            # documento base con el div #app
├── src/
│   ├── main.ts           # punto de entrada: importa un tema a la vez
│   ├── style.css         # estilos mínimos del #app
│   └── topics/           # un archivo por ejercicio, numerados en orden de curso
├── package.json
└── tsconfig.json
```

Cada archivo de `src/topics/` es un módulo autónomo que ejecuta su demo al ser importado y escribe los
resultados por `console`. Todos terminan con `export {};` para convertirlos en módulos ES.

## Temas cubiertos

| Archivo                          | Tema                                                                              |
| -------------------------------- | -------------------------------------------------------------------------------- |
| `01-basic-types.ts`              | Tipos primitivos, uniones (`number \| 'FULL'`)                                    |
| `02-object-interface.ts`         | `interface`, propiedades opcionales, `console.table`                              |
| `03-functions.ts`                | Funciones declaradas y flecha, parámetros opcionales y por defecto                |
| `04-homework-types.ts`           | **Tarea**: interfaz `SuperHero` y sus tipos anidados                               |
| `05-basic-destructuring.ts`      | Desestructuración de objetos y arrays, valores por defecto en posiciones         |
| `06-function-destructuring.ts`   | Desestructuración en parámetros, tuplas de retorno, exporta `Product`/`taxCalculation` |
| `07-import-export.ts`            | Importar/exportar entre módulos (consume el tema 06)                              |
| `08-classes.ts`                  | Clases, modificadores de acceso, parámetros del constructor, composición           |
| `09-generics.ts`                 | Funciones genéricas `<T>` con inferencia de tipo                                    |
| `10-decorators.ts`               | Decoradores de clase (requiere `experimentalDecorators`)                          |
| `11-optional-chaining.ts`        | Encadenamiento opcional `?.` y operador de coalescencia `??`                      |

## Notas

- `tsconfig.json` usa `strict`, `noUnusedLocals`, `noUnusedParameters` y `noImplicitReturns`: una variable
  sin usar o un `return` faltante rompen `npm run build`.
- El código comentado en los ejercicios es material de estudio (implementaciones alternativas y notas del
  instructor), no código muerto: no debe eliminarse.
- Los comentarios y las explicaciones están en español; los identificadores, en inglés.
