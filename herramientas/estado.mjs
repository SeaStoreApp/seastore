// `npm run estado sin-conexion`: abre SeaStore con la Tienda en el estado que se le pida.
import { spawn } from 'node:child_process'

const ESTADOS = ['vacio', 'cargando', 'sin-conexion', 'error']
const [estado] = process.argv.slice(2)

if (ESTADOS.includes(estado)) {
  // En Windows npm es un .cmd y solo se puede lanzar a través de la consola.
  const proceso = spawn('npm run dev', { shell: true, stdio: 'inherit', env: { ...process.env, SEASTORE_ESTADO: estado } })
  proceso.on('close', (codigo) => (process.exitCode = codigo ?? 1))
} else {
  console.log(`Escribe uno de estos estados: ${ESTADOS.join(', ')}. Por ejemplo: npm run estado ${ESTADOS[0]}`)
  process.exitCode = 1
}
