// Único puente entre la interfaz y el proceso principal. Lo que se añada aquí se expone función a
// función: la interfaz nunca recibe `ipcRenderer`.
import { contextBridge, ipcRenderer } from 'electron'
import { CANALES, type Puente } from '../compartido'

const puente: Puente = {
  leerCatalogo: () => ipcRenderer.invoke(CANALES.leerCatalogo) as ReturnType<Puente['leerCatalogo']>,
  leerInstaladas: () => ipcRenderer.invoke(CANALES.leerInstaladas) as ReturnType<Puente['leerInstaladas']>,
  abrirDescargasStore: () => ipcRenderer.invoke(CANALES.abrirDescargasStore) as ReturnType<Puente['abrirDescargasStore']>
}

contextBridge.exposeInMainWorld('seastore', puente)
