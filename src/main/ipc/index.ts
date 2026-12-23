import { app, ipcMain } from 'electron'
import { CANALES } from '../../compartido'
import { abrirDescargasStore, leerInstaladas } from '../apps-windows'
import { leerCatalogo } from '../catalogo'

/** Único punto por el que la interfaz pide cosas. Solo se atiende a las páginas propias. */
export function registrarIpc(esPropia: (direccion: string) => boolean): void {
  // Lo que mande la interfaz junto al mensaje no se lee: ninguna de estas peticiones necesita datos.
  const atender = (canal: string, responder: (forzado?: string) => unknown) =>
    ipcMain.handle(canal, (evento) => {
      if (evento.senderFrame === null || !esPropia(evento.senderFrame.url)) throw new Error('Página no permitida')
      return responder(app.isPackaged ? undefined : process.env['SEASTORE_ESTADO'])
    })
  atender(CANALES.leerCatalogo, leerCatalogo)
  atender(CANALES.leerInstaladas, leerInstaladas)
  atender(CANALES.abrirDescargasStore, abrirDescargasStore)
}
