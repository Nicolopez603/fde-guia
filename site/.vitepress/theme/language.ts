// Idioma del visitante. La versión en inglés solo tiene algunas páginas, así que lo que eligió
// se guarda en el navegador y solo cambia cuando visita una página que existe en los dos idiomas.
export const LANG_KEY = 'fde-idioma'

// Páginas en castellano que tienen su versión en inglés bajo /en/ (mantener al día con la carpeta en/).
const TRANSLATED = new Set([
  '/',
  '/rol/',
  '/rol/glosario',
  '/entrevistas/',
  '/entrevistas/por-empresa',
  '/entrevistas/por-que-rechazan',
  '/entrevistas/preguntas-reales',
  '/agente/'
])

export function normalizePath(path: string): string {
  return path.replace(/\.html$/, '').replace(/\/index$/, '/').replace(/\/README$/i, '/') || '/'
}

export function isEnglishPath(path: string): boolean {
  return path === '/en' || path.startsWith('/en/')
}

export function hasEnglishVersion(path: string): boolean {
  return TRANSLATED.has(normalizePath(path))
}

function browserPrefersSpanish(): boolean {
  const langs = navigator.languages?.length ? navigator.languages : [navigator.language]
  return langs.some((l) => (l || '').toLowerCase().startsWith('es'))
}

function readStored(): string | null {
  try {
    return localStorage.getItem(LANG_KEY)
  } catch {
    return null
  }
}

// ¿Esta persona lee en inglés? Primero lo que eligió en el sitio; si nunca eligió, el idioma del navegador.
export function prefersEnglish(): boolean {
  const stored = readStored()
  if (stored) return stored === 'en'
  return !browserPrefersSpanish()
}

// Al cambiar de página: solo las páginas que existen en los dos idiomas cuentan como elección.
// Así, alguien en inglés que entra a Práctica (que está solo en castellano) sigue siendo «inglés».
export function rememberLanguage(path: string) {
  try {
    if (isEnglishPath(path)) localStorage.setItem(LANG_KEY, 'en')
    else if (hasEnglishVersion(path)) localStorage.setItem(LANG_KEY, 'es')
  } catch {
    // Sin localStorage (modo privado estricto): no pasa nada.
  }
}

// Primera visita a la portada con el navegador en otro idioma: a la versión en inglés.
export function redirectFirstVisit() {
  if (readStored()) return
  if (window.location.pathname === '/' && !browserPrefersSpanish()) {
    try {
      localStorage.setItem(LANG_KEY, 'en')
    } catch {
      // ignorar
    }
    window.location.replace('/en/')
  }
}
