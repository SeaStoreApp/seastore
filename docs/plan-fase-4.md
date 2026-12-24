# SeaStore · Plan de la fase 4: catálogo firmado y Microsoft Store

## Contexto

SeaStore enseña hoy datos inventados, escritos en su propio código, y sus botones «Obtener» y «Abrir» solo avisan de que aún no funcionan. En esta fase los datos vienen de un catálogo tuyo, firmado y publicado en GitHub, y la Calculadora se obtiene, se detecta y se abre de verdad. Las pantallas no cambian.

Son seis partes. Al acabar cada una paro, te digo cómo probarla y no sigo hasta que la apruebes.

## Aprobado, con estos ajustes (2026-12-24)

1. **Lo primero es abrir la página privada de la Calculadora.** Si falla, paro y doy opciones antes de crear el catálogo. Store ID: `9PMT6SQSNJX4`. En el mensaje no venía; lo he sacado del registro de instalación de Windows, donde figura como `ProductId` de la Calculadora.
2. **Los programas de la clave** (crear, probar y firmar) solo usan lo que trae Node, no guardan ni muestran la contraseña, y los revisa un subagente antes de que los uses.
3. **El primer catálogo real no se firma** hasta que `clave:probar` dé por buena al menos una copia en USB. `npm run firmar` lo exige.
4. **La actualización real a 1.0.1 pasa a la fase 10** como requisito: SeaStore no se hace pública sin haberla probado.
5. **Ahora solo se hace la parte 1**, y se para.

## Cómo está todo ahora

- **`npm run comprobar` pasa entero.** Las pruebas sobre la app real están en verde en GitHub para el último commit. No las he repetido en tu PC, porque ahora solo podía mirar: es lo primero que haré.
- **La Calculadora no está instalada ahora mismo.** Windows apunta que se quitó hoy a las 17:15, y su protocolo tampoco está. Será la prueba de la guía, que acababa desinstalándola. No la instales todavía: nos sirve para probar «Obtener» desde cero.
- **La rama `parte-5b-envio` de la Calculadora ya está unida** (propuesta 9, hoy). En la primera versión de este plan dije que no, y era un error. Solo falta poner al día la copia de tu PC.

## Qué verás distinto

Las pantallas son las mismas, pero con datos reales hay menos que enseñar:

| Cambio | Motivo |
|---|---|
| Solo la Calculadora sale como publicada. Las otras cinco, «Próximamente», sin botón, versión ni novedades | Canalizaciones no existe, y REBT Suite, Asistente SEA y Scratchy SEA no se han revisado ni publicado (fases 7 y 8) |
| La app destacada no rota ni tiene flechas | Solo rotan las publicadas, y hay una. Volverá sola con la segunda |
| Desaparece la App de ejemplo y ningún sello queda a la vista | Se guarda solo en las pruebas, para seguir comprobando el sello |
| La Calculadora pierde el hueco del vídeo, y sus capturas y textos pasan a ser los reales | El vídeo no existe (fase 6). El borrador decía que Ohm solo calcula la intensidad |
| **Único añadido:** una línea de aviso en la Tienda, solo si el catálogo no se ha podido actualizar | Lo pides tú. Te enseño la captura antes de darla por buena |

## Parte 1 · El catálogo en su repositorio

**Primero**, abro `ms-windows-store://pdp/?ProductId=9PMT6SQSNJX4` y me dices qué ves. Si no sale la página de la Calculadora, paro. Es la dirección que [recomienda Microsoft](https://learn.microsoft.com/en-us/windows/apps/develop/launch/launch-store-app), pero para apps privadas [pide usar otra](https://learn.microsoft.com/en-us/windows/apps/publish/publish-your-app/msix/visibility-options).

**Qué hago después:** creo `C:\Proyectos\seastore-catalogo` con `catalogo.json`, las imágenes, el validador, su `CLAUDE.md` y las mismas protecciones que los otros repositorios.

- **Validador:** comprueba todos los campos, fechas que existan, identificadores sin repetir, y nombre, tamaño y tipo de cada imagen.
- **Sin enlaces falsos:** una app «Próximamente» con enlace, versión o sello da error.
- **Solo tus apps:** el protocolo tiene que empezar por `seastore-` y las webs, por `https://`. Así el catálogo no puede abrir otra cosa de Windows.
- **Publicación:** GitHub valida cada propuesta y solo publica al unirla a `main`. En GitHub no se guarda ninguna clave.
- **Imágenes:** se siguen dibujando y protegiendo en `seastore`. Al catálogo va una copia, y se comprueba que sea idéntica a la aprobada.

**Qué haces tú**, con mi guía: crear el repositorio vacío, proteger `main`, elegir «GitHub Actions» en Settings → Pages, y revisar los textos y las capturas de la Calculadora.

**Cómo lo pruebas:** abres `https://seastoreapp.github.io/seastore-catalogo/catalogo.json` y ves tus apps. Una propuesta rota a propósito sale en rojo y no se puede unir.

## Parte 2 · La firma

**La idea:** firmar es como poner un sello de lacre. La **clave privada** es el sello y solo la tienes tú. La **clave pública** solo sirve para comprobar que el lacre es tuyo: va dentro de SeaStore y puede verla cualquiera.

### Crear la clave, paso a paso

1. Abre **PowerShell desde el menú Inicio**, no el terminal de Claude: ese puedo leerlo.
2. Escribe `cd C:\Proyectos\seastore-catalogo` y pulsa Intro.
3. Escribe `npm run clave:crear` y pulsa Intro.
4. Te pide una contraseña dos veces. No se ve al escribirla. Usa cinco o seis palabras sueltas que no uses en otro sitio.
5. Se crean dos archivos:
   - `SeaStore-claves\catalogo-privada.pem`, en tu carpeta de usuario: la privada, cifrada con tu contraseña.
   - `clave-publica.txt`, en el proyecto: la que se puede enseñar.
6. Dime solo «hecho». No me pegues la contraseña ni el archivo.

Lo he ensayado en memoria, sin guardar nada: sin la contraseña no se abre, y con un solo dato cambiado la firma deja de valer.

### Copia segura

1. Copia `catalogo-privada.pem` en **dos memorias USB** y guárdalas en sitios distintos.
2. Apunta la contraseña en tu gestor de contraseñas o en papel, **nunca junto al USB**.
3. Comprueba cada copia con `npm run clave:probar`: te pide el archivo y la contraseña, y dice si sirve.
4. No la mandes por correo o chat ni la subas a GitHub o a la nube.

### Si algo sale mal

| Qué pasa | Consecuencia | Qué se hace |
|---|---|---|
| **Pierdes el archivo**, pero tienes copia | Ninguna | Recuperarlo del USB |
| **Pierdes todo, o la contraseña** | No puedes cambiar el catálogo. Quien tenga SeaStore sigue con el último válido | Crear otra clave y sacar una versión de SeaStore con la pública nueva |
| **Te roban el archivo** | Sin la contraseña no sirve | Cambiarla igualmente, con calma |
| **Te roban archivo y contraseña** | Si además entran en tu GitHub, podrían cambiar textos y enlaces. No podrían instalar un programa: SeaStore solo abre la Store, webs y tus apps | Clave nueva y versión nueva de SeaStore cuanto antes. Hasta actualizar, la gente sigue expuesta |

### Firmar

Lo haces tú, con `npm run firmar` en esa misma ventana. Antes de pedirte la contraseña enseña qué apps, enlaces y versiones cambian. Si aparece o cambia un sello, tienes que escribir `SELLO` a mano. Yo no puedo firmar: no tengo la contraseña, y además bloqueo ese comando para mí.

- El catálogo y su firma viajan en **un solo archivo**, para que nunca lleguen desparejados.
- Lleva un **número que sube en cada firma**, para reconocer uno antiguo, y la **huella de cada imagen**, para que tampoco se puedan cambiar.
- GitHub comprueba la firma con la clave pública antes de publicar.

- **Sin copia no hay firma:** hasta que `clave:probar` dé por buena una copia en un USB, `npm run firmar` se niega. Solo se apunta que la prueba salió bien y con qué clave pública.
- **Revisión:** un subagente revisa los tres programas antes de que los uses, y te cuento lo que encuentre.

**Cómo lo pruebas:** creas la clave, haces las copias y firmas. Cambio una letra después de firmar y GitHub lo rechaza.

## Parte 3 · SeaStore lee el catálogo

**Orden:** descargar → comprobar la firma → comprobar que no es más antiguo → validar cada app → guardar la copia → enseñar. La copia guardada también se comprueba al abrirla.

| Qué ocurre | Qué hace SeaStore | Qué dice (borrador) |
|---|---|---|
| Sin internet | Usa la última copia | «Sin conexión. Ves las apps guardadas el 24 de diciembre.» |
| Catálogo roto o a medias | Usa la última copia | «No hemos podido actualizar la lista. Ves la del 24 de diciembre.» |
| Firma falsa o catálogo antiguo | Lo rechaza y usa la última copia | «La lista nueva no ha pasado la comprobación de seguridad. Ves la última buena, del 24 de diciembre. No tienes que hacer nada.» |
| Una app con datos incorrectos | La omite y enseña las demás | Nada. GitHub ya lo habría frenado antes de publicar |
| Disco lleno | Usa el nuevo sin guardarlo | Nada |
| Primera vez, sin ninguna copia | Las pantallas de «No hay conexión» y de error que ya existen | Los textos actuales |

También entra aquí, porque estaba apuntado para esta fase:

- **Una sola SeaStore abierta a la vez**, para que dos no escriban la misma copia. Abrirla otra vez enseña la que ya está.
- **Un fallo en una pantalla no deja en blanco toda la app.**
- **Red cerrada:** SeaStore solo podrá conectarse a la dirección del catálogo. Así deja de bajar de Google el diccionario del corrector, un fallo visto en la fase 3. Si alguien usa un proxy hay que comprobarlo aparte.
- **Imágenes sin internet:** se guardan en el PC. La interfaz sigue sin acceso a internet y la CSP no se abre.

**Archivos:**
- `src/main/catalogo/`: `datos.ts` desaparece; entran la descarga, la firma, la validación, la copia y las imágenes.
- `src/main/index.ts`, `paginas.ts` e `ipc/`.
- `src/compartido/index.ts`.
- En la interfaz, `App.tsx`, `Tienda.tsx` y `es.json`.
- `herramientas/dibujos/lista.mjs` y `aprobadas.json`: solo cambia la carpeta, no los dibujos.

**Las pruebas** usan un catálogo de ensayo local, firmado con una clave de ensayo. La app empaquetada ignora esa opción. `npm run estado` sigue funcionando igual, y las apps inventadas salen del código de SeaStore.

**Cómo lo pruebas:** abres SeaStore, desconectas el wifi y la vuelves a abrir. Después, `npm run estado` con cada fallo de la tabla.

## Parte 4 · La Calculadora, de verdad

- **Obtener** abre su página y dice: «Se ha abierto la Microsoft Store. Cuando la app esté instalada, aquí podrás abrirla». Nada de progreso, éxito ni cancelación.
- **Detectar:** SeaStore mira si está instalada al volver a su ventana y cada pocos segundos durante diez minutos como máximo. Después solo mira al volver a la ventana.
- **Abrir** funciona desde la ficha y desde la Biblioteca. Si falla, propone abrirla desde el menú Inicio.
- **Sin Microsoft Store:** el mismo mensaje que ya hay en Descargas.
- **La interfaz solo manda el `id`** de la app. La dirección la pone el proceso principal, a partir del catálogo firmado.
- **Webs:** «Abrir en el navegador» queda hecho, pero sin dar por verificado hasta que haya una web real (fase 7).
- **Prueba en SeaStore empaquetada**, como carpeta y sin instalar. El paquete para la Store sigue en la fase 10.

**Límite que conviene saber:** Windows solo dice si *alguna* app responde a ese protocolo, no cuál ni en qué versión. SeaStore no enseñará una «versión instalada».

**Archivos:** `src/main/apps-windows/`, `ipc/`, `preload/`, `Accion.tsx`, `Detalle.tsx`, `App.tsx` y `es.json`.

**Cómo lo pruebas:** Obtener → instalar → volver → el botón cambia a «Abrir» → sale en la Biblioteca → abrir → desinstalar → desaparece.

## Parte 5 · Las skills

Van en `seastore-catalogo`, donde no hay código de SeaStore que tocar. Solo puedes iniciarlas tú y paran antes de publicar.

- **`/anadir-app`:** pide los datos, prepara la ficha, copia las imágenes ya aprobadas, valida y te deja listo `npm run firmar`. Si falta una imagen, lo dice y para.
- **`/publicar-version`:** sigue la lista del apartado 6.1 y prepara versión y novedades. El catálogo no cambia hasta que Microsoft haya aprobado la versión. Quita el sello si la versión no está revisada, y si solo cambia el aspecto te enseña la prueba de que el motor es el mismo.

**Ensayo:** una app inventada y una Calculadora 1.0.1 que no se envía. Se firman con una **clave de ensayo**, nunca con la tuya: un catálogo falso con tu firma sería válido para siempre.

**Cómo lo pruebas:** lanzas las dos y ves el resultado en SeaStore con el catálogo de ensayo. Nada llega a internet.

## Parte 6 · Cierre, con lo que queda de la fase 5

**Recomiendo quitar la fase 5 como fase aparte.** Se pensó cuando SeaStore iba a instalar y actualizar por su cuenta. Ahora lo hace la Store.

| Función de la fase 5 | ¿Sigue teniendo sentido? | Dónde |
|---|---|---|
| `descargas-store`: abrir las descargas de la Store | Sí, y ya está hecha. Falta verla empaquetada | **Aquí** |
| `actualizar-apps`: pasar de 1.0.0 a 1.0.1 | Sí, pero la Calculadora no guarda datos que perder | **Fase 10**, antes de hacer pública SeaStore |
| `actualizar-app-abierta`: qué pasa si está abierta | Sí. No he encontrado que Microsoft lo explique: hay que verlo | **Fase 10**, en la misma actualización |
| `actualizar-cortada`: descarga cortada | Poco: lo resuelve la Store. Basta con cortar el wifi una vez | **Fase 10**, en la misma actualización |
| `actualizar-seastore` | Sí, pero SeaStore aún no está en la Store | **Fase 10** |
| `desinstalar-datos` | Sí, y es importante: al desinstalar, Windows borra los datos de la app sin preguntar | **Fase 8**, antes de empaquetar Scratchy y Asistente, que sí guardan datos |

La Calculadora 1.0.1 se envía cuando haya un cambio real que publicar. **Sin haber probado esa actualización, SeaStore no se hace pública.**

**La Calculadora sigue privada** hasta que SeaStore sea pública, en la fase 10. Hacerla pública no tiene vuelta atrás.

El cierre es el de siempre: `/simplify`, revisión independiente contra la especificación, `docs/progreso.md` y entrega.

## Cambios en los documentos, si apruebas el plan

- **`docs/SPEC.md`:**
  - Apartado 4: el número, la fecha, las huellas de las imágenes y el archivo firmado.
  - Apartado 10: la fase 5 repartida, y la actualización real a 1.0.1 como requisito de la fase 10.
  - Apartado 12: las skills viven en `seastore-catalogo` y firmas tú, no la skill.
- **`docs/funciones.json`:** solo cambia el número de fase de las seis de la tabla. No se borra ni se reescribe ninguna.

## Qué no debe cambiar

- El aspecto: capturas de antes y después, a 1280×720 y 1920×1080, con los mismos datos de ensayo. Tienen que ser idénticas píxel a píxel, salvo la línea de aviso y los botones que ahora funcionan.
- Las imágenes aprobadas, los límites entre módulos, el hook `Stop` y la CSP.
- El código de la Calculadora.
- El sello: ninguna app lo lleva, y una prueba lo vigila.

## Cómo se comprueba

- **Antes del código**, pruebas del validador y de la firma: catálogo corrupto, firma falsa, número antiguo, imagen cambiada, fecha imposible, protocolo ajeno y app incorrecta entre otras buenas.
- **`npm run e2e`** en cada parte: conexión cortada, sin internet, disco lleno, mensajes incorrectos por IPC y sello con una versión sin revisar.
- **A mano y en tu PC**, lo que GitHub no puede probar: obtener, detectar, abrir y desinstalar la Calculadora.
- `verificada` pasa a `true` solo después de verlo funcionar.

## Riesgos y límites

- **La página de una app privada** podría no abrirse desde SeaStore. Por eso se prueba lo primero.
- **Un catálogo antiguo en un PC nuevo:** SeaStore no tiene con qué compararlo y lo aceptaría, porque la firma es buena. Tampoco puede saber si alguien le oculta que hay uno más nuevo. En ningún caso colaría una app falsa.
- **Publicar no es instantáneo:** GitHub puede tardar unos minutos en servir el catálogo nuevo.
- **Sin comprobar todavía:** una cuenta sin permisos de administrador (`sin-administrador`). Hará falta crear un usuario de prueba en Windows; te guío en la parte 4.

## Orden de trabajo ahora

1. Abrir la página privada de la Calculadora. Si falla, parar.
2. Poner al día en tu PC el `main` de la Calculadora, sin tocar nada más.
3. En `seastore`, en una rama: apuntar estos cambios en `docs/` y pasar `npm run e2e`.
4. Guiarte para crear el repositorio vacío y hacer la parte 1.
5. Parar y entregarte cómo probarla.
