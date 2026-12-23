import js from '@eslint/js'
import { defineConfig } from 'eslint/config'
import boundaries from 'eslint-plugin-boundaries'
import tseslint from 'typescript-eslint'

// Límites entre módulos (docs/SPEC.md, apartado 3). Cada carpeta de esta lista es un módulo, y un
// archivo que no esté en ninguno da error. `partialMatch: false` cuenta la ruta desde la raíz.
// El orden importa: gana el primero que encaja. Si `src/main` fuera antes que `src/main/*`, todos sus
// módulos contarían como uno solo y podrían saltarse los límites sin ningún aviso.
const modulos = [
  { type: 'modulo-principal', pattern: 'src/main/*' },
  { type: 'principal', pattern: 'src/main' },
  { type: 'preload', pattern: 'src/preload' },
  { type: 'funcion', pattern: 'src/renderer/funciones/*' },
  { type: 'componentes', pattern: 'src/renderer/componentes' },
  { type: 'tema', pattern: 'src/renderer/tema' },
  { type: 'textos', pattern: 'src/renderer/textos' },
  { type: 'interfaz', pattern: 'src/renderer' },
  { type: 'compartido', pattern: 'src/compartido' }
].map((modulo) => ({ ...modulo, partialMatch: false }))

// Qué módulos puede usar cada uno. Lo que no aparece aquí está prohibido.
const permitido = {
  principal: ['modulo-principal', 'compartido'],
  'modulo-principal': ['modulo-principal', 'compartido'],
  preload: ['compartido'],
  interfaz: ['funcion', 'componentes', 'tema', 'textos', 'compartido'],
  funcion: ['componentes', 'tema', 'textos', 'compartido'],
  componentes: ['tema', 'textos', 'compartido']
}

const ATRIBUTOS_VISIBLES =
  '/^(alt|title|placeholder|label|aria-label|aria-description|aria-roledescription|aria-valuetext)$/'
const sinTextosSueltos = [
  // «SeaStore» es el nombre de la app y no se traduce.
  'JSXText[value=/\\p{L}/u]:not([value=/^\\s*SeaStore\\s*$/])',
  ':matches(JSXElement, JSXFragment) > JSXExpressionContainer > Literal[value=/\\p{L}/u]',
  ':matches(JSXElement, JSXFragment) > JSXExpressionContainer > TemplateLiteral > TemplateElement[value.raw=/\\p{L}/u]',
  `JSXAttribute[name.name=${ATRIBUTOS_VISIBLES}] Literal[value=/\\p{L}/u]`,
  `JSXAttribute[name.name=${ATRIBUTOS_VISIBLES}] TemplateElement[value.raw=/\\p{L}/u]`
].map((selector) => ({ selector, message: 'Los textos van solo en src/renderer/textos/.' }))

const COLOR = '/#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})\\b|\\b(rgb|hsl)a?\\(/i'
const sinColoresSueltos = [`Literal[value=${COLOR}]`, `TemplateElement[value.raw=${COLOR}]`].map((selector) => ({
  selector,
  message: 'Los colores van solo en src/renderer/tema/.'
}))

export default defineConfig(
  { ignores: ['out/', 'dist/', 'test-results/', 'playwright-report/'] },
  js.configs.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    extends: [tseslint.configs.recommendedTypeChecked],
    languageOptions: { parserOptions: { projectService: true } }
  },
  {
    files: ['**/*.{js,mjs}'],
    languageOptions: { globals: { console: 'readonly', process: 'readonly' } }
  },
  {
    // Playwright obliga a escribir `{}` cuando una prueba no usa sus utilidades.
    files: ['tests/e2e/**'],
    rules: { 'no-empty-pattern': 'off' }
  },
  {
    files: ['src/**'],
    plugins: { boundaries },
    settings: {
      'boundaries/elements': modulos,
      'import/resolver': { node: { extensions: ['.ts', '.tsx'] } }
    },
    rules: {
      'boundaries/no-unknown-files': 'error',
      'boundaries/dependencies': [
        'error',
        {
          default: 'disallow',
          checkUnknownLocals: true,
          message:
            'Límite entre módulos: este archivo no puede importar «{{ dependency.source }}». Un módulo solo se usa a través de su index.ts, y una función de la interfaz no usa otra.',
          policies: Object.entries(permitido).map(([desde, hacia]) => ({
            from: { element: { type: desde } },
            allow: { to: { element: { type: hacia, fileInternalPath: 'index.ts' } } }
          }))
        }
      ]
    }
  },
  {
    files: ['src/renderer/**'],
    ignores: ['src/renderer/tema/**', 'src/renderer/textos/**'],
    rules: { 'no-restricted-syntax': ['error', ...sinTextosSueltos, ...sinColoresSueltos] }
  }
)
