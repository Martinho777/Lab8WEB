# Lab 8 - Password Strength Meter

Este proyecto fue desarrollado con React, Vite, TypeScript, Vitest y React Testing Library. El objetivo principal del laboratorio fue practicar el flujo de Test Driven Development (TDD), escribiendo primero los tests y después la implementación.

## Instalación

Para instalar las dependencias del proyecto:

```bash
bun install
```

## Correr el proyecto

Para correr el proyecto en modo desarrollo:

```bash
bun run dev
```

Luego se puede abrir el proyecto en el navegador usando la URL que muestra Vite, normalmente:

```bash
http://localhost:5173/
```

## Correr tests

Para ejecutar los tests:

```bash
bun run test
```

## Correr coverage

Para generar el reporte de cobertura:

```bash
bun run test:coverage
```

## Build del proyecto

Para generar el build de producción:

```bash
bun run build
```

## Flujo TDD seguido

Primero configuré el proyecto desde cero usando Vite con React y TypeScript. Después instalé manualmente Vitest, jsdom y React Testing Library para poder hacer pruebas de componentes.

Luego escribí primero los tests de la lógica pura y del componente `PasswordStrengthMeter`, antes de crear la implementación. Al correrlos inicialmente, los tests fallaron porque todavía no existían los archivos de implementación. Ese estado fue guardado en un commit para dejar evidencia de la fase red del ciclo TDD.

Después implementé la función `calculatePasswordStrength` y el componente `PasswordStrengthMeter` hasta que todos los tests pasaron. Finalmente agregué una barra de progreso visual, junto con sus pruebas, para mostrar gráficamente la fortaleza de la contraseña además del texto.

## Funcionalidad

El componente permite escribir una contraseña y muestra en tiempo real su fortaleza:

- `vacía`: cuando no hay contraseña.
- `débil`: cuando tiene menos de 8 caracteres.
- `media`: cuando tiene 8 o más caracteres, pero no tiene números ni símbolos.
- `fuerte`: cuando tiene 8 o más caracteres y al menos un número.
- `muy fuerte`: cuando tiene 8 o más caracteres, al menos un número y al menos un símbolo.

Además del texto, el componente muestra una barra de progreso que representa visualmente la fortaleza:

- `vacía`: 0%
- `débil`: 25%
- `media`: 50%
- `fuerte`: 75%
- `muy fuerte`: 100%

La lógica de cálculo está separada del componente React para mantener mejor organización y facilitar las pruebas unitarias.

## Pruebas realizadas

El proyecto incluye pruebas para:

- Renderizado del input de contraseña.
- Estado inicial `vacía`.
- Contraseñas débiles, medias, fuertes y muy fuertes.
- Edge cases como contraseñas de exactamente 8 caracteres.
- Regreso al estado `vacía` al borrar el input.
- Accesibilidad del input usando label.
- Renderizado de la barra de progreso.
- Actualización de la barra de progreso cuando la contraseña cambia.

## Tecnologías utilizadas

- React
- Vite
- TypeScript
- Vitest
- React Testing Library
- user-event
- jsdom

## Entrega

Para la entrega se debe subir el repositorio a GitHub incluyendo el código fuente, el archivo de lock correspondiente a Bun y este README.

No se debe subir la carpeta `node_modules`.
