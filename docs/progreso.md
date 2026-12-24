# Progreso de SeaStore

La única especificación válida es `docs/SPEC.md`. Aquí solo se apunta qué se ha hecho, qué queda y por qué se decidió cada cosa.

## Estado

**Fase 1:** terminada y con todas sus funciones verificadas.

**Fase 2, las imágenes:** terminada. Todas sus funciones están verificadas, salvo `imagenes-cupo`, aparcada con Cloudflare.

**Fase 3, la Calculadora eléctrica:** terminada, con sus 28 funciones verificadas en [su propio repositorio](https://github.com/SeaStoreApp/calculadora-electrica). Está en la Microsoft Store en privado.

**Fase 4, el catálogo y la Microsoft Store:** en marcha. El plan aprobado está en [plan-fase-4.md](plan-fase-4.md). Al acabar cada parte se para hasta que esté probada y aprobada.

| Parte | Contenido | Estado |
|---|---|---|
| 1 | El catálogo en `seastore-catalogo`, validado y publicado | Terminada |
| 2 | La firma | Pendiente |
| 3 | SeaStore lee el catálogo | Pendiente |
| 4 | Obtener, detectar y abrir la Calculadora | Pendiente |
| 5 | Las skills | Pendiente |
| 6 | Cierre | Pendiente |

**Fase 5:** repartida entre la 4, la 8 y la 10.

**Fase 2, por partes:**

| Parte | Contenido | Estado |
|---|---|---|
| 1 | Muestra: icono y portada de la Calculadora | Aprobada el 2026-12-23 |
| 2a | Canalizaciones y REBT Suite | Aprobada el 2026-12-23 |
| 2b | Asistente SEA y Planner SEA | Aprobada el 2026-12-23 |
| 2c | Scratchy SEA y hoja con los seis iconos | Aprobada el 2026-12-23 |
| 3 | Animaciones del cofre y de las burbujas | Aprobada el 2026-12-23 |

El plan aprobado de las partes 1 a 8 de la fase 1 está en [plan-fase-1.md](plan-fase-1.md). Al acabar cada parte se para hasta que esté probada y aprobada.

| Parte | Contenido | Estado |
|---|---|---|
| 0 | Especificación y carpeta | Terminada |
| 1 | Una ventana que se abre | Terminada |
| 2 | Protecciones automáticas | Terminada |
| 3 | Estilo y menú | Terminada |
| 4 | Tienda | Terminada |
| 5 | Ficha de app y sello | Terminada |
| 6 | Biblioteca y Descargas | Terminada |
| 7 | GitHub | Terminada |
| 8 | Cierre de la fase | Terminada |

## Decisiones y motivos

| Fecha | Decisión | Motivo |
|---|---|---|
| 2026-12-23 | SeaStore y los programas se publican en la Microsoft Store | Microsoft firma gratis y no aparece SmartScreen. La norma 10.1.5 permite ofrecer otras apps propias solo si están en la Store y se consiguen desde ella. La 10.1.6 exige 20 productos a las tiendas independientes |
| 2026-12-23 | SignPath descartado | Exige licencia libre, una versión ya publicada y reputación |
| 2026-12-23 | Tipo `store` en el catálogo, en lugar de `exe` | Como `web`, SeaStore diría que no funcionan sin internet y no saldrían en la Biblioteca |
| 2026-12-23 | Un solo módulo `apps-windows/` | La Store ya descarga, instala y actualiza |
| 2026-12-23 | En `main` no se exige una aprobación formal | GitHub no deja aprobar los cambios propios. Se exigen las comprobaciones y la fusión se pulsa a mano |
| 2026-12-23 | TypeScript 6.0.3 en vez de 7 | typescript-eslint 8.77 todavía no admite la 7 |
| 2026-12-23 | `npm run build` pasa antes `npm run comprobar` | La especificación pide que saltarse un límite haga fallar la compilación |
| 2026-12-23 | La carpeta de claves será `~/SeaStore-claves/` | Tiene que estar fuera del proyecto y con un nombre fijo para poder bloquear su lectura. Todavía no existe: se crea en la fase 4 |
| 2026-12-23 | Letra Jersey en vez de Pixelify Sans, aprobada | Pixelify Sans tiene todas las tildes y la ñ, pero su «B» parece una «G» y se lee mal en «Biblioteca». Jersey es igual de libre (OFL) |
| 2026-12-23 | Todo el dibujo se mide en píxeles propios (`--pixel`) | Con Windows al 125 %, 2 px serían 2,5 de la pantalla y el pixel art saldría irregular. `tema/pixel.ts` lo ajusta |
| 2026-12-23 | Sin barra de título de Windows: sus botones flotan sobre la app | Una franja gris o blanca encima rompía el estilo |
| 2026-12-23 | La animación del mar se pinta en dos lienzos pequeños, sin la librería Motion | Un píxel del lienzo es un píxel del dibujo, así que nada queda entre dos píxeles. Motion, que pide la especificación para la interfaz, mueve elementos de la página y no fotogramas |
| 2026-12-23 | La Tienda usa el mar ya aprobado, sin las tres capas de fondo de la especificación | Se pidió no tocar el fondo. Detrás de las tarjetas va sin el puesto y atenuado, para que no compita con ellas |
| 2026-12-23 | La destacada rota entre todas las apps publicadas | El catálogo de la especificación no tiene ningún campo para elegir destacadas |
| 2026-12-23 | Buscar mira siempre en todas las categorías | Buscando dentro de una, una app de otra parecería no existir |
| 2026-12-23 | Elegir una categoría borra la búsqueda | Combinadas, podía parecer que una app no existe. Lo decidió quien lleva el proyecto |
| 2026-12-23 | El catálogo tiene un campo nuevo, `paraQuien` | Se pidió que la ficha diga enseguida para quién es la app. Añadido al apartado 4 de la especificación con el visto bueno de quien lleva el proyecto |
| 2026-12-23 | La Tienda se esconde en vez de cerrarse al abrir una ficha | Así conserva la posición, la búsqueda y la categoría. También al volver de la Biblioteca o de Descargas |
| 2026-12-23 | El botón de la ficha va arriba, en la línea del título, que no se desplaza | Está siempre a la vista y no tapa el contenido |
| 2026-12-23 | La Biblioteca se pide aparte del catálogo | Así funciona sin internet: abrir lo instalado no depende de él |
| 2026-12-23 | En la Biblioteca solo salen apps de la Store | Una web no se instala, así que no hay nada que detectar |
| 2026-12-23 | Detrás de la Biblioteca y de Descargas llenas, el fondo va atenuado y sin el pulpo ni la grúa | Lo mismo que se decidió en la Tienda con el puesto: entre los paneles asomaban trozos sueltos |
| 2026-12-23 | Código público en una organización gratuita de GitHub | El plan gratuito solo permite proteger `main` y usar Pages en repositorios públicos |
| 2026-12-23 | La organización se llama `SeaStoreApp` | `SeaStore` ya estaba cogido en GitHub. La app se sigue llamando SeaStore |
| 2026-12-23 | El repositorio no lleva licencia | Se puede ver el código, pero no se da permiso para usarlo |
| 2026-12-23 | Se publican el nombre del autor de los commits y los documentos de `docs/` | Aprobado antes de subir nada, tras revisar todo el historial |
| 2026-12-23 | Las imágenes se dibujan por código y no con Cloudflare, que queda aparcado | Lo decidió quien lleva el proyecto, por la calidad del pulpo, la boya y el logo |
| 2026-12-23 | El logo se queda en 32×32 y la Tienda, con su mar de la fase 1 | Ya estaban aprobados. La especificación pedía un logo de 64×64 y un fondo nuevo de tres capas |
| 2026-12-24 | El apartado 8.1 y las 15 funciones de la fase 3 pasan al repositorio de la Calculadora | Cada requisito tiene un solo sitio válido. La tabla aprobada está en su `docs/traslado.md` |
| 2026-12-24 | La Calculadora copia la base de SeaStore en vez de compartirla | Un cambio hecho para la Tienda no puede alterar la Calculadora. Un fallo en lo copiado se arregla en los dos sitios. Se revisa en la fase 7, con Canalizaciones |
| 2026-12-24 | La fase 5 se reparte entre la 4, la 8 y la 10 | De instalar y actualizar se encarga la Microsoft Store |
| 2026-12-24 | SeaStore no se hace pública sin haber probado una actualización real a la 1.0.1 | La Calculadora 1.0.1 se envía cuando haya un cambio que publicar, así que la prueba queda para la fase 10 |
| 2026-12-24 | La Calculadora sigue privada hasta que SeaStore sea pública, en la fase 10 | Hacerla pública no tiene vuelta atrás |
| 2026-12-24 | En el primer catálogo solo está publicada la Calculadora | Las otras cinco no existen o no se han revisado. Pasan a `publicada` en sus fases |
| 2026-12-24 | Los programas de la clave solo usan lo que trae Node, y los revisa un subagente antes de usarlos | Una librería ajena podría leer la clave o la contraseña |
| 2026-12-24 | El primer catálogo real no se firma hasta dar por buena una copia de la clave en un USB | Sin copia, perder el archivo obligaría a sacar otra versión de SeaStore |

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

## Prueba técnica: la página privada de la Calculadora (2026-12-24)

`ms-windows-store://pdp/?ProductId=9PMT6SQSNJX4`, abierta desde Windows, enseña la página de la Calculadora aunque sea privada. La cuenta del portátil está en el grupo que puede verla. Falta abrirla desde SeaStore (parte 4) y desde una cuenta que no esté en el grupo.

El nombre de paquete que le da la Store lleva el de su autor: no se escribe en ningún repositorio.

## Límites de las protecciones (parte 2)

- El hook deja terminar el turno tras 8 bloqueos seguidos: es un tope de Claude Code.
- El permiso `deny` frena la lectura directa de `.env` y `cat .env`, pero no la que hiciera un programa.
- El permiso `ask` reconoce `git push` y `git -C carpeta push`. Un script que lo lanzara por dentro no preguntaría.
- Las pruebas pueden importar archivos internos de un módulo: los límites se aplican a `src/`.

## Estilo (parte 3)

- **Idea:** la app es un corte del mar. La Tienda está en la superficie, la Biblioteca a media agua y Descargas en el fondo. Una campana de buceo baja hasta la sección elegida.
- **Imágenes:** las dibuja `npm run dibujos` desde `herramientas/dibujos/`. Aprobadas.
- **Regla del CSS:** fuera de `tema/`, los colores, letras y medidas sueltos dan error. La prueba `tests/limites-css.test.ts` vigila que la regla siga saltando.
- **Movimiento:** está en `src/renderer/animacion/`. Las velocidades e intensidades se cambian solo en `ajustes.ts`. Sin movimiento, cada escena es idéntica al dibujo aprobado.
- **La campana la mueve la animación**, no el CSS: así la cuerda nunca se separa de ella.
- **Se para** con la ventana minimizada, oculta o tapada del todo. Comprobado en la app real. Playwright finge que la ventana siempre se ve, así que su prueba imita el aviso.
- **Consumo** en un i5-1135G7 con gráfica Iris Xe, a 15 dibujos por segundo. Es la parte del total del equipo:

| Situación | Procesador | Gráfica |
|---|---|---|
| Antes de animar | 0,0-0,2 % | 0 % |
| Animada, a 1280×720 | 1,6-1,9 % | 1,6-2,2 % |
| Animada, a pantalla completa (1920×1080) | 1,8-2,0 % | 2,7-3,1 % |
| Con las animaciones reducidas | 0,05 % | 0 % |

- **La opción de Windows que reduce las animaciones** para el mar. Lo comprobó quien lleva el proyecto el 2026-12-23, activándola de verdad.

## Tienda (parte 4)

- **Datos:** son inventados y están en `src/main/catalogo/datos.ts`. Llegan a la interfaz por el IPC, así que en la fase 4 solo cambia su origen. Los resúmenes de las apps son un borrador por revisar.
- **Ver cada estado:** `npm run estado vacio`, `cargando`, `sin-conexion` o `error`. No funciona en la app empaquetada.
- **Destacada:** cambia cada 9 segundos (`ESPERA`, en `Destacadas.tsx`). Con las animaciones reducidas no cambia sola.
- **Cambio de app destacada:** suben burbujas, lo tapan todo un instante y descubren la siguiente, en menos de un segundo. Se eligió el 2026-12-23 entre tres. El tiempo está en `usarRelevo.ts` y el dibujo en `herramientas/dibujos/burbujas.mjs`. Si se pulsa otra vez a mitad, el efecto sigue y descubre la última pedida.
- **Imágenes de las apps:** las dibuja `npm run dibujos` en `src/renderer/public/apps/`. Son bocetos rotulados hasta que tienen su dibujo definitivo (fase 2).
- **Portadas:** la Tienda las recorta por arriba y por abajo. Lo importante tiene que caber entre las columnas 262 y 418 y las filas 65 a 205.
- **Cortes por tamaño:** los `@container` nuevos van en `rem`, que son ocho píxeles del dibujo. En píxeles fijos se descolocaban con Windows al 125 %.
- **Falta comprobar:** la app con un lector de pantalla.

## Ficha de app y sello (parte 5)

- **Una sola plantilla**, en `src/renderer/funciones/ficha-app/`. Se rellena con `src/main/catalogo/datos.ts`, y lo que una app no tenga no aparece.
- **Los textos son un borrador** por revisar: para quién es, descripción, funciones, versiones y fechas. También cuáles necesitan internet.
- **Cabecera:** el icono de la app está sobre el horizonte y su color se refleja en el agua. El dibujo está en `animacion/horizonte.ts` y sus velocidades, en `ajustes.ts`.
- **Capturas y portadas:** son bocetos rotulados que dibuja `npm run dibujos`. Las capturas finales son de 1280×720 y se llaman `captura-1.png`, `captura-2.png`…
- **Vídeo:** solo la portada. `ID_DEL_VIDEO` es un hueco y no hay nada conectado con YouTube.
- **App de ejemplo:** es inventada y la única con el sello. Sale en la Tienda y en la rotación de destacadas, así que hay que quitarla antes de publicar. Si otra app lleva el sello, falla `tests/catalogo.test.ts`.
- **El sello vale para una sola versión:** si la app cambia de versión, desaparece solo.
- **Adelantado de la fase 6:** la galería de capturas y la cabecera animada. En `funciones.json` siguen sin verificar hasta entonces.
- **Falta comprobar:** la ficha con un lector de pantalla.

## Biblioteca y Descargas (parte 6)

- **Datos:** las apps instaladas son inventadas. Salen de `src/main/apps-windows/`: por defecto, las de la Store ya publicadas del catálogo. Las de relleno están en su `datos.ts` y se quitan en la fase 4.
- **Ver cada estado:** `npm run estado` con `biblioteca-0`, `biblioteca-1`, `biblioteca-6`, `biblioteca-40`, `biblioteca-cargando` o `biblioteca-error`. Cambian a la vez la Biblioteca y Descargas. Con `sin-store`, la Microsoft Store no se abre.
- **Buscador:** aparece a partir de seis apps (`BUSCADOR_DESDE`, en `Biblioteca.tsx`) y mira solo el nombre.
- **Teclado:** la lista es una sola parada del tabulador. Dentro se elige con las flechas, Inicio y Fin.
- **Al volver** de una ficha o de otra sección, siguen la app elegida, la búsqueda y la posición.
- **Nombres largos:** se ven enteros, en varias líneas. Las palabras de quince letras o más se parten entre sílabas y con guion (`conGuiones`, en `textos/`).
- **Botón de la Microsoft Store:** funciona de verdad, también en desarrollo. «Abrir» todavía no: solo avisa.
- **Movido a `componentes/`** sin cambiar su aspecto, para no repetirlo: el botón con aviso, los dibujos de estado y la lista de novedades. Comparadas las capturas de antes y después, la Tienda y las fichas salen idénticas.
- **Por decidir en la fase 4:** la ficha de una app instalada sigue diciendo «Obtener en Microsoft Store». Pasará a «Abrir» cuando SeaStore detecte lo instalado.
- **Falta comprobar:** la app con un lector de pantalla, el botón de la Microsoft Store en la versión instalada y el aviso en un ordenador que de verdad no la tenga.

## GitHub (parte 7)

- **Repositorio:** [SeaStoreApp/seastore](https://github.com/SeaStoreApp/seastore), público. Solo se suben `main` y la rama de cada tarea.
- **Comprobaciones:** `.github/workflows/comprobar.yml` pasa en un Windows limpio lo mismo que `npm run e2e`. Tarda unos dos minutos.
- **Para cambiar `main`:** rama, propuesta (pull request), «Comprobaciones» en verde y unirla a mano. Ya no se puede subir nada directamente, tampoco siendo administrador.
- **Al unir desde la web,** GitHub firma con el nombre y el correo del perfil, no con los del proyecto. El perfil tiene que llevar solo el nombre público y el correo oculto.
- **La regla** se llama «Proteger main» y está en Settings → Rules → Rulesets. Pide que la rama esté al día con `main`, así que a veces hay que pulsar «Update branch» antes de unir.
- **Probado** con un cambio roto a propósito: el botón de unir quedó desactivado. Se cerró sin unir y se borró su rama.
- **El Windows de GitHub** trae las animaciones apagadas, una pantalla de 1024 de ancho y ninguna Microsoft Store. Las pruebas no deben dar por hecho lo contrario.
- **Visto de paso, sin tocar:** en ventanas estrechas, al final de la lista de la Biblioteca se recortan 0,7 píxeles del borde de la última app. No se aprecia.

## Cierre de la fase 1 (parte 8)

- **Simplificado sin cambiar nada a la vista:** se comparan 86 capturas, 43 pantallas y estados a 1280×720 y a 1920×1080. Todas son idénticas, píxel a píxel, a las de antes de la parte 8.
- **Accesibilidad:** medido el contraste de 414 textos sobre su fondo real; todos superan el mínimo (4,5 a 1, o 3 a 1 en letra grande). Con el teclado se llega a todo, y el foco vuelve a su sitio al cerrar un diálogo o una ficha.
- **Protecciones:** provocado un fallo de cada clase en una copia. Todos se detectan, y el hook `Stop` bloquea.

Una revisión independiente encontró doce posibles fallos. Corregidos, con su prueba:

| Fallo | Arreglo |
|---|---|
| Con Windows al 125 % y la ventana pequeña, en la Biblioteca «Abrir» quedaba fuera de la pantalla | En esa cabecera tan estrecha se quita el dibujo y los botones caben |
| En pantallas pequeñas o muy ampliadas, la ventana no cabía | La medida mínima se limita a la pantalla (`src/main/medidas.ts`) |
| Al pasar de app destacada con las flechas desde «Ver la app», se perdía el foco | Pasa al botón de la app nueva |
| Un aviso viejo de «Abrir» reaparecía al volver a la Biblioteca | Se borra al salir |
| Un doble clic en el sello podía abrirlo y cerrarlo | El segundo clic no cuenta |
| Los temas de contraste de Windows borraban iconos y bordes | La app conserva siempre sus colores |
| El lint dejaba pasar textos en `titulo`, `texto`, `etiqueta` y `aviso`, estilos sueltos en `style` y archivos de otro módulo en el CSS | Ahora dan error. `tests/limites.test.ts` vigila también las importaciones y su orden |

Descartados tras comprobarlos: el permiso de PowerShell ya cubre `git -c`, porque ahí no se distinguen mayúsculas, y los tres plugins de la especificación están activos.

**Medidas** en el mismo i5-1135G7 con gráfica Iris Xe, con batería. Procesador y gráfica son la parte del total del equipo. Es la app compilada, sin empaquetar todavía:

| Situación | Procesador | Gráfica | Memoria privada |
|---|---|---|---|
| Tienda, a 1280×720 | 2,6 % | 2,8 % | 227 MB |
| Biblioteca | 2,1 % | 2,6 % | 247 MB |
| Descargas | 2,2 % | 2,6 % | 247 MB |
| Ficha | 2,4 % | 3,0 % | 260 MB |
| Tienda, a pantalla completa (1920×1080) | 2,6 % | 6,3 % | 290 MB |
| Con las animaciones reducidas (simulado) | 0,0 % | 0 % | 259 MB |
| Minimizada | 0,0 % | 0 % | 224 MB |

- **Abrirse:** de 0,6 a 0,7 segundos hasta la primera imagen y de 0,7 a 0,8 hasta ver la Tienda entera, en seis veces. El primer arranque tras encender el ordenador será más lento y no se ha medido.
- **No se ha podido comprobar:** un lector de pantalla, un ordenador sin Microsoft Store y la app instalada.
- **Sin tocar:** `Fondo.module.css` y `EscenaVacia.module.css` cambian de tamaño a 880 píxeles fijos, no en `rem`. Pasarlo a `rem` cambiaría el aspecto al 125 %.

Para otras fases:

- **Fase 4:** se pueden abrir dos SeaStore a la vez, y las dos escribirían la misma copia del catálogo.
- **Fase 4:** una fecha mal escrita en el catálogo dejaría la app en blanco. Hay que validar las fechas y que un fallo en una pantalla no tire toda la interfaz.
- **Fase 4:** la Biblioteca y la Tienda leen el catálogo cada una por su lado; con internet serían dos descargas.
- **Al empaquetar:** desactivar en Electron lo que solo sirve para desarrollar (`RunAsNode`, `NODE_OPTIONS`, `--inspect`) y cargar solo desde el paquete.

## Imágenes (fase 2)

- **Dónde está cada cosa:** los definitivos, en `herramientas/dibujos/apps/<app>/`; los bocetos, en `bocetos.mjs`; la lista de todos, en `lista.mjs`.
- **Aprobadas:** están en `herramientas/dibujos/aprobadas.json`. `npm run dibujos` no las sobrescribe ni las vuelve a crear si faltan: avisa y termina con error. Además, `npm run comprobar` falla si su dibujo cambia. Para cambiar una a propósito, se quita de la lista hasta que se apruebe la nueva.
- **Comprobado** cambiando la boya y el tamaño de un icono: las dos cosas saltan.
- **La prueba dura para una portada es la ventana más pequeña (960×600):** el texto llega hasta la columna 257 y los puntos de debajo, hasta la 209.
- **`anim-burbujas` (fases 4 y 6):** en bucle, unos 120 ms por fotograma, con el texto «Esperando a la Microsoft Store». SeaStore no sabe cuánto falta ni si se ha cancelado: la espera debe tener final.
- **`anim-cofre` (fases 4 y 6):** se reproduce una vez, cuando se detecta la app instalada, y se queda en el último fotograma.
- **Con las animaciones reducidas en Windows:** las burbujas se quedan quietas en el primer fotograma y el cofre, abierto en el último.
- **Portadas de Planner SEA y Scratchy SEA:** no salen todavía en la app, porque la Tienda solo destaca apps publicadas. Se probaron en ese hueco cambiando la imagen solo para la captura. Al publicarlas hay que volver a mirarlas con su texto.
- **Cierre:** al cambiar cada uno de los 12 dibujos, solo salta el suyo. Tras simplificar el código, las 77 imágenes salen idénticas.
- **Sin usar:** en `bocetos.mjs`, los bocetos de Scratchy SEA, Asistente SEA, REBT Suite y Planner SEA. Borrarlos necesita permiso.
- **Pasan de la columna 440, aprobadas así:** la cola de la ballena de Canalizaciones y el borde del ojo de buey de la Calculadora. En la ventana más pequeña se cortan, pero se siguen entendiendo.
- **`menu-ajustes.png`** no se ha dibujado: está reservado en SPEC hasta que haya una sección de Ajustes.
- **Siguen provisionales:** las capturas de la Calculadora y de Canalizaciones, hasta que existan, y todo lo de la App de ejemplo, que se quita antes de publicar.

## Icono de Windows

Está dibujado a mano en `herramientas/dibujos/icono.mjs`, a 16, 24, 32 y 48. El de 256 es el de 32 ampliado ocho veces. Aprobado el 2026-12-23. `npm run dibujos` los junta en `recursos/icono.ico`, que es el que carga la ventana.

Windows lo usa en la ventana, la barra de tareas y Alt+Tab, también con `npm run dev`. Al preparar el paquete habrá que incluir la carpeta `recursos/` y poner el mismo archivo como icono del programa. Si en la fase 2 cambia el logo, hay que redibujarlo.

Lo que pedirá la Microsoft Store al preparar el paquete (MSIX), según Microsoft a 2026-12-23. Los tamaños están en píxeles:

| Imagen | Tamaños | ¿Hace falta? |
|---|---|---|
| Icono de la app, `AppList.targetsize-N` | 16, 20, 24, 30, 32, 36, 40, 48, 60, 64, 72, 80, 96 y 256 | Sí, y cada uno en tres archivos: normal, `_altform-unplated` (tema oscuro) y `_altform-lightunplated` (tema claro), aunque el dibujo sea el mismo. Sin ellos, Windows lo encoge y le pone una placa detrás |
| `Square44x44Logo` | 44, 88 y 176 (escalas 100, 200 y 400 %). También 55 y 66 (125 y 150 %) | Los tres primeros, como mínimo |
| `StoreLogo` | 50, 63, 75, 100 y 200 | Sí |
| `Square150x150Logo` | 150, 188, 225, 300 y 600 | Al menos el de 150. Se recomiendan también 300 y 600 |
| Icono de la ficha en la Store | 300 | Muy recomendado. Si falta, usa el del paquete. PNG |

- El arte de caja y el póster son solo para juegos. Habrá que mirarlo en la fase 8, con Scratchy SEA.
- **Cómo sacarlos del mismo dibujo:** ampliar solo por números enteros (por ejemplo, 48, 72, 96 y 256 salen de 16, 24, 32 o 48) y, en los tamaños que no son múltiplos, centrar el dibujo que mejor quepa sobre el fondo azul marino. Nunca con suavizado.

Fuentes: [iconos de apps de Windows](https://learn.microsoft.com/en-us/windows/apps/design/iconography/app-icon-construction), [imágenes de la ficha de la Store](https://learn.microsoft.com/en-us/windows/apps/publish/publish-your-app/msix/screenshots-and-images).

## Catálogo (fase 4, parte 1)

- **Repositorio:** [SeaStoreApp/seastore-catalogo](https://github.com/SeaStoreApp/seastore-catalogo), público, sin librerías y sin ninguna clave. Lo publicado está en `https://seastoreapp.github.io/seastore-catalogo/catalogo.json`, todavía sin firma. SeaStore no lo lee hasta la parte 3.
- **Validador:** `validador/validar.ts` no importa nada, porque en la parte 3 se copia igual a SeaStore. Distingue problemas, que dejan fuera la app, y avisos, que no. Para publicar no se admite ninguno de los dos.
- **Imágenes:** los iconos y las portadas se traen de aquí con `npm run imagenes`, solo si están en `aprobadas.json`. Las capturas se dejan a mano. Se comprueban las medidas, que el PNG no lleve datos escondidos y su huella.
- **El sello** lo vigila `tests/sellos.test.mjs`, con la lista de versiones confirmadas vacía.
- **La regla «Proteger main»** es la misma que la de SeaStore, y la página se publica con GitHub Actions.
- **Probado:** los 17 archivos publicados son idénticos a los del repositorio, y una propuesta con un enlace falso salió en rojo y no se pudo unir.
- **GitHub tarda** alrededor de un minuto en enseñar sin sesión los cambios de sus ajustes: conviene mirar dos veces antes de darlos por mal hechos.
- **Para la parte 3:** `datos.ts` y sus imágenes siguen aquí. La ficha de la Calculadora pasa de cuatro a seis funciones y de dos a cuatro capturas: hay que mirar cómo queda.

## Pendiente de decidir

- **Fase 8:** dónde guardan sus datos Scratchy SEA y Asistente SEA. La Calculadora no guarda nada. Al desinstalar una app de la Store, Windows puede borrar los que guarda en su carpeta privada, y la especificación pide no borrarlos sin preguntar.
- **Fases 7 y 8:** los textos de las cinco fichas próximas siguen siendo un borrador. Se revisan cuando exista cada app.
- **Fase 8:** edad de Scratchy SEA según el cuestionario IARC. Puede salir PEGI 12, 16 o 18. Si supera la de SeaStore, hay que pedir confirmación antes de mostrarla.

## Normas del repositorio

- Ni archivos ni commits llevan datos personales, claves o rutas con el nombre de usuario de Windows.
