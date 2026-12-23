// Paleta cerrada de los dibujos. Los colores base son los del apartado 7 de docs/SPEC.md,
// los mismos que src/renderer/tema/tema.css; los demás son sus sombras y luces.
export const C = {
  noche: '#07101a',
  fondo: '#0b1622',
  agua1: '#0f1e2e',
  panel: '#13263a',
  agua3: '#1b3650',
  agua4: '#274b69',
  agua5: '#3d6c8c',
  agua6: '#7ba6bf',
  blanco: '#e6f1f5',
  verde0: '#0e4a4b',
  verde1: '#178a80',
  verde2: '#2dd4bf',
  verde3: '#a3f7ea',
  coral0: '#7a2f2a',
  coral1: '#c4513b',
  coral2: '#ff7a59',
  coral3: '#ffbfa6',
  madera0: '#2b2231',
  madera1: '#4a333d',
  madera2: '#6e4a49',
  madera3: '#9a6c5a'
}

/** Monedas, herrajes, cables amarillos... Va aparte de los tonos de las apps para que cambiar una no toque a las demás. */
export const ORO = ['#5c4a0c', '#b3900f', '#facc15', '#fdeb9a']

/** Sombra, tono medio, color del apartado 8 de docs/SPEC.md y luz de cada app. */
export const TONOS = {
  'calculadora-electrica': ['#5c4a0c', '#b3900f', '#facc15', '#fdeb9a'],
  canalizaciones: ['#17502f', '#2c9a55', '#4ade80', '#bbf7d0'],
  'scratchy-sea': ['#40307a', '#7a5cc9', '#a78bfa', '#ddd6fe'],
  'asistente-sea': ['#1d4073', '#3b7dd0', '#60a5fa', '#bfdbfe'],
  'rebt-suite': ['#6b3410', '#c26a26', '#fb923c', '#fed7aa'],
  'planner-sea': ['#6d2148', '#c04486', '#f472b6', '#fbcfe8'],
  'app-de-ejemplo': ['#5b4630', '#a9865a', '#e2c08d', '#f7e6c8']
}
