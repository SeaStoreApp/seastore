# SeaStore · Plan de la fase 1 (base y diseño)

Plan aprobado el 23-12-2026. La única especificación válida es `docs/SPEC.md`; si algo de aquí la contradice, manda ella. La parte 0 está terminada, así que este documento recoge las partes 1 a 8.

## Contexto

La fase 1 construye los cimientos: una app de Windows con las cuatro secciones navegables y datos inventados, y unas protecciones que impiden estropear algo sin darse cuenta. En esta fase no se instala ni se publica ninguna app.

La divido en **9 partes pequeñas (0 a 8)**. Al acabar cada una paro, te digo cómo probarla y no sigo hasta que me digas que está bien.

## Lo que has decidido

| Tema | Decisión |
|---|---|
| Distribución | SeaStore y tus `.exe`, por Microsoft Store |
| Código | Público |
| GitHub | Organización gratuita con nombre de marca, creada desde tu cuenta, en la última parte |
| Plugins | Solo `frontend-design`, `context7` y `security-guidance` |
| Especificación | Una sola válida, `docs/SPEC.md`, sin datos personales y con los 7 cambios dentro |
| Original | `PROMPT_UNICO_SEASTORE.md` se queda en tu PC y nunca entra en Git |

## Respuestas que pide el apartado 6.1

**¿Admite la Microsoft Store a SeaStore?** Sí, si cada app tuya que ofrezca para instalar está también en la Store y se consigue desde ella (norma 10.1.5). Como tienda que descarga por su cuenta, no: la norma 10.1.6 exige al menos 20 productos. La decisión final la toma Microsoft al revisarla.

**¿Qué cumple cada proyecto para SignPath?**

| Proyecto | Situación |
|---|---|
| SeaStore, Calculadora | Código público, pero faltan licencia libre, versión ya publicada y reputación |
| Scratchy SEA, Asistente SEA | No, si su código es privado |
| Canalizaciones, REBT Suite, Planner SEA | No la necesitan: son webs |

**Ruta recomendada:** Microsoft Store en formato MSIX para SeaStore, Calculadora, Scratchy y Asistente. Microsoft firma gratis y se encarga de las actualizaciones. No usaremos SignPath ni `electron-updater`.

Fuentes: [normas de la Store, versión 7.20](https://learn.microsoft.com/en-us/windows/apps/publish/store-policies), [firma](https://learn.microsoft.com/en-us/windows/apps/package-and-deploy/code-signing-options), [SignPath](https://signpath.org/terms.html).

### ¿Afectan las normas a las webs enlazadas?

**Se pueden enlazar, pero su contenido cuenta.** No he encontrado ninguna norma que prohíba abrir tus webs en el navegador. Que la 10.1.5 no les afecte es mi interpretación: habla de conseguir "productos", y una web no se instala.

| [Norma](https://learn.microsoft.com/en-us/windows/apps/publish/store-policies) | Qué supone |
|---|---|
| Apartado 11 (contenido) | Considera contenido de la app también aquello a lo que se conecta. Lo prudente es que Canalizaciones y REBT Suite cumplan las mismas reglas |
| 11.11.3 (edades) | Si una web fuera para más edad que SeaStore, habría que pedir confirmación antes de abrirla. No parece el caso de ninguna |
| 10.1.1 (exactitud) | La ficha debe decir claramente que es una web, que se abre en el navegador y que necesita internet |

Planner SEA no enlaza a nada, así que no le afecta.

### ¿Afectan a los rascas y cofres de Scratchy SEA?

**Se puede publicar, pero lo más delicado es la edad.** Aún no he visto el juego, así que lo confirmaré en la fase 8.

| Norma | Qué supone |
|---|---|
| [11.14, apuestas](https://learn.microsoft.com/en-us/windows/apps/publish/store-policies) | No se aplica si, como dices, no hay dinero real y los premios no se pueden cambiar por nada de valor |
| 10.8.4, cajas de premios | Obliga a enseñar la probabilidad de cada premio antes de comprar. No aclara si cuenta la moneda ficticia. Propongo publicarlas en su página de la Store, que la norma admite, sin tocar el juego |
| 11.11.1, edad | Obliga a rellenar el cuestionario IARC. De ahí sale la edad oficial, no la elegimos nosotros |
| 11.1, imágenes y textos de la ficha | Deben ser aptos para PEGI 12 o menos, aunque el juego tenga una edad mayor |
| 11.11.3 y 11.13 | Si Scratchy sale con más edad que SeaStore, SeaStore tendrá que pedir confirmación antes de mostrarlo u ofrecerlo |
| 11.2 y 11.4 | Los personajes necesitan los permisos correspondientes y no pueden ofender a nadie |

**Qué edad puede salir**, según [los criterios de PEGI](https://pegi.info/what-do-the-labels-mean):
- PEGI 12 si solo hay referencias claras al juego de azar.
- PEGI 16 por defecto si hay objetos aleatorios de pago. Incluye los que se compran con moneda del juego, cuando esa moneda se puede comprar con dinero real.
- PEGI 18 si se considera que simula juegos propios de casinos o salas de juego.

Otros países pueden ser más estrictos: en Australia, simular apuestas supone [18 años](https://globalratings.com/ratings-definitions/). **Cuenta con que pueda salir PEGI 18.** Si ocurre, decidirás si se publica así.

**Efecto en la fase 1:** la ficha tendrá sitio para la edad recomendada. La confirmación por edad se hará en la fase 8, solo si hace falta.

## Las partes

En cada una: rama propia, prueba automática si hay lógica, commit pequeño y, con tu visto bueno, se une a `main`. Ningún archivo ni commit llevará datos personales ni rutas con tu nombre de usuario de Windows.

### Parte 1 · Una ventana que se abre
- **Hago:** proyecto con Electron, React y TypeScript estricto. `src/main/index.ts`, `src/preload/index.ts`, `src/renderer/`, `electron.vite.config.ts`. Seguridad desde el principio: `contextIsolation`, `sandbox`, sin `nodeIntegration`, CSP estricta, páginas servidas con protocolo propio y navegación externa bloqueada.
- **Prueba técnica:** compruebo si SeaStore puede detectar y abrir otra app de la Store usando la Calculadora de Windows, que ya viene así. Si falla, paro y te lo cuento, porque la Biblioteca depende de ello.
- **Lo pruebas:** `npm run dev` abre una ventana con el nombre SeaStore.

### Parte 2 · Las protecciones
- **Hago:** `npm run comprobar` (tipos, lint, límites y pruebas, a la vez para que sea rápido), reglas de ESLint, hook `Stop` en `.claude/hooks/comprobar.mjs`, permisos en `.claude/settings.json`, `CLAUDE.md` y `docs/funciones.json`.
- **Lo pruebas:** provoco delante de ti tres fallos (un tipo mal, un módulo que se salta su límite y una prueba rota). Ves que se bloquean y los deshago.
- **Límites reales:** Claude Code deja terminar el turno tras 8 bloqueos seguidos. El permiso `deny` frena la lectura directa de `.env`, pero no la que hiciera un programa. La carpeta de claves estará fuera del proyecto.

### Parte 3 · El estilo y el menú
- **Hago:** `tema/` (colores, letras incluidas en la app, medidas), `textos/es.json`, botones y marcos de píxel en `componentes/`, menú lateral.
- **Lo pruebas:** te mueves por Tienda, Biblioteca y Descargas, aún vacías, con ratón y solo con teclado, y miras que `á é í ó ú ü ñ ¿ ¡` se vean bien. **Es el momento de decir si te gusta el estilo**, antes de hacer el resto.

### Parte 4 · La Tienda
- **Hago:** app destacada rotativa, categorías, buscador, tarjetas y olas suaves. Los datos inventados están en `src/main/catalogo/` y llegan por el IPC, así en la fase 4 se cambia el origen sin tocar pantallas. Imágenes provisionales con nombres y tamaños finales.
- **Lo pruebas:** buscas "electrica" sin tilde y aparece la Calculadora. Con un comando que te daré ves los estados vacío, cargando, sin conexión y error.

### Parte 5 · La ficha de app y el sello
- **Hago:** una sola plantilla: cabecera con su color, hueco del vídeo, capturas, funciones, novedades, tipo de app, internet, edad recomendada y botón siempre visible. Los botones avisan de que aún no funcionan.
- **Sello:** solo en una app ficticia llamada "App de ejemplo". Ninguna app tuya lo llevará sin tu confirmación.
- **Lo pruebas:** abres tres fichas (una de la Store, una web y una próximamente, que no tiene botón) y pulsas el sello.

### Parte 6 · Biblioteca y Descargas
- **Hago:** lista lateral de apps instaladas (inventadas) con Abrir, y la sección Descargas como la describe el apartado 5 de `docs/SPEC.md`.
- **Lo pruebas:** recorres las cuatro secciones seguidas: Tienda, Ficha, Biblioteca y Descargas.

### Parte 7 · GitHub
- **Comprobado:** el plan gratuito de organizaciones permite [proteger `main` con reglas](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets) y [usar Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) en repositorios públicos. [GitHub Actions](https://docs.github.com/en/billing/concepts/product-billing/github-actions) también es gratis en ellos.
- **Haces tú, paso a paso conmigo:** elegir el nombre (miramos antes que esté libre en GitHub y en la Store), crear la organización y el repositorio `seastore`, y activar las reglas de `main`, sin excepciones para administradores.
- **Hago:** `.github/workflows/comprobar.yml` y, antes de subir nada, una búsqueda en todo el historial de claves, datos personales y del original. Cada `git push` te pedirá permiso.
- **Lo pruebas:** subimos un cambio roto a propósito y ves que GitHub no deja fusionarlo.

### Parte 8 · Cierre de la fase
- **Hago:** `/simplify`, revisión con un subagente contra `docs/SPEC.md`, capturas a 1280×720 y 1920×1080, `funciones.json` y `progreso.md` al día, y la entrega del apartado 10.

## Versiones (consultadas en npm el 23-12-2026)

Electron 45.8.2, electron-vite 6.0.0, Vite 8.4.5, React 19.3.1, ESLint 10.17.0, eslint-plugin-boundaries 7.4.5, Vitest 5.1.2, Playwright 1.66.1.

**TypeScript 6.0.3, no la 7.1.2:** typescript-eslint, que hace funcionar las reglas, aún no admite la 7. Motion, electron-builder y la validación del catálogo se añaden cuando se usen, no ahora.

## Riesgos

| Riesgo | Qué hago |
|---|---|
| Microsoft rechaza SeaStore | Publicar primero la Calculadora. Tus apps en la Store funcionan aunque SeaStore no entre |
| La detección falla con SeaStore empaquetada | La parte 1 solo lo prueba en desarrollo. Lo repito con el primer paquete |
| Desinstalar una app de la Store puede borrar sus datos | Choca con tu apartado 5. Se decide antes de la fase 3 dónde guarda cada app sus datos |
| Scratchy SEA sale con PEGI 16 o 18 | Se sabrá con el cuestionario IARC en la fase 8. El resto del proyecto no depende de ello |
| El PC de desarrollo no sirve como "Windows limpio" | Hará falta otro equipo o una máquina virtual para las pruebas de instalación |

## Comprobación final

1. `npm run comprobar` y `npm run e2e` en verde. `e2e` abre la app real y la recorre como una persona.
2. Navegas por las cuatro secciones con ratón y con teclado.
3. Un fallo provocado queda bloqueado en tu PC y en GitHub.
4. `docs/SPEC.md` solo se diferencia del original en lo que aprobaste en la parte 0, y `PROMPT_UNICO_SEASTORE.md` no aparece en ningún commit de todo el historial.
5. No hay datos personales ni claves en los archivos, los commits ni el autor de los commits, salvo el nombre público que elijas.

## Notas técnicas para no repetir la investigación

Añadidas después de aprobar el plan. El enlace indica la fuente; lo que no lleva enlace es criterio propio.

**Parte 1**
- Con `sandbox` activo, el preload tiene que ir empaquetado entero: `build.externalizeDeps: false` en `electron.vite.config.ts` ([electron-vite](https://github.com/alex8088/electron-vite-docs/blob/master/packages/en-US/docs/guide/dependency-handling.md)).
- Las páginas se sirven con `protocol.handle` y un esquema propio, rechazando rutas que salgan de la carpeta. En cada mensaje IPC se valida `event.senderFrame.origin`, y la navegación se frena con `will-navigate` y `setWindowOpenHandler` ([Electron](https://github.com/electron/electron/blob/main/docs/tutorial/security.md)).
- Para la prueba técnica: `app.getApplicationNameForProtocol(url)` devuelve una cadena vacía si ninguna app abre ese protocolo ([Electron](https://www.electronjs.org/docs/latest/api/app)). La documentación no aclara si funciona con apps de la Store. Hay que probar un protocolo que exista y otro inventado.
- Página de una app en la Store: `ms-windows-store://pdp/?ProductId=...`. Descargas y actualizaciones: `ms-windows-store://downloadsandupdates` ([Microsoft](https://learn.microsoft.com/en-us/windows/apps/develop/launch/launch-store-app)).

**Parte 2**
- En Windows, el hook se declara con `"command": "node"` y la ruta del script en `args`. Para bloquear, el script termina con código 2 y escribe el motivo en stderr ([hooks](https://code.claude.com/docs/en/hooks)).
- El script no debe dejar pasar el turno cuando `stop_hook_active` es `true`: un segundo fallo se colaría. El tope de 8 bloqueos ya evita un bucle sin fin.
- Las reglas de permisos se escriben para las dos consolas: `Bash(git push *)` y `PowerShell(git push *)`. Para las pruebas verificadas a mano, `Edit(**/tests/contrastados/**)`. Para las claves, `Read(./.env)`, `Read(./.env.*)` y la carpeta de claves ([permisos](https://code.claude.com/docs/en/permissions)).

**Parte 7**
- GitHub no deja que el autor apruebe su propio cambio, así que las reglas de `main` exigen un pull request y las comprobaciones en verde, pero cero aprobaciones ([GitHub](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/approving-a-pull-request-with-required-reviews)).

**Plugins**
- Los tres permitidos están en el catálogo oficial de Anthropic: `frontend-design` y `security-guidance`, de Anthropic, y `context7`, de Upstash. Context7 también sirve como conector, sin instalar el plugin.
