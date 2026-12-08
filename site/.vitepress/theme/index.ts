import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import NotFound from './NotFound.vue'
import HeroMark from './HeroMark.vue'
import './custom.css'

// Idioma: la primera vez que alguien entra a la portada con el navegador en otro idioma que no sea
// castellano, lo mandamos a la versión en inglés. Si después elige un idioma con el selector,
// se recuerda y no lo volvemos a mover.
const LANG_KEY = 'fde-idioma'

function detectLanguage() {
  try {
    const stored = localStorage.getItem(LANG_KEY)
    if (stored) return
    const path = window.location.pathname
    const browserLangs = (navigator.languages?.length ? navigator.languages : [navigator.language]).map((l) => l.toLowerCase())
    const prefersSpanish = browserLangs.some((l) => l.startsWith('es'))
    if (path === '/' && !prefersSpanish) {
      localStorage.setItem(LANG_KEY, 'en')
      window.location.replace('/en/')
    }
  } catch {
    // Sin localStorage (modo privado estricto): no hacemos nada.
  }
}

export default {
  extends: DefaultTheme,
  Layout: () => h(DefaultTheme.Layout, null, {
      'not-found': () => h(NotFound),
      'home-hero-image': () => h(HeroMark)
    }),
  enhanceApp({ router }) {
    if (typeof window === 'undefined') return
    detectLanguage()
    const previous = router.onAfterRouteChange
    router.onAfterRouteChange = (to: string) => {
      previous?.(to)
      try {
        localStorage.setItem(LANG_KEY, to === '/en' || to.startsWith('/en/') ? 'en' : 'es')
      } catch {
        // ignorar
      }
    }
  }
} satisfies Theme
