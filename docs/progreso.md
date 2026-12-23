# Progreso de SeaStore

La única especificación válida es `docs/SPEC.md`. Aquí solo se apunta qué se ha hecho, qué queda y por qué se decidió cada cosa.

## Estado

**Fase 1:** parte 1 hecha en la rama `parte-1-ventana`, a falta de probarla y aprobarla. Después se une a `main` y sigue la parte 2.

El plan aprobado de las partes 1 a 8 está en [plan-fase-1.md](plan-fase-1.md). Al acabar cada parte se para hasta que esté probada y aprobada.

| Parte | Contenido | Estado |
|---|---|---|
| 0 | Especificación y carpeta | Terminada |
| 1 | Una ventana que se abre | Hecha, sin aprobar |
| 2 | Protecciones automáticas | Pendiente |
| 3 | Estilo y menú | Pendiente |
| 4 | Tienda | Pendiente |
| 5 | Ficha de app y sello | Pendiente |
| 6 | Biblioteca y Descargas | Pendiente |
| 7 | GitHub | Pendiente |
| 8 | Cierre de la fase | Pendiente |

## Decisiones y motivos

| Fecha | Decisión | Motivo |
|---|---|---|
| 2026-12-23 | SeaStore y los programas se publican en la Microsoft Store | Microsoft firma gratis y no aparece SmartScreen. La norma 10.1.5 permite ofrecer otras apps propias solo si están en la Store y se consiguen desde ella. La 10.1.6 exige 20 productos a las tiendas independientes |
| 2026-12-23 | SignPath descartado | Exige licencia libre, una versión ya publicada y reputación |
| 2026-12-23 | Tipo `store` en el catálogo, en lugar de `exe` | Como `web`, SeaStore diría que no funcionan sin internet y no saldrían en la Biblioteca |
| 2026-12-23 | Un solo módulo `apps-windows/` | La Store ya descarga, instala y actualiza |
| 2026-12-23 | En `main` no se exige una aprobación formal | GitHub no deja aprobar los cambios propios. Se exigen las comprobaciones y la fusión se pulsa a mano |
| 2026-12-23 | TypeScript 6.0.3 en vez de 7 | typescript-eslint 8.77 todavía no admite la 7 |
| 2026-12-23 | Código público en una organización gratuita de GitHub | El plan gratuito solo permite proteger `main` y usar Pages en repositorios públicos |

Fuentes: [normas de la Microsoft Store 7.20](https://learn.microsoft.com/en-us/windows/apps/publish/store-policies), [opciones de firma](https://learn.microsoft.com/en-us/windows/apps/package-and-deploy/code-signing-options), [condiciones de SignPath](https://signpath.org/terms.html).

## Prueba técnica: detectar y abrir apps de la Store (2026-12-23)

Hecha con Electron 45.8.2 en desarrollo y la Calculadora de Windows 11.2607.0.0, instalada desde la Store.

| Qué se probó | Resultado |
|---|---|
| `app.getApplicationNameForProtocol('ms-calculator:')` | `"Calculadora"`: la detecta |
| Lo mismo con un protocolo inventado | `""`: no la da por instalada |
| `shell.openExternal('ms-calculator:')` | Abre la Calculadora |
| `app.getApplicationInfoForProtocol` | Da error con apps de la Store: no usarla |

Falta repetirla con SeaStore empaquetada y con la Calculadora desinstalada. El nombre que devuelve Windows está traducido, así que solo sirve para saber si hay algo instalado, no para identificar la app.

## Para `CLAUDE.md` (parte 2)

- No usar `await app.whenReady()` en el nivel superior de `src/main/index.ts`: la app se queda bloqueada sin ventana y sin mostrar ningún error.
- `npm run dev` usa una CSP más abierta que la app compilada, porque la recarga al guardar lo necesita. La estricta se comprueba con `npm run e2e`.

## Pendiente de decidir

- **Antes de la fase 3:** dónde guarda cada app sus datos. Al desinstalar una app de la Store, Windows puede borrar los que guarda en su carpeta privada, y la especificación pide no borrarlos sin preguntar.
- **Fase 4:** comprobar si la Calculadora se puede publicar con visibilidad limitada.
- **Fase 8:** edad de Scratchy SEA según el cuestionario IARC. Puede salir PEGI 12, 16 o 18. Si supera la de SeaStore, hay que pedir confirmación antes de mostrarla.

## Normas del repositorio

- Ni archivos ni commits llevan datos personales, claves o rutas con el nombre de usuario de Windows.
