# SeaStore: encargo completo para Claude Code

Este documento contiene todo el proyecto: qué construir, cómo trabajar y cómo hacer las imágenes. Es la referencia: si algo que te pido lo contradice, dímelo antes de seguir.

## 0. Cómo vamos a trabajar

**Ahora mismo, no programes.** Lee el documento entero y después:

1. Pregúntame lo que no esté claro o se contradiga, sobre todo lo que sería caro cambiar después. Si algo te parece mala idea, dilo y propón una alternativa.
2. Preséntame el plan **solo de la fase 1**: archivos, orden de trabajo, cómo compruebas cada parte y riesgos.
3. Espera a que lo apruebe. Este documento, `docs/SPEC.md`, es la única especificación válida.

**No hagas varias fases seguidas.** Al terminar cada una, para y entrégame lo que pide el apartado 10.

**Cuando te diga "siguiente fase"**, normalmente en una conversación nueva:

1. Lee `docs/SPEC.md`, `docs/progreso.md`, `docs/funciones.json` y los últimos commits.
2. Comprueba que lo anterior sigue funcionando.
3. Pregúntame las dudas y preséntame el plan: qué tocas, qué no debe cambiar y cómo lo compruebas. No programes hasta que lo apruebe.

**Cuando te pida un cambio o te cuente un fallo:** dime antes qué archivos vas a tocar. Si es un fallo, escribe primero una prueba que lo reproduzca y arregla la causa de fondo.

## 1. Qué es y para qué

SeaStore es una tienda de apps para Windows, pública y siempre gratuita. Desde ella cualquiera puede descubrir, obtener y abrir las apps que yo voy creando. De instalarlas, actualizarlas y desinstalarlas se encargan la Microsoft Store y Windows.

**Por qué existe:** mis apps están repartidas entre ejecutables, webs y carpetas. Quiero un único sitio que dé confianza a alguien que no me conoce y que pueda crecer durante años sin rehacerlo.

**Para quién:** todo tipo de público, también gente sin conocimientos técnicos. Los mensajes deben entenderse sin saber informática.

**Quién soy:** No soy programador profesional, así que explícame paso a paso lo que tenga que hacer yo.

**Fuera del proyecto:** pagos, cuentas de usuario, valoraciones, apps de terceros y telemetría.

### Prioridades, si chocan entre sí

1. Seguridad de quien descarga y exactitud de los cálculos.
2. No romper ni perder lo que ya funciona.
3. Que sea fácil de usar y se vea profesional.
4. Velocidad de desarrollo.

## 2. Tecnología

- Electron, TypeScript en modo estricto, React y Vite.
- electron-builder para empaquetar. De las actualizaciones se encarga la Microsoft Store (apartado 6.1).
- Motion para animaciones de interfaz.
- Microsoft Store para los programas y GitHub Pages para el catálogo y las imágenes.
- Comprueba en la documentación oficial las versiones actuales antes de elegirlas.

## 3. Estructura modular

**Objetivo: al modificar una parte no se puede perder ni romper otra que no se estaba modificando.**

### Repositorios separados

| Repositorio | Contenido |
|---|---|
| `seastore` | El launcher y el código que dibuja las imágenes. Es el único que se crea al principio; los demás, cuando toque su fase |
| `seastore-catalogo` | Catálogo, imágenes y página del reproductor |
| `calculadora-electrica` | App de la Microsoft Store |
| `canalizaciones` | App web |

Asistente SEA, Scratchy SEA, REBT Suite y Planner SEA conservan su propio código aparte. Si el código de una app es privado, publica solo el programa en la Microsoft Store.

### Módulos del launcher

```
seastore/
  src/
    main/                 proceso principal de Electron
      catalogo/           leer, validar y guardar en caché el catálogo
      apps-windows/       saber si una app está instalada, abrirla o abrir su página de la Store
      ipc/                único punto de comunicación con la interfaz
    preload/              API mínima y tipada que ve la interfaz
    renderer/
      funciones/
        tienda/
        ficha-app/
        biblioteca/
        descargas/
      componentes/        botones, tarjetas, marcos pixel art
      tema/               colores, letras y medidas
      textos/             es.json (preparado para añadir en.json)
    compartido/           tipos y esquemas comunes
  tests/
```

### Límites entre módulos

1. Cada módulo tiene una sola responsabilidad y un `index.ts` con lo que ofrece a los demás. Nadie importa archivos internos de otro módulo.
2. Una función de la interfaz no importa de otra. Lo común va en `componentes/` o `compartido/`.
3. Añadir o cambiar una app del catálogo no requiere tocar el código de SeaStore.
4. Colores, letras y medidas solo en `tema/`. Textos solo en `textos/`.
5. Estos límites se comprueban con reglas de ESLint que hacen fallar la compilación.
6. Sin capas, opciones ni abstracciones para necesidades que todavía no existen.

### Protecciones automáticas

Una instrucción escrita se puede pasar por alto; una comprobación automática, no. Configura esto en la fase 1:

| Protección | Qué hace |
|---|---|
| `npm run comprobar` | Un solo comando: tipos, lint, límites entre módulos y pruebas rápidas |
| Hook `Stop` | Ejecuta `npm run comprobar` antes de dar un turno por terminado. Si falla, se sigue trabajando |
| Permiso `ask` | Pide mi confirmación para `git push` y para editar `tests/contrastados/` |
| Permiso `deny` | Impide leer `.env` y la carpeta de claves |
| GitHub Actions | Repite las comprobaciones y añade las pruebas de extremo a extremo |
| Rama `main` protegida | Solo entra código con las comprobaciones en verde y cuando yo pulso el botón de fusionar |

Los hooks deben funcionar en Windows: escríbelos como scripts de Node. Demuéstrame que funcionan provocando un fallo a propósito y deshaciéndolo después.

`tests/contrastados/` guarda los casos que he verificado yo a mano. Son la referencia: si una prueba de ahí falla, el error está en el código.

### `CLAUDE.md`

Uno por repositorio, corto (menos de 60 líneas). Solo lo que no se deduce leyendo el código:

- Los comandos exactos para arrancar, comprobar, ejecutar una sola prueba y compilar.
- Decisiones que no se ven en el código y su motivo.
- Errores en los que ya se ha caído, para no repetirlos.
- Estas reglas de trabajo:
  - Toca solo lo necesario para la tarea, con ediciones puntuales.
  - No quites ni simplifiques funciones existentes sin preguntarme.
  - Si ves otro problema fuera de la tarea, anótalo y avísame. No lo arregles por tu cuenta.
  - Una rama por tarea y commits pequeños.
  - Al terminar, revisa el `git diff` en busca de cambios no buscados.

Lo que solo afecte a una carpeta va en `.claude/rules/` con su filtro `paths:`.

### Seguimiento entre sesiones

- `docs/funciones.json`: lista de todas las funciones de esta especificación. Cada una con `id`, `fase`, `descripcion`, `comoSeComprueba` y `verificada: false`. Solo se cambia a `true` después de comprobarla de verdad en la app. No se borran ni se reescriben entradas sin preguntarme.
- `docs/progreso.md`: qué se ha hecho, qué queda y qué decisiones se han tomado. Se actualiza al acabar cada sesión.

Al empezar una sesión: lee ambos archivos y los últimos commits, ejecuta `npm run comprobar` y confirma que lo anterior sigue funcionando antes de añadir nada.

## 4. Catálogo

Es un `catalogo.json` publicado en GitHub Pages desde `seastore-catalogo`. Cada app se define solo con datos:

```json
{
  "versionEsquema": 1,
  "apps": [
    {
      "id": "calculadora-electrica",
      "nombre": "Calculadora eléctrica",
      "tipo": "store",
      "estado": "publicada",
      "categoria": "electricidad",
      "resumen": "...",
      "paraQuien": "...",
      "descripcion": "...",
      "color": "#FACC15",
      "icono": "apps/calculadora-electrica/icono.png",
      "portada": "apps/calculadora-electrica/portada.png",
      "capturas": [],
      "videoYoutube": "ID_DEL_VIDEO",
      "funciones": [{ "titulo": "...", "texto": "..." }],
      "novedades": [{ "version": "1.0.0", "fecha": "AAAA-MM-DD", "texto": "..." }],
      "necesitaInternet": false,
      "edadRecomendada": null,
      "calculosComprobados": {
        "version": "1.0.0",
        "fecha": "AAAA-MM-DD",
        "referencias": ["..."]
      },
      "store": {
        "idProducto": "...",
        "protocolo": "...",
        "version": "1.0.0"
      }
    }
  ]
}
```

- `tipo`: `store` o `web`. Las `web` llevan `url` en lugar del bloque `store`.
- `estado`: `publicada` o `proximamente`. Las próximas muestran la ficha sin botón de acción. No llevan `store`, `url`, versión, novedades ni sello: así no hay enlaces falsos.
- `paraQuien`: para quién es la app, en una frase. Se ve en la cabecera de su ficha.
- `calculosComprobados`: opcional, solo para apps de cálculo. Las `web` indican también su `version`, para poder compararla.
- `store`: identificador de la app en la Microsoft Store, protocolo con el que SeaStore sabe si está instalada y la abre, y versión.
- Valida el catálogo al leerlo. Si una app tiene datos incorrectos, se omite esa y el resto sigue funcionando.
- Guarda la última copia válida para poder usar la Biblioteca sin internet.
- Crea un script que valide el catálogo y lo firme.
- Se valida antes de publicarse. Al publicar no se admite ningún error, aunque SeaStore sepa omitir la app equivocada.
- El catálogo y su firma viajan en un solo archivo, para que nunca lleguen desparejados. Lleva además un número que sube en cada firma, para rechazar uno antiguo, la fecha y la huella de cada imagen.
- Los protocolos de mis apps empiezan por `seastore-`. El catálogo no puede abrir ninguna otra cosa de Windows.

## 5. Funciones

**Tienda:** app destacada rotativa, categorías (Electricidad, Estudios, Juegos) y buscador.

**Ficha de app:** cabecera animada con su color, vídeo, galería de capturas, bloques de funciones, novedades, tipo de app, si necesita internet y botón de acción siempre visible. Una única plantilla para todas.

**Sello "Cálculos comprobados":** aparece en la tarjeta y en la ficha de las apps de cálculo. Al pulsarlo se ve qué se ha comprobado, con qué norma o fórmula, en qué versión y en qué fecha.

- Solo se activa cuando yo confirmo que he revisado los casos a mano. Tú nunca lo activas por tu cuenta.
- Vale para una versión concreta. Si cambia el motor de cálculo, sus datos o la norma, desaparece hasta que lo revise otra vez. Si la versión nueva solo cambia el aspecto, propónme mantenerlo y demuéstrame que el motor no ha cambiado.
- El texto no promete que no haya errores ni sugiere una certificación oficial, y recuerda que no sustituye la revisión de un técnico.
- No depende solo del color: lleva icono y texto.

**Biblioteca:** lista lateral con las apps instaladas y botón Abrir.

**Descargas:** novedades de las apps y un botón que abre "Descargas y actualizaciones" de la Microsoft Store.

| | `web` | `store` |
|---|---|---|
| Acción | Abrir en el navegador predeterminado | Obtener en Microsoft Store, luego Abrir |
| Actualización | Automática | La gestiona la Microsoft Store |
| Sin internet | No funciona | Funciona |

- Todo se instala para el usuario, sin permisos de administrador.
- Actualizar o desinstalar una app nunca borra los datos del usuario sin preguntarle.
- Las actualizaciones las gestiona la Microsoft Store. Comprueba qué ocurre si la app está abierta y dímelo.
- Una descarga cortada o corrupta no debe estropear la versión ya instalada.
- SeaStore también se actualiza por la Microsoft Store.

### Vídeos de YouTube

- Se muestra una portada propia con botón de play. El reproductor (`youtube-nocookie.com`) se carga solo al pulsarlo.
- YouTube puede dar el **error 153** en Electron por no recibir de qué web procede el reproductor. Mi propuesta es incrustarlo a través de una pequeña página alojada en `seastore-catalogo`. Compruébalo **en la versión instalada**, no solo en desarrollo.
- Si falla, se mantiene la portada con un aviso y las capturas siguen disponibles.

## 6. Seguridad

- `contextIsolation` y `sandbox` activos, `nodeIntegration` desactivado y una CSP estricta.
- Valida todo lo que llega por IPC. La interfaz pide acciones por el `id` de la app: nunca envía rutas ni URL.
- Solo enlaces HTTPS, salvo los que abren la Microsoft Store o mis apps instaladas. El catálogo y las imágenes solo se aceptan desde los dominios previstos.
- Firma el catálogo con una clave Ed25519. La clave pública va dentro de SeaStore y la privada se guarda fuera de GitHub. Así, quien entrara en mi cuenta de GitHub no podría colar una app falsa. Explícame cómo guardar y respaldar la clave.
- Comprueba la firma del catálogo antes de usarlo. Si no es válida, se rechaza y se avisa. SeaStore nunca descarga ni ejecuta un `.exe` por su cuenta.
- No subas nunca claves ni datos personales a los repositorios.

### 6.1 Que Windows no bloquee las apps (requisito principal)

En proyectos anteriores, Windows me ha bloqueado los programas que generaba. Aquí hay que tenerlo resuelto desde el diseño, tanto en SeaStore como en cada `.exe`. Son problemas distintos:

| Bloqueo | Causa habitual | Solución |
|---|---|---|
| SmartScreen: "Windows protegió su PC" | Programa sin firma o sin reputación | Microsoft Store, o firma y reputación |
| Antivirus de Defender: "amenaza detectada" | El archivo o su comportamiento parecen sospechosos | Compilación limpia, análisis previo y reclamar a Microsoft los falsos positivos |
| Control inteligente de aplicaciones | Programa sin firma de confianza | Microsoft Store o firma |

**Cómo distribuir:**

1. **Microsoft Store en formato MSIX.** Es la ruta elegida para SeaStore y para cada `.exe`. Microsoft firma el paquete gratis y no aparece SmartScreen. Las apps publicadas así son de tipo `store` en el catálogo, con el enlace a su página de la Store y un botón "Obtener en Microsoft Store".
2. **`.exe` firmado**, descargado desde SeaStore: descartado. SignPath Foundation es gratuita, pero exige código abierto, una versión ya publicada y reputación. Además, una firma nueva puede seguir mostrando el aviso hasta ganar reputación. No contrates nada de pago sin preguntarme.
3. **`.exe` sin firmar:** solo para pruebas internas, nunca para el público.

**En la fase 1**, antes de fijar la arquitectura, consulta la documentación y las políticas actuales de Microsoft y dime:

- Si la Microsoft Store admite SeaStore, que es una app que descarga e instala otras, o si solo conviene publicar allí las apps sueltas.
- Qué requisitos de SignPath cumple cada proyecto y cuáles no.
- Qué ruta recomiendas para SeaStore y para cada `.exe`, y qué cambia en las actualizaciones.

Ya está respondido. El resultado es la ruta elegida de arriba y sus motivos están en `docs/progreso.md`.

**Al compilar:**

- Rellena los datos del programa: nombre, editor, versión, descripción e icono, siempre iguales entre versiones.
- Usa el paquete MSIX en vez de un `.exe` portable que se descomprime al abrirse. Sin compresores tipo UPX ni ofuscación.
- No pidas permisos de administrador, no uses scripts de PowerShell ocultos ni descargues código que se ejecute sin verificar.
- Que las versiones públicas las genere GitHub Actions, con dependencias fijadas y revisadas.

**Prohibido** desactivar Defender, añadir exclusiones, quitar a los archivos la marca de "descargado de internet" o pedir al usuario que haga algo de eso. Si Defender detecta algo, para y averigua la causa: podría ser una dependencia infectada de verdad.

**Antes de publicar cada versión:**

1. Analiza el archivo con Defender actualizado.
2. Instálalo desde la Microsoft Store, como haría un usuario y con visibilidad limitada si la Store lo permite, en un Windows limpio con todas las protecciones activas. Haz captura.
3. Comprueba la firma del archivo, si la lleva.
4. Si hay un falso positivo, no se publica. Guíame para enviarlo a Microsoft como desarrollador y espera el resultado.

## 7. Aspecto visual

Aquí sé ambicioso: quiero una tienda con personalidad, no una plantilla genérica con colores cambiados. Cuida también los estados vacío, cargando, sin conexión y error, y los detalles al pasar el ratón o usar el teclado.

Organización parecida a la de Steam, pero con identidad propia: **pixel art marino y profesional**. No copies el logo, los iconos ni los colores de Steam.

| Elemento | Valor |
|---|---|
| Fondo | `#0B1622` |
| Tarjetas y paneles | `#13263A` |
| Acento | `#2DD4BF` |
| Avisos y novedades | `#FF7A59` |
| Títulos y botones | Letra pixelada (propuesta: Pixelify Sans; comprueba tildes y ñ) |
| Textos largos | Inter |

- Incluye las letras en la app, sin cargarlas de internet.
- Marcos y botones con bordes de píxel.
- Fondo de la Tienda con olas animadas, muy suave.
- Animaciones por fotogramas: burbujas mientras se espera a que termine una instalación y un cofre que se abre cuando SeaStore detecta la app instalada.
- Amplía el pixel art solo a múltiplos exactos y con `image-rendering: pixelated`.
- Las capturas y los vídeos se muestran sin filtros.
- Buen contraste, uso completo con teclado y respeto a la opción de Windows que reduce las animaciones.

### Imágenes

Se dibujan por código, como explica el apartado 11. Hasta que apruebe las definitivas, usa imágenes provisionales con **los nombres y tamaños finales**, para que baste con sustituir los archivos:

| Imagen | Tamaño |
|---|---|
| Logo | 32×32 |
| Icono de Windows | 16, 24, 32 y 48, dibujados aparte. El de 256 es el de 32 ampliado |
| Icono de cada app | 64×64 |
| Portada de cada app | 480×270 |
| Fondo de la Tienda | 480×270, se repite en horizontal |
| Iconos de menú | 16×16 |
| Animaciones | 32×32 por fotograma, en tira horizontal |

Crea un script que compruebe que cada imagen tiene el nombre y el tamaño correctos.

## 8. Apps

| App | Tipo | Estado | Color | Trabajo |
|---|---|---|---|---|
| Calculadora eléctrica | store | publicada | `#FACC15` | Crear de cero |
| Canalizaciones | web | publicada | `#4ADE80` | Crear de cero |
| Scratchy SEA | store | proximamente | `#A78BFA` | Integrar |
| Asistente SEA | store | publicada | `#60A5FA` | Integrar |
| REBT Suite | web | publicada | `#FB923C` | Revisar y enlazar |
| Planner SEA | web | proximamente | `#F472B6` | Solo ficha |

La columna Estado es la final. Hasta que una app exista, esté revisada y se pueda obtener, va en `proximamente`.

En las apps de cálculo, separa el motor de cálculo de la interfaz. El motor son funciones puras, sin nada de pantalla, y con sus propias pruebas. Así un cambio visual no puede alterar un resultado.

**Ejemplos resueltos.** La Calculadora y Canalizaciones incluyen un botón "Ver ejemplo" en cada cálculo:

- Rellena los campos con un caso real y muestra el resultado explicado paso a paso, en lenguaje sencillo.
- Deja claro que es un ejemplo. Si el usuario ya había escrito datos, no los borra sin avisar y permite recuperarlos.
- Los ejemplos son archivos de datos aparte y pasan por el mismo motor que los cálculos normales. No escribas los resultados a mano en la pantalla.
- Cada ejemplo es también una prueba automática, con el resultado esperado resuelto a mano y revisado por mí.

### 8.1 Calculadora eléctrica

Sus cálculos, casos de prueba y reglas están solo en [su propia especificación](https://github.com/SeaStoreApp/calculadora-electrica/blob/main/docs/SPEC.md). Lo común de este documento también se le aplica.

### 8.2 Canalizaciones

Dimensiona **tubos, canales y bandejas**. Debe ser fiable y estar contrastada con la normativa vigente en España.

**Fuentes:**
- Usa el texto consolidado del REBT (RD 842/2002) del BOE: https://boe.es/buscar/pdf/2002/BOE-A-2002-18099-consolidado.pdf
- Comprueba en el BOE si ya se ha aprobado la reforma del REBT. A finales de 2026 era todavía un proyecto. Si está aprobada, para y avísame.
- No copies valores de memoria, de blogs ni de otras calculadoras.

| | Cálculo | Presentación |
|---|---|---|
| Tubos | Tablas y fórmulas de la ITC-BT-21 según montaje: superficie, empotrado, al aire o enterrado | "Cumple" o "No cumple", con la tabla usada |
| Canales | Requisitos de la ITC-BT-21 y sección útil del fabricante | Separar lo que exige la norma de lo que dice el fabricante |
| Bandejas | Ancho, alto, porcentaje de llenado y reserva que elige el usuario | "Dentro de tu criterio de diseño", nunca "Cumple el REBT" |

- **Entrada:** tipo de instalación y lista de cables con cantidad, sección y diámetro exterior.
- **Resultado:** tamaño mínimo, porcentaje de ocupación, dibujo de la sección con los cables e informe en PDF.
- **Justificación:** artículo, tabla, fórmula y fecha de la última revisión de la normativa.
- El diámetro exterior del cable y el interior del tubo son datos del fabricante. Si se usa un valor orientativo, indícalo claramente.
- Si un caso no está cubierto por la norma, dilo y no des resultado.
- **Ejemplos:** al menos uno de tubo, uno de canal y uno de bandeja. Propónmelos y no los incluyas hasta que los haya resuelto a mano.
- Las tablas van en archivos de datos aparte, con su fuente y apartado. Enséñamelas para que las compare con el BOE antes de darlas por buenas.
- Avisa siempre de que no se calcula el calentamiento por agrupamiento ni la intensidad admisible, y de que no sustituye la revisión de un técnico.

### 8.3 Scratchy SEA

Juego terminado. Te adjunto el zip. **No cambies la jugabilidad ni el diseño.** Genera el paquete para la Microsoft Store, ponle icono y versión, y conserva la partida guardada al actualizar. Revisa que no incluya claves ni datos personales. Como tiene rascas y cofres al azar, aunque sin dinero real, la ficha debe indicar una edad recomendada: propónmela.

**No la publiques hasta que te confirme que tengo todos los permisos necesarios.**

### 8.4 Asistente SEA

App terminada en Electron. **No cambies funciones ni diseño.** Genera el paquete para la Microsoft Store y comprueba que arranca vacía: sin mis notas, apuntes, claves ni sesiones guardadas. La ficha debe indicar que es para alumnos de SEA.

### 8.5 REBT Suite

Web en Streamlit. Antes de enlazarla, comprueba que cada usuario solo puede ver sus propios cálculos y dime qué valores normativos hay que revisar. Se publica sin el sello "Cálculos comprobados" hasta que esa revisión esté hecha. No la cambies sin preguntarme.

### 8.6 Planner SEA

Solo ficha en estado `proximamente`, sin ningún enlace a la web actual, que es privada.

## 9. Cómo se comprueba el trabajo

- **Motores de cálculo y catálogo:** pruebas automáticas escritas antes que el código, incluidos los casos límite y los datos incorrectos.
- **Interfaz:** pruebas de extremo a extremo con Playwright sobre la app de Electron, haciendo lo mismo que haría una persona.
- **Aspecto:** capturas a 1280×720 y 1920×1080 de cada pantalla. Míralas, compáralas con el apartado 7 y corrige antes de enseñármelas.
- **Catálogo y Microsoft Store:** pruebas con catálogo corrupto, firma incorrecta, conexión cortada, sin internet y disco lleno.
- **Windows:** cada versión pasa la lista de comprobación del apartado 6.1.
- **Versión instalada:** lo relativo a instalar, actualizar y YouTube se comprueba en la app compilada, no solo en desarrollo.

Las soluciones deben ser generales. No escribas código que solo sirva para pasar una prueba concreta.

**No supongas:** si no has comprobado algo, dilo. Para librerías y normativa, consulta la fuente oficial antes de afirmar nada.

## 10. Fases

| Fase | Qué incluye | Terminada cuando |
|---|---|---|
| **1. Base y diseño** | Ruta para que Windows no bloquee las apps (6.1), estructura, protecciones, skills del apartado 12, seguimiento y pantallas con datos inventados | He elegido la ruta de distribución, navego por las cuatro secciones y un fallo provocado queda bloqueado |
| **2. Imágenes** | Iconos, portadas y animaciones, dibujados por código (apartado 11) | He aprobado cada imagen y todas tienen el tamaño y el nombre correctos |
| **3. Calculadora eléctrica** | App completa y su paquete para la Microsoft Store | Pasan los casos del apartado 8.1 y otros 10 que haré a mano, funcionan los ejemplos y Defender no detecta nada |
| **4. Catálogo e instalación** | Catálogo firmado; obtener por la Microsoft Store, detectar y abrir. La Calculadora tiene que estar ya en la Store | Obtengo la Calculadora desde SeaStore a través de la Store, se rechaza un catálogo manipulado, el sello desaparece al simular una versión sin revisar y el botón de Descargas funciona en SeaStore empaquetada |
| **5. Actualizar y desinstalar** | Repartida, porque de esto se encarga la Microsoft Store. El botón de Descargas pasa a la 4; los datos al desinstalar, a la 8; las actualizaciones, a la 10 | No se hace como fase aparte |
| **6. Fichas completas** | Vídeos, capturas y animaciones | Un vídeo se reproduce en la versión instalada |
| **7. Canalizaciones** | App web e informe en PDF | Antes de programar los cálculos me has enseñado las tablas con su apartado y página, las he comparado con el BOE, y pasan los casos resueltos a mano y los ejemplos |
| **8. Integración** | Pídeme el zip de Scratchy SEA. Integrar Scratchy SEA, Asistente SEA, REBT Suite y ficha de Planner SEA | Cada app cumple su apartado, no contiene datos personales y desinstalarla no borra datos sin preguntar |
| **9. Prueba general** | Subagentes que prueban SeaStore y todas sus apps como usuarios (apartado 13) | Tengo el informe, he decidido qué se arregla y lo arreglado se ha vuelto a probar |
| **10. Publicación** | Imágenes definitivas, paquete para la Microsoft Store, privacidad, y publicación por la ruta elegida | **Antes de hacer pública SeaStore:** paso de la 1.0.0 a la 1.0.1 por la Store sin perder datos, también en SeaStore, con la app abierta y cortando la conexión. Alguien ajeno al proyecto la descarga, instala y usa sin ayuda y sin que Windows la bloquee |

Dentro de cada fase, trabaja en una función cada vez: hazla, compruébala, guarda el commit y pasa a la siguiente.

### Al terminar cada fase

Ejecuta `/simplify` sobre los cambios y vuelve a pasar todas las comprobaciones. No debe cambiar el comportamiento ni tocar código ajeno a la fase.

Antes de avisarme, pide a un subagente que revise los cambios contra este documento: requisitos sin hacer, casos límite sin prueba y funciones anteriores perdidas. Que informe solo de fallos que afecten al funcionamiento, la seguridad o los requisitos, no al estilo. Corrige lo que sea cierto.

Después, para y entrégame:

1. Qué has hecho, en pocas líneas.
2. **Pruebas de que funciona:** los comandos ejecutados con su resultado y las capturas.
3. Cómo lo pruebo yo, paso a paso.
4. Qué falta y qué no has podido comprobar.
5. Qué tengo que hacer o decidir yo antes de la siguiente fase.

## 11. Imágenes

### Método: dibujo por código

Claude dibuja las imágenes por código, píxel a píxel, con la calidad del pulpo, la boya y el logo ya aprobados. Sustituye a Cloudflare, que queda como alternativa aparcada al final de este apartado.

- El código está en `herramientas/dibujos/`. No forma parte de la app ni se incluye en su paquete. `npm run dibujos` crea los PNG.
- Cada icono y cada portada va en su propio archivo, `apps/<app>/icono.mjs` y `apps/<app>/portada.mjs`, para cambiar uno sin tocar los demás. Todos comparten la paleta y las piezas que ya existen.
- Pixel art real: tamaño exacto, un color por píxel, pocos colores, sin suavizado y con transparencia donde se pida. Sin letras, números ni marcas.
- Una imagen aprobada nunca se sobrescribe sin avisar. Solo pasa a definitiva la que yo elija.
- Las capturas de cada app se hacen cuando existe la app. No se inventan.
- Orden: primero el icono y la portada de la Calculadora; después, los de las demás apps de dos en dos; al final, las animaciones. Se para en cada entrega hasta que la apruebe.

**Ya aprobados, no se tocan:** el logo, el icono de Windows, los iconos de menú y los fondos.

### Iconos de apps

**`icono.png` · 64×64 · fondo transparente.** Se distinguen entre sí en pequeño, también por la forma y no solo por el color, y se entienden en gris. Se apoyan en la última fila: en la ficha flotan sobre el mar.

### Portadas de apps

**`portada.png` · 480×270.** Cada una es una escena propia, dentro del mundo marino de SeaStore, con profundidad, luz y un detalle que recordar. No es un icono en grande.

El título no se tapa: la izquierda se oscurece hasta el color del panel. Lo importante va entre las columnas 262 y 418 y las filas 65 a 205, y lo secundario puede llegar a la 440: la Tienda recorta la portada por arriba y por abajo, y en una ventana pequeña también por la derecha.

| App | Color | Silueta del icono | Escena de la portada | Detalle que recordar |
|---|---|---|---|---|
| Calculadora eléctrica | `#FACC15` | Calculadora alta con un rayo en la pantalla | Banco de taller de noche, con un ojo de buey que da al mar, calculadora grande, multímetro y bombilla encendida | La bombilla la enciende una anguila eléctrica desde su pecera |
| Canalizaciones | `#4ADE80` | Círculo: corte de un tubo con cables | Pasillo de cristal bajo el mar, con bandejas y cables de colores que se pierden al fondo | Una ballena pasa por fuera |
| REBT Suite | `#FB923C` | Cuadro eléctrico con la puerta abierta a un lado | Al pie de un faro, de noche: cuadro abierto, cableado ordenado y planos sobre una caja | Los cables suben por la torre y encienden el faro |
| Asistente SEA | `#60A5FA` | Cuaderno abierto con una campanilla que sobresale | Escritorio con portátil, cuadernos y calendario ante una ventana al mar, al atardecer | Una gaviota trae un aviso en el pico |
| Planner SEA | `#F472B6` | Pizarra con patas y tres columnas | Tablón de un camarote con tarjetas unidas por cabos | Tres cangrejos ermitaños mueven las tarjetas en equipo |
| Scratchy SEA | `#A78BFA` | Rasca inclinado con una moneda que sobresale | Cofre que se abre en el fondo del mar, con monedas y cartas volando | Un pez curioso con una moneda en la cabeza |

En Scratchy SEA, nada representa a personas reales: las cartas solo llevan conchas, anclas y peces.

### Fondo de la Tienda

Es el mar ya aprobado en la fase 1. Se repite en horizontal sin que se note el corte.

### Iconos de menú y animaciones

Fondo transparente.

**Iconos de menú, 16×16, un solo color `#E6F1F5`, trazos de 1 píxel:**

| Archivo | Dibujo |
|---|---|
| `menu-tienda.png` | Escaparate |
| `menu-biblioteca.png` | Estantería con libros |
| `menu-descargas.png` | Flecha hacia una bandeja |
| `menu-ajustes.png` | Engranaje. Reservado: todavía no hay sección de Ajustes |
| `menu-buscar.png` | Lupa |
| `menu-electricidad.png` | Rayo |
| `menu-estudios.png` | Libro abierto |
| `menu-juegos.png` | Mando |
| `menu-web.png` | Globo terráqueo |
| `menu-store.png` | Ventana de escritorio |

**Animaciones, 32×32 por fotograma, en tira horizontal:**

| Archivo | Fotogramas | Dibujo |
|---|---|---|
| `anim-burbujas.png` | 6 | Burbujas turquesas que suben, en bucle |
| `anim-cofre.png` | 6 | Cofre pequeño que se abre con brillo turquesa |
| `anim-carga.png` | 8 | Ola pequeña que rueda, en bucle |

SeaStore no sabe cuánto falta para que termine una instalación ni si se ha cancelado en la Microsoft Store. Las burbujas solo indican que se está esperando: sin nada que parezca un porcentaje, y la espera tiene que tener final.

### Alternativa aparcada: Cloudflare

Solo se usa si los dibujos por código no me convencen. No se monta nada de esto sin pedírmelo. Las descripciones siguen valiendo como ideas.

#### Herramienta

Genera las imágenes con el plan gratuito de Cloudflare Workers AI.

- Módulo independiente en `herramientas/imagenes/`. No forma parte de la app ni se incluye en su paquete.
- Separa la lista de imágenes (datos), la generación, el ajuste a pixel art y la validación. Cambiar una imagen de la lista no afecta a las demás.
- Consulta la documentación oficial para elegir modelo y tamaños. Su licencia debe permitir uso público. Dime cuál eliges y cuántas imágenes diarias permite.
- Genera 4 variantes por imagen en una carpeta de borradores.
- Conviértelas en pixel art real: tamaño exacto, un color por píxel, paleta limitada, sin suavizado y con transparencia donde se pida.
- No sobrescribas nunca una imagen aprobada. Solo pasa a definitiva la que yo elija.
- Si se agota el cupo diario, para, guarda el progreso y avísame. No reintentes en bucle ni uses nada de pago.
- **Haz primero solo el logo** y enséñame las variantes ampliadas. No sigas hasta que elija una.
- Si la calidad no es suficiente, dímelo y propón alternativas.

**La clave:** guíame paso a paso para crear la cuenta gratuita y la clave con permiso solo para Workers AI. La escribo yo en `.env`, que está excluido de Git. No me la pidas en el chat, no leas ese archivo y no la muestres en registros ni commits.

#### Bloque de estilo (siempre delante)

```
True pixel art, 16-bit era game style, strict uniform pixel grid, hard edges,
no anti-aliasing, no blur, no gradients, limited palette. Main colors: deep navy
#0B1622, dark blue #13263A, turquoise #2DD4BF, coral #FF7A59, off-white #E6F1F5.
Clean, professional, readable at small size. No text, no letters, no watermark,
no existing brands or characters.
```

#### Logo

**`logo.png` · 64×64 · fondo transparente**

```
App logo: a single ocean wave curling into an S-shaped curve, turquoise with
off-white foam, bold simple silhouette, centered, transparent background, 64x64.
```

Para el icono de Windows harán falta también versiones de 16×16 y 32×32. Redibújalas simplificadas en vez de reducir la grande.

#### Iconos de apps

**`icono.png` · 64×64 · fondo transparente**

**Calculadora eléctrica**
```
App icon: small calculator with a lightning bolt on its screen, accent yellow
#FACC15, centered, transparent background, 64x64.
```

**Canalizaciones**
```
App icon: cross-section of a round electrical conduit with several colored
cables inside, accent green #4ADE80, centered, transparent background, 64x64.
```

**Scratchy SEA**
```
App icon: scratch card partly scratched off revealing a shiny gold coin,
accent purple #A78BFA, centered, transparent background, 64x64.
```

**Asistente SEA**
```
App icon: open notebook with a check mark and a small bell, accent blue
#60A5FA, centered, transparent background, 64x64.
```

**REBT Suite**
```
App icon: electrical distribution panel with circuit breakers, accent orange
#FB923C, centered, transparent background, 64x64.
```

**Planner SEA**
```
App icon: kanban board with three columns of cards, accent pink #F472B6,
centered, transparent background, 64x64.
```

#### Portadas de apps

**`portada.png` · 480×270**

**Calculadora eléctrica**
```
Wide banner: cozy electronics workbench at night with a large calculator,
multimeter and glowing light bulb, yellow #FACC15 highlights, empty darker
space on the left for a title, 480x270.
```

**Canalizaciones**
```
Wide banner: industrial corridor with cable trays, conduits and tidy colored
cables running along the wall in perspective, green #4ADE80 highlights, empty
darker space on the left for a title, 480x270.
```

**Scratchy SEA**
```
Wide banner: treasure chest opening on the sea floor with coins and blank
collectible cards flying out, purple #A78BFA glow, playful mood, empty darker
space on the left for a title, 480x270.
```

**Asistente SEA**
```
Wide banner: student desk with laptop, notebooks, calendar and a window with
sea view at dusk, blue #60A5FA highlights, empty darker space on the left for
a title, 480x270.
```

**REBT Suite**
```
Wide banner: open electrical cabinet with neat wiring and breakers, blueprint
sheets beside it, orange #FB923C highlights, empty darker space on the left
for a title, 480x270.
```

**Planner SEA**
```
Wide banner: team wall board with cards and sticky notes connected by strings,
pink #F472B6 highlights, empty darker space on the left for a title, 480x270.
```

#### Fondo de la Tienda

Tres capas para que se muevan a distinta velocidad. Deben poder repetirse en horizontal.

**`fondo-cielo.png` · 480×270**
```
Night sky over the ocean, few stars, very dark navy tones, low contrast, calm,
seamless horizontal tile, 480x270.
```

**`fondo-mar.png` · 480×270 · transparente por encima del mar**
```
Distant sea line with soft small waves in the lower third, dark blue tones,
low contrast, transparent above the water, seamless horizontal tile, 480x270.
```

**`fondo-olas.png` · 480×270 · transparente por encima de las olas**
```
Foreground waves with thin turquoise foam in the lower quarter, low contrast,
transparent above the waves, seamless horizontal tile, 480x270.
```

## 12. Skills y herramientas

### Plugins

Usa solo estos, del catálogo oficial de Anthropic (`claude-plugins-official`). Comprueba que existen con ese nombre y que el autor es el auténtico, y guíame para instalarlos:

| Plugin | Para qué |
|---|---|
| `frontend-design` | Que la interfaz no parezca una plantilla genérica. Manda el estilo del apartado 7 |
| `context7` | Consultar documentación actual de Electron, React y demás librerías |
| `security-guidance` | Detectar código inseguro mientras se escribe |

Para probar la interfaz de Electron, usa Playwright como dependencia de desarrollo del proyecto.

No instales ninguna otra skill, plugin ni servidor MCP sin preguntarme. Si propones uno, lee antes todos sus archivos y dime quién lo publica, qué ejecuta, a qué se conecta y qué permisos pide. Descártalo si descarga ejecutables, contiene código ofuscado, pide claves sin motivo o toca la configuración de Defender.

### Skills propias

Créalas en `.claude/skills/` cuando llegue su fase, cortas y probadas con un caso real. `/anadir-app` y `/publicar-version` van en `seastore-catalogo`:

| Skill | Qué hace | Fase |
|---|---|---|
| `/comprobar-calculo` | Contrasta un cálculo con su fuente, lo resuelve por un segundo método y prueba los casos límite. Informa de las diferencias sin modificar nada | 3 |
| `/anadir-app` | Pide los datos de una app nueva, prepara su ficha e imágenes, valida el catálogo y lo deja listo para que lo firme yo, sin tocar el código de SeaStore. Nunca activa el sello sin mi confirmación | 4 |
| `/publicar-version` | Sigue la lista del apartado 6.1, actualiza versión y novedades, y prepara la publicación | 4 |

`/anadir-app` y `/publicar-version` solo puedo iniciarlas yo (`disable-model-invocation: true`), y paran para pedir mi confirmación antes de publicar nada.

### Aprender de los errores

Cuando te corrija algo que pueda repetirse, propón una línea para `CLAUDE.md`. Si es una regla sin excepciones, propón una comprobación automática en su lugar.

## 13. Prueba general con subagentes

Cuando SeaStore y sus apps estén montadas, y antes de publicar, lanza subagentes que las prueben como usuarios y dame su opinión.

### Quién prueba

| Subagente | Qué hace |
|---|---|
| **Usuario sin conocimientos** | Llega por primera vez: ¿entiende qué es SeaStore, encuentra una app, la instala y la usa sin ayuda? |
| **Estudiante o técnico de electricidad** | Usa Calculadora, Canalizaciones, REBT Suite y Asistente SEA con casos reales. ¿Le sirven y se fía de los resultados? |
| **Revisor de cálculos** | Resuelve casos por su cuenta, sin mirar el código, y compara. Incluye casos límite y datos imposibles |
| **Jugador** | Juega a Scratchy SEA un buen rato: progreso, partidas guardadas, monedas y cartas |
| **Usuario con mala suerte** | Sin internet, descargas cortadas, disco lleno, clics repetidos y cierres a mitad de una actualización |
| **Diseño y accesibilidad** | Coherencia del estilo, textos, contraste, uso solo con teclado y distintos tamaños de ventana |

### Reglas

- Prueban la **versión instalada**, con Playwright y capturas. No basta con leer el código. Para las webs, usan un navegador.
- Cada uno trabaja con su propia carpeta de datos de prueba. Nunca tocan mis datos, mis cuentas ni nada publicado.
- **Solo prueban y opinan: no modifican nada.**
- Máximo 3 a la vez. Dime antes cuántos lanzarás y espera mi visto bueno, porque gasta límite de uso.
- Cada fallo lleva pasos para repetirlo y una captura. Lo que no se haya podido probar se dice, no se supone.
- Que sean sinceros: no quiero elogios, quiero saber qué haría que alguien la desinstalara.

### Qué me entregas

Comprueba tú cada fallo antes de incluirlo, une los repetidos y guarda el informe en `docs/informe-pruebas.md`:

1. **Resumen:** ¿está lista para publicarse? Sí o no, y por qué.
2. **Fallos por gravedad:** impide publicar, importante o menor. Cada uno con pasos, captura y solución propuesta.
3. **Opinión por app:** qué funciona bien, qué confunde y qué mejorarías primero.
4. **Ideas de mejora**, separadas de los fallos y con su esfuerzo aproximado.
5. **Qué no se ha podido probar** y qué debería probar una persona.

Después, para. Yo decido qué se arregla. Tras los arreglos, repite las pruebas afectadas y comprueba que no se ha roto nada más.

Estas pruebas no sustituyen a las de personas. Prepárame además una lista breve de tareas y preguntas para que la prueben 3 o 4 conocidos antes de publicar.
