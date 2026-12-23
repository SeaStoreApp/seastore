import { app, ipcMain } from 'electron'
import { CANALES } from '../../compartido'
import { leerCatalogo } from '../catalogo'

/** Único punto por el que la interfaz pide cosas. Solo se atiende a las páginas propias. */
export function registrarIpc(esPropia: (direccion: string) => boolean): void {
  ipcMain.handle(CANALES.leerCatalogo, (evento) => {
    if (evento.senderFrame === null || !esPropia(evento.senderFrame.url)) throw new Error('Página no permitida')
    return leerCatalogo(app.isPackaged ? undefined : process.env['SEASTORE_ESTADO'])
  })
}
