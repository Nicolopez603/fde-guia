import { defineAsyncComponent, h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import NotFound from './NotFound.vue'
import HeroMark from './HeroMark.vue'
import EnglishNotice from './EnglishNotice.vue'
import { redirectFirstVisit, rememberLanguage } from './language'
import { inject as injectAnalytics } from '@vercel/analytics'
import './custom.css'

// Idioma: la primera vez que alguien entra a la portada con el navegador en otro idioma que no sea
// castellano, lo mandamos a la versión en inglés. Después se recuerda lo que eligió (ver language.ts).

export default {
  extends: DefaultTheme,
  Layout: () => h(DefaultTheme.Layout, null, {
      'not-found': () => h(NotFound),
      'home-hero-image': () => h(HeroMark),
      'doc-before': () => h(EnglishNotice)
    }),
  enhanceApp({ app, router }) {
    app.component('Mermaid', defineAsyncComponent(() => import('./GuideDiagram.vue')))
    if (typeof window === 'undefined') return
    // Vercel Web Analytics (plan gratis): cuenta visitas por página sin cookies ni datos personales.
    // Carga un script del mismo sitio (/_vercel/insights/script.js) y no hace nada en desarrollo.
    injectAnalytics({ framework: 'vitepress' })
    redirectFirstVisit()
    const previous = router.onAfterRouteChange
    router.onAfterRouteChange = (to: string) => {
      previous?.(to)
      rememberLanguage(to)
    }
  }
} satisfies Theme
