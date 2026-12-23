// `npm run estado sin-conexion`: abre SeaStore en el estado que se le pida.
import { spawn } from 'node:child_process'

const TIENDA = ['vacio', 'cargando', 'sin-conexion', 'error']
// También cambian Descargas, que cuenta las novedades de las mismas apps.
const BIBLIOTECA = ['biblioteca-0', 'biblioteca-1', 'biblioteca-6', 'biblioteca-40', 'biblioteca-cargando', 'biblioteca-error']
const MICROSOFT_STORE = ['sin-store']
const ESTADOS = [...TIENDA, ...BIBLIOTECA, ...MICROSOFT_STORE]
const [estado] = process.argv.slice(2)

if (ESTADOS.includes(estado)) {
  // En Windows npm es un .cmd y solo se puede lanzar a través de la consola.
  const proceso = spawn('npm run dev', { shell: true, stdio: 'inherit', env: { ...process.env, SEASTORE_ESTADO: estado } })
  proceso.on('close', (codigo) => (process.exitCode = codigo ?? 1))
} else {
  console.log(`Escribe uno de estos estados: ${ESTADOS.join(', ')}. Por ejemplo: npm run estado ${ESTADOS[0]}`)
  process.exitCode = 1
}
