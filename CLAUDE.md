# SeaStore

Tienda de apps para Windows. La única especificación válida es `docs/SPEC.md`: si algo la contradice, avisa antes de seguir. Quien lleva el proyecto no es programador: explica paso a paso lo que tenga que hacer.

## Al empezar una sesión

Lee `docs/progreso.md`, `docs/funciones.json` y los últimos commits, y pasa `npm run comprobar` antes de añadir nada.

## Comandos

| Para | Comando |
|---|---|
| Arrancar | `npm run dev` |
| Comprobar todo lo rápido | `npm run comprobar` |
| Una sola prueba | `npx vitest run tests/rutas.test.ts -t "parte del nombre"` |
| Compilar (comprueba antes) | `npm run build` |
| Probar la app real | `npm run e2e` |
| Redibujar las imágenes hechas por código | `npm run dibujos` |

## Decisiones que no se ven en el código

- TypeScript 6 y no 7: typescript-eslint todavía no admite la 7.
- El hook `Stop` y `npm run build` usan `npm run comprobar`. No los desactives ni los rodees: si fallan, el error está en el código.
- `tests/contrastados/` son casos verificados a mano. Si uno falla, está mal el código, no la prueba.
- Las claves de firma van en `~/SeaStore-claves/`, fuera del proyecto. No se leen, igual que `.env`.
- El sello "Cálculos comprobados" solo se activa cuando lo confirma quien lleva el proyecto.
- Ni archivos ni commits llevan datos personales, claves o rutas con el nombre de usuario de Windows.

## Errores en los que ya se ha caído

- `await app.whenReady()` en el nivel superior de `src/main/index.ts` deja la app bloqueada, sin ventana y sin error.
- `npm run dev` usa una CSP más abierta que la app compilada. La estricta solo se comprueba con `npm run e2e`.
- En la lista de módulos de `eslint.config.js`, las carpetas concretas van antes que las que las contienen. Al revés, los límites dejan de saltar sin avisar: si la tocas, comprueba con una importación prohibida que sigue fallando.

## Reglas de trabajo

- Toca solo lo necesario para la tarea, con ediciones puntuales.
- No quites ni simplifiques funciones existentes sin preguntar.
- Si ves otro problema fuera de la tarea, anótalo y avisa. No lo arregles por tu cuenta.
- Una rama por tarea y commits pequeños.
- Al terminar, revisa el `git diff` en busca de cambios no buscados.
- En `docs/funciones.json`, `verificada` pasa a `true` solo tras comprobarlo de verdad en la app. No se borran ni se reescriben entradas sin preguntar.
