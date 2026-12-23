import { app, BrowserWindow, Menu, session } from 'electron'
import { join } from 'node:path'
import { registrarEsquema, servirPaginas } from './paginas'
import { esPaginaPropia, PAGINA_INICIAL } from './rutas'

// En desarrollo las páginas vienen del servidor de Vite; en la app compilada, de su propia carpeta.
const servidorDesarrollo = app.isPackaged ? undefined : process.env['ELECTRON_RENDERER_URL']
const paginaInicial = servidorDesarrollo ?? PAGINA_INICIAL

registrarEsquema()

app.on('web-contents-created', (_evento, contenido) => {
  contenido.on('will-navigate', (evento) => {
    if (!esPaginaPropia(evento.url, paginaInicial)) evento.preventDefault()
  })
  contenido.setWindowOpenHandler(() => ({ action: 'deny' }))
})

app.on('window-all-closed', () => app.quit())

// Sin `await` aquí: Electron no está lista hasta que este archivo termina de cargarse,
// así que esperarla en el nivel superior deja la app bloqueada sin ventana.
void app.whenReady().then(abrirVentana)

async function abrirVentana(): Promise<void> {
  session.defaultSession.setPermissionRequestHandler((_contenido, _permiso, responder) => responder(false))
  session.defaultSession.setPermissionCheckHandler(() => false)
  servirPaginas(join(import.meta.dirname, '../renderer'))
  Menu.setApplicationMenu(null)

  const ventana = new BrowserWindow({
    title: 'SeaStore',
    width: 1280,
    height: 720,
    show: false,
    webPreferences: {
      preload: join(import.meta.dirname, '../preload/index.cjs'),
      contextIsolation: true,
      sandbox: true,
      nodeIntegration: false
    }
  })
  ventana.once('ready-to-show', () => ventana.show())
  await ventana.loadURL(paginaInicial)
}
