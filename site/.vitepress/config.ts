import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig, type DefaultTheme } from 'vitepress'
import { MermaidMarkdown } from 'vitepress-plugin-mermaid'

const vitepressRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const srcDir = path.resolve(vitepressRoot, '..')

const FOLDER_LABELS: Record<string, string> = {
  roadmap: 'Roadmap',
  rol: 'Qué es un FDE',
  entrevistas: 'Cómo son las entrevistas',
  practica: 'Práctica',
  portfolio: 'Proyecto de portfolio',
  openings: 'Openings',
  material: 'Recursos',
  agente: 'Conversar con un agente',
  'libro-fde-oreilly': 'Libro de O’Reilly sobre FDE',
  ingles: 'Inglés',
  pendientes: 'Pendientes',
  'recruiter-screening': 'Recruiter screening',
  dsa: 'DSA / live coding',
  'system-design': 'System design',
  'case-study': 'Case study',
  'decomposition-interview': 'Decomposition interview',
  debugging: 'Debugging',
  'behavioral-star': 'Behavioral STAR',
  'cliente-en-ingles': 'Cliente en inglés',
  'take-home': 'Take-home',
  ejercicios: 'Ejercicios',
  ejemplos: 'Ejemplos resueltos',
  intentos: 'Log de intentos',
  'nivel-1': 'Nivel 1',
  'nivel-2': 'Nivel 2',
  'nivel-3': 'Nivel 3',
  'nivel-4': 'Nivel 4'
}

const TOP_LEVEL_ORDER = [
  'roadmap',
  'rol',
  'entrevistas',
  'practica',
  'openings',
  'material',
  'agente',
  'ingles',
  'pendientes'
]

const PRACTICA_ORDER = [
  'recruiter-screening',
  'dsa',
  'system-design',
  'case-study',
  'decomposition-interview',
  'debugging',
  'behavioral-star',
  'cliente-en-ingles',
  'take-home'
]

// Orden de lectura de las páginas sueltas de cada sección (el resto va alfabético).
const FILE_ORDER: Record<string, string[]> = {
  entrevistas: ['por-empresa.md', 'preguntas-reales.md', 'por-que-rechazan.md']
}

const ROUND_CHILD_ORDER = ['ejercicios', 'ejemplos']

function isMarkdown(name: string): boolean {
  return name.endsWith('.md')
}

function listDir(dir: string): string[] {
  if (!fs.existsSync(dir)) return []
  return fs.readdirSync(dir)
}

function pageTitle(file: string, fallback: string): string {
  try {
    const text = fs.readFileSync(file, 'utf8')
    const match = text.match(/^#\s+(.+)$/m)
    if (match) return match[1].replace(/\*\*/g, '').trim()
  } catch {
    // ignore unreadable files
  }
  return fallback
}

function toUrl(relPosix: string): string {
  const normalized = relPosix.replace(/\\/g, '/')
  if (normalized === 'README.md') return '/'
  if (normalized.endsWith('/README.md')) {
    return `/${normalized.slice(0, -'README.md'.length)}`
  }
  if (normalized.endsWith('.md')) return `/${normalized.slice(0, -3)}`
  return `/${normalized}`
}

function collectReadmeRewrites(dir: string, prefix = ''): Record<string, string> {
  const rewrites: Record<string, string> = {}
  for (const name of listDir(dir).sort()) {
    if (name.startsWith('.') || name === 'site' || name === 'node_modules' || name === 'skills' || (name === 'scripts' && !prefix)) continue
    const full = path.join(dir, name)
    const rel = prefix ? `${prefix}/${name}` : name
    const stat = fs.statSync(full)
    if (stat.isDirectory()) {
      Object.assign(rewrites, collectReadmeRewrites(full, rel))
    } else if (name === 'README.md') {
      const dest = prefix ? `${prefix}/index.md` : 'index.md'
      rewrites[rel] = dest
    }
  }
  return rewrites
}

function fileItem(relPosix: string, fallback: string): DefaultTheme.SidebarItem {
  const abs = path.join(srcDir, ...relPosix.split('/'))
  return {
    text: pageTitle(abs, fallback),
    link: toUrl(relPosix)
  }
}

function sortNames(names: string[], preferred: string[] = []): string[] {
  const rank = new Map(preferred.map((name, index) => [name, index]))
  return [...names].sort((a, b) => {
    const ra = rank.has(a) ? rank.get(a)! : 1000
    const rb = rank.has(b) ? rank.get(b)! : 1000
    if (ra !== rb) return ra - rb
    return a.localeCompare(b, 'es')
  })
}

function folderItems(relDir: string, opts?: { collapsed?: boolean; childOrder?: string[] }): DefaultTheme.SidebarItem[] {
  const abs = path.join(srcDir, ...relDir.split('/').filter(Boolean))
  const names = listDir(abs).filter((name) => !name.startsWith('.') && name !== 'site' && name !== 'node_modules')
  const files = names.filter((name) => isMarkdown(name) && name !== 'README.md')
  const dirs = names.filter((name) => fs.statSync(path.join(abs, name)).isDirectory())
  const items: DefaultTheme.SidebarItem[] = []

  for (const name of sortNames(dirs, opts?.childOrder)) {
    const childRel = relDir ? `${relDir}/${name}` : name
    const childAbs = path.join(srcDir, ...childRel.split('/'))
    const hasReadme = fs.existsSync(path.join(childAbs, 'README.md'))
    const children = folderItems(childRel, {
      collapsed: true,
      childOrder: name === 'ejercicios' ? ['nivel-1', 'nivel-2', 'nivel-3', 'nivel-4'] : ROUND_CHILD_ORDER
    })
    const label = FOLDER_LABELS[name] ?? name
    if (name === 'ejercicios' && !hasReadme) {
      // Los niveles van directo debajo de la ronda: un nivel de menú menos.
      items.push(...children)
      continue
    }
    if (hasReadme) {
      items.push({
        text: label,
        link: toUrl(`${childRel}/README.md`),
        collapsed: opts?.collapsed ?? true,
        items: children
      })
    } else if (children.length) {
      items.push({
        text: label,
        collapsed: opts?.collapsed ?? true,
        items: children
      })
    }
  }

  // Archivos sueltos (materiales, plantillas) al final, después de los niveles.
  for (const name of sortNames(files, FILE_ORDER[relDir])) {
    const rel = relDir ? `${relDir}/${name}` : name
    items.push(fileItem(rel, name.replace(/\.md$/, '')))
  }

  return items
}

function buildSidebar(): DefaultTheme.SidebarItem[] {
  const items: DefaultTheme.SidebarItem[] = [
    { text: 'Inicio', link: '/' }
  ]

  for (const name of TOP_LEVEL_ORDER) {
    const abs = path.join(srcDir, name)
    if (!fs.existsSync(abs)) continue
    const label = FOLDER_LABELS[name] ?? name
    const childOrder = name === 'practica' ? PRACTICA_ORDER : undefined
    const children = folderItems(name, { collapsed: true, childOrder })
    if (name === 'material' && fs.existsSync(path.join(srcDir, 'portfolio', 'README.md'))) {
      // El proyecto de portfolio vive dentro de Recursos, no como sección propia.
      children.push({
        text: FOLDER_LABELS.portfolio,
        link: toUrl('portfolio/README.md'),
        collapsed: true,
        items: folderItems('portfolio')
      })
    }
    const hasReadme = fs.existsSync(path.join(abs, 'README.md'))
    items.push({
      text: label,
      link: hasReadme ? toUrl(`${name}/README.md`) : undefined,
      collapsed: false,
      items: children
    })
  }

  return items
}

// Encabezado y tarjetas de la portada. Repiten lo que dice el README (intro y «Por dónde empezar»):
// si cambia el README, actualizar también esto.
const HOME_FRONTMATTER = {
  layout: 'home',
  hero: {
    name: 'Forward Deployed Engineer',
    text: 'explicado en español',
    tagline:
      'Un FDE es un ingeniero de software que trabaja pegado al cliente: entiende su problema, construye la solución dentro de sus sistemas y se queda a cargo hasta que funciona. Acá vas a encontrar qué es el rol, cómo son sus entrevistas y cómo practicarlas, gratis.',
    actions: [
      { theme: 'brand', text: '¿Qué es?', link: '/rol/' },
      { theme: 'alt', text: 'Ir a practicar', link: '/practica/' }
    ]
  },
  features: [
    {
      title: '1 · Entender el rol',
      details: 'Qué hace un FDE en el día a día y los cuatro perfiles que hay. Con un glosario de las palabras en inglés que vas a escuchar.',
      link: '/rol/',
      linkText: 'Qué es un FDE'
    },
    {
      title: '2 · Conocer las entrevistas',
      details: 'Cómo entrevistan Palantir, OpenAI, Google, Anthropic y otras, ronda por ronda, según lo que cuentan los candidatos.',
      link: '/entrevistas/',
      linkText: 'Cómo son las entrevistas'
    },
    {
      title: '3 · Practicar',
      details: 'Nueve tipos de ronda con ejercicios en cuatro niveles, de básico a entrevista real, y ejemplos resueltos.',
      link: '/practica/',
      linkText: 'Ir a Práctica'
    },
    {
      title: '4 · Seguir leyendo',
      details: 'Videos, un libro, recursos gratis y un proyecto de portfolio para mostrar en las entrevistas.',
      link: '/material/',
      linkText: 'Ver Recursos'
    }
  ]
}

// Versión en inglés: solo las páginas principales (portada, rol, glosario, entrevistas) viven en en/.
// Las secciones que siguen solo en castellano se enlazan desde el menú con su nombre y la aclaración.
const HOME_FRONTMATTER_EN = {
  layout: 'home',
  hero: {
    name: 'Forward Deployed Engineer',
    text: 'explained',
    tagline:
      'An FDE is a software engineer who works side by side with the customer: they understand the problem, build the solution inside the customer’s systems and stay on it until it works. Here you’ll find what the role is, what its interviews look like and how to practice for them, for free.',
    actions: [
      { theme: 'brand', text: 'What is it?', link: '/en/rol/' },
      { theme: 'alt', text: 'See the interviews', link: '/en/entrevistas/' }
    ]
  },
  features: [
    {
      title: '1 · Understand the role',
      details: 'What an FDE does day to day and the four profiles out there, plus a glossary of the jargon you’ll hear.',
      link: '/en/rol/',
      linkText: 'What is an FDE'
    },
    {
      title: '2 · Know the interviews',
      details: 'How Palantir, OpenAI, Google, Anthropic and others interview, round by round, based on what candidates report.',
      link: '/en/entrevistas/',
      linkText: 'What the interviews look like'
    },
    {
      title: '3 · Practice (in Spanish)',
      details: 'Nine round types with exercises in four levels, from basic to real interview, plus worked examples. In Spanish for now; the English version is on its way.',
      link: '/practica/',
      linkText: 'Go to Práctica'
    },
    {
      title: '4 · Keep reading (in Spanish)',
      details: 'Videos, a book, free resources and a portfolio project to show in interviews. In Spanish for now; the English version is on its way.',
      link: '/material/',
      linkText: 'Go to Recursos'
    }
  ]
}

function buildEnSidebar(): DefaultTheme.SidebarItem[] {
  const en = (rel: string, fallback: string) => fileItem(`en/${rel}`, fallback)
  return [
    { text: 'Home', link: '/en/' },
    {
      text: 'What is an FDE',
      link: '/en/rol/',
      collapsed: false,
      items: [en('rol/glosario.md', 'Glossary')]
    },
    {
      text: 'What the interviews look like',
      link: '/en/entrevistas/',
      collapsed: false,
      items: [
        en('entrevistas/por-empresa.md', 'Interviews by company'),
        en('entrevistas/preguntas-reales.md', 'Real questions'),
        en('entrevistas/por-que-rechazan.md', 'Why candidates get rejected')
      ]
    },
    { text: 'Talk to an agent', link: '/en/agente/' },
    {
      text: 'In Spanish for now (translation in progress)',
      collapsed: false,
      items: [
        { text: 'Práctica (practice exercises)', link: '/practica/' },
        { text: 'Recursos (resources)', link: '/material/' }
      ]
    }
  ]
}

const MD_LINK_RE = /(!?\[(?:[^\]]|\\.)*\]\()(<?)([^)\s>]+)(>?)((?:\s+"[^"]*")?\))/g

function rewriteDirectoryLinks(code: string, filePath: string): string {
  const parts: string[] = []
  const fence = /```[\s\S]*?```|~~~[\s\S]*?~~~/g
  let last = 0
  let match: RegExpExecArray | null
  while ((match = fence.exec(code))) {
    parts.push(rewriteLinksInText(code.slice(last, match.index), filePath))
    parts.push(match[0])
    last = match.index + match[0].length
  }
  parts.push(rewriteLinksInText(code.slice(last), filePath))
  return parts.join('')
}

function rewriteLinksInText(text: string, filePath: string): string {
  return text.replace(MD_LINK_RE, (full, prefix, open, href, close, suffix, offset) => {
    if (full.startsWith('![')) return full
    if (/^(https?:|mailto:|tel:|#|\/\/)/i.test(href)) return full
    const [pathname, hash] = href.split('#')
    if (!pathname || pathname.endsWith('.md') || pathname.endsWith('.html')) return full
    const decoded = decodeURIComponent(pathname)
    const target = path.resolve(path.dirname(filePath), decoded)
    const readme = path.join(target, 'README.md')
    if (fs.existsSync(target) && fs.statSync(target).isDirectory() && fs.existsSync(readme)) {
      const next = pathname.endsWith('/') ? `${pathname}README.md` : `${pathname}/README.md`
      const withHash = hash ? `${next}#${hash}` : next
      return `${prefix}${open}${withHash}${close}${suffix}`
    }
    return full
  })
}

const ALLOWED_HTML_TAGS = new Set([
  'a', 'abbr', 'b', 'blockquote', 'br', 'caption', 'cite', 'code', 'col', 'colgroup',
  'dd', 'del', 'details', 'dfn', 'div', 'dl', 'dt', 'em', 'figcaption', 'figure',
  'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'hr', 'i', 'img', 'ins', 'kbd', 'li', 'mark',
  'ol', 'p', 'pre', 'q', 's', 'samp', 'section', 'small', 'span', 'strong', 'sub',
  'summary', 'sup', 'table', 'tbody', 'td', 'tfoot', 'th', 'thead', 'tr', 'u', 'ul',
  'var', 'wbr'
])

function splitFencesAndCode(code: string): { text: string; raw: boolean }[] {
  const tokens: { text: string; raw: boolean }[] = []
  const re = /```[\s\S]*?```|~~~[\s\S]*?~~~|`[^`]*`/g
  let last = 0
  let match: RegExpExecArray | null
  while ((match = re.exec(code))) {
    if (match.index > last) tokens.push({ text: code.slice(last, match.index), raw: false })
    tokens.push({ text: match[0], raw: true })
    last = match.index + match[0].length
  }
  if (last < code.length) tokens.push({ text: code.slice(last), raw: false })
  return tokens
}

function escapeUnknownHtmlTags(text: string): string {
  return text.replace(/<\/?([A-Za-z][A-Za-z0-9:-]*)(?:\s[^<>]*?)?\/?>/g, (full, name) => {
    const tag = String(name).toLowerCase()
    const escape = () => full.replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    if (!ALLOWED_HTML_TAGS.has(tag)) return escape()
    if (full.startsWith('</')) return full
    if (/^<[A-Za-z][A-Za-z0-9:-]*\s*\/?>$/.test(full)) return full
    // Solo dejar pasar tags reales con atributos (`id=`, `href=`, ...), no placeholders tipo `<a reason...>`.
    if (/\s[A-Za-z_:][\w:.-]*\s*=/.test(full)) return full
    return escape()
  })
}

function rewriteReadmeFileLinks(text: string): string {
  return text.replace(MD_LINK_RE, (full, prefix, open, href, close, suffix) => {
    if (full.startsWith('![')) return full
    if (/^(https?:|mailto:|tel:|#|\/\/)/i.test(href)) return full
    const [pathname, hash] = href.split('#')
    if (!pathname || !pathname.endsWith('README.md')) return full
    let next = pathname.slice(0, -'README.md'.length)
    if (next === '') next = './'
    if (!next.endsWith('/')) next += '/'
    const withHash = hash ? `${next}#${hash}` : next
    return `${prefix}${open}${withHash}${close}${suffix}`
  })
}

function prepareMarkdown(code: string, filePath: string): string {
  const rewritten = rewriteReadmeFileLinks(rewriteDirectoryLinks(code, filePath))
  return splitFencesAndCode(rewritten)
    .map((part) => (part.raw ? part.text : escapeUnknownHtmlTags(part.text)))
    .join('')
}

// En la portada del sitio, el título, la intro y la tabla «Por dónde empezar» del README ya están
// en el encabezado y las tarjetas (HOME_FRONTMATTER). Se sacan acá para no repetirlos; en GitHub siguen.
function trimHomeReadme(code: string): string {
  let out = code
  const note = out.indexOf('> [!NOTE]')
  if (out.startsWith('# ') && note > 0) out = out.slice(note)
  return out.replace(/^## (Por dónde empezar|Where to start)\n[\s\S]*?(?=^## )/m, '')
}

const HOME_READMES = new Set([path.join(srcDir, 'README.md'), path.join(srcDir, 'en', 'README.md')])

function directoryLinkPlugin() {
  return {
    name: 'fde-dir-readme-links',
    enforce: 'pre' as const,
    transform(code: string, id: string) {
      const file = id.split('?')[0]
      if (!file.endsWith('.md')) return
      if (!file.startsWith(srcDir)) return
      const source = HOME_READMES.has(file) ? trimHomeReadme(code) : code
      const next = prepareMarkdown(source, file)
      if (next !== code) return next
    }
  }
}

// Vista previa al compartir un link (WhatsApp, LinkedIn, Slack, X): título, resumen e imagen de cada página.
// Las redes leen estas etiquetas (Open Graph) del HTML; sin ellas muestran solo la dirección pelada.
const SITE_URL = 'https://fde-guia.vercel.app'
const SITE_DESCRIPTION_ES = 'Qué es un Forward Deployed Engineer, cómo son sus entrevistas y cómo practicarlas, en español.'
const SITE_DESCRIPTION_EN = 'What a Forward Deployed Engineer is, what their interviews look like and how to practice for them.'

function decodeEntities(text: string): string {
  return text
    .replace(/&nbsp;/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
}

// Primer párrafo de la página como resumen, cortado en ~160 caracteres sin partir palabras.
function firstParagraph(html: string): string | undefined {
  for (const match of html.matchAll(/<p>([\s\S]*?)<\/p>/g)) {
    let text = decodeEntities(match[1].replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim()
    if (text.includes('›')) continue // saltea las migas de pan
    // Si el párrafo presenta una lista («Cada ronda tiene:»), esa última oración sola no dice nada.
    if (text.endsWith(':')) text = text.replace(/(^|[.!?])\s*[^.!?]*:$/, '$1').trim()
    if (text.length < 40) continue // saltea renglones sueltos
    if (text.length <= 160) return text
    return text.slice(0, 157).replace(/\s+\S*$/, '') + '…'
  }
  return undefined
}

function pageUrl(page: string): string {
  const clean = page.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
  return `${SITE_URL}/${clean}`
}

function socialHead({ page, pageData, content }: { page: string; pageData: { title?: string; description?: string; frontmatter: Record<string, any> }; content: string }) {
  const english = page.startsWith('en/')
  const isHome = page === 'index.md' || page === 'en/index.md'
  const title = isHome || !pageData.title ? 'FDE · Forward Deployed Engineer' : `${pageData.title} · FDE`
  const description =
    pageData.frontmatter.description ||
    (isHome ? undefined : firstParagraph(content)) ||
    (english ? SITE_DESCRIPTION_EN : SITE_DESCRIPTION_ES)
  const image = `${SITE_URL}/${english ? 'og-en.png' : 'og-es.png'}`
  const imageAlt = english
    ? 'FDE: Forward Deployed Engineer explained in plain words'
    : 'FDE: Forward Deployed Engineer explicado en español'
  return [
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'FDE' }],
    ['meta', { property: 'og:locale', content: english ? 'en_US' : 'es_AR' }],
    ['meta', { property: 'og:title', content: title }],
    ['meta', { property: 'og:description', content: description }],
    ['meta', { property: 'og:url', content: pageUrl(page) }],
    ['meta', { property: 'og:image', content: image }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],
    ['meta', { property: 'og:image:alt', content: imageAlt }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:title', content: title }],
    ['meta', { name: 'twitter:description', content: description }],
    ['meta', { name: 'twitter:image', content: image }]
  ] as [string, Record<string, string>][]
}

export default defineConfig({
    lang: 'es-AR',
    title: 'FDE',
    description: SITE_DESCRIPTION_ES,
    srcDir,
    publicDir: path.resolve(vitepressRoot, 'public'),
    srcExclude: ['site/**', 'scripts/**', 'skills/**', 'public/**', 'install.sh', 'install.ps1', 'AGENTS.md', 'CLAUDE.md', '**/node_modules/**'],
    outDir: path.join(vitepressRoot, '.vitepress/dist'),
    cleanUrls: true,
    rewrites: collectReadmeRewrites(srcDir),
    ignoreDeadLinks: false,
    lastUpdated: false,
    transformHead: (ctx) => socialHead(ctx),
    transformPageData(pageData) {
      const page = pageData.relativePath
      const source = page.replace(/(^|\/)index\.md$/, '$1README.md')
      if (!page.startsWith('en/') && !fs.existsSync(path.join(srcDir, 'en', source))) {
        pageData.frontmatter.localeLinks = { en: { text: 'English home', link: '/en/' } }
      }

      // La portada es el README del repo (tiene que seguir leyéndose bien en GitHub),
      // así que el encabezado visual y las tarjetas se agregan acá y no en el Markdown.
      if (pageData.relativePath === 'index.md') {
        pageData.frontmatter = { ...HOME_FRONTMATTER, ...pageData.frontmatter }
      }
      if (pageData.relativePath === 'en/index.md') {
        pageData.frontmatter = { ...HOME_FRONTMATTER_EN, ...pageData.frontmatter }
      }
    },
    markdown: {
      gfmAlerts: true,
      theme: { light: 'github-light', dark: 'github-dark' },
      config(md) {
        MermaidMarkdown(md, {})
        // VitePress 1.6 no traduce los títulos de los avisos de GitHub (> [!NOTE]): los pasamos al castellano.
        const ALERT_TITLES: Record<string, string> = {
          NOTE: 'Nota', TIP: 'Consejo', INFO: 'Info', IMPORTANT: 'Importante',
          WARNING: 'Atención', CAUTION: 'Cuidado', DANGER: 'Cuidado'
        }
        const ALERT_TITLES_EN: Record<string, string> = {
          NOTE: 'Note', TIP: 'Tip', INFO: 'Info', IMPORTANT: 'Important',
          WARNING: 'Warning', CAUTION: 'Caution', DANGER: 'Danger'
        }
        const alertOpen = md.renderer.rules.github_alert_open
        if (alertOpen) {
          md.renderer.rules.github_alert_open = (tokens, idx, options, env, self) => {
            const meta = tokens[idx].meta as { title: string }
            const titles = String(env?.relativePath ?? '').startsWith('en/') ? ALERT_TITLES_EN : ALERT_TITLES
            if (titles[meta.title]) meta.title = titles[meta.title]
            return alertOpen(tokens, idx, options, env, self)
          }
        }
        const escapeHtmlToken = (tokens: { content: string }[], idx: number) => {
          const content = tokens[idx].content
          const escaped = escapeUnknownHtmlTags(content)
          return escaped === content ? content : escaped
        }
        const htmlInline = md.renderer.rules.html_inline
        md.renderer.rules.html_inline = (tokens, idx, options, env, self) => {
          const escaped = escapeHtmlToken(tokens, idx)
          if (escaped !== tokens[idx].content) return escaped
          return htmlInline ? htmlInline(tokens, idx, options, env, self) : self.renderToken(tokens, idx, options)
        }
        const htmlBlock = md.renderer.rules.html_block
        md.renderer.rules.html_block = (tokens, idx, options, env, self) => {
          const escaped = escapeHtmlToken(tokens, idx)
          if (escaped !== tokens[idx].content) return escaped
          return htmlBlock ? htmlBlock(tokens, idx, options, env, self) : self.renderToken(tokens, idx, options)
        }
      }
    },
    head: [
      ['meta', { name: 'robots', content: 'noindex, nofollow' }],
      // Ícono de la pestaña: SVG para los navegadores que lo aceptan, PNG/ICO para Safari y los viejos,
      // y uno grande para cuando alguien guarda el sitio en la pantalla de inicio del celular.
      ['link', { rel: 'icon', type: 'image/svg+xml', href: '/logo.svg' }],
      ['link', { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32.png' }],
      ['link', { rel: 'shortcut icon', href: '/favicon.ico' }],
      ['link', { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' }],
      ['meta', { name: 'theme-color', content: '#4f46e5' }]
    ],
    vite: {
      plugins: [directoryLinkPlugin()],
      resolve: {
        dedupe: ['vue'],
        alias: {
          vue: path.join(vitepressRoot, 'node_modules/vue'),
          'vue/server-renderer': path.join(vitepressRoot, 'node_modules/vue/server-renderer')
        }
      },
      server: {
        fs: { allow: [srcDir, vitepressRoot] }
      }
    },
    locales: {
      root: { label: 'Español', lang: 'es-AR' },
      en: {
        label: 'English',
        lang: 'en',
        link: '/en/',
        description: SITE_DESCRIPTION_EN,
        themeConfig: {
          nav: [
            { text: 'What is an FDE', link: '/en/rol/' },
            { text: 'Interviews', link: '/en/entrevistas/' },
            { text: 'Práctica (ES)', link: '/practica/' },
            { text: 'Ask an agent', link: '/en/agente/' }
          ],
          sidebar: buildEnSidebar(),
          outline: { level: [2, 3], label: 'On this page' },
          docFooter: { prev: 'Previous', next: 'Next' },
          darkModeSwitchLabel: 'Appearance',
          lightModeSwitchTitle: 'Switch to light theme',
          darkModeSwitchTitle: 'Switch to dark theme',
          sidebarMenuLabel: 'Menu',
          returnToTopLabel: 'Back to top',
          langMenuLabel: 'Change language'
        }
      }
    },
    themeConfig: {
      siteTitle: 'FDE',
      langMenuLabel: 'Cambiar idioma',
      logo: '/logo.svg',
      appearance: 'dark',
      outline: { level: [2, 3], label: 'En esta página' },
      search: {
        provider: 'local',
        options: {
          locales: {
            en: {
              translations: {
                button: { buttonText: 'Search', buttonAriaLabel: 'Search' },
                modal: {
                  displayDetails: 'Show details',
                  resetButtonTitle: 'Clear search',
                  backButtonTitle: 'Close',
                  noResultsText: 'No results for',
                  footer: { selectText: 'to select', navigateText: 'to navigate', closeText: 'to close' }
                }
              }
            }
          },
          translations: {
            button: { buttonText: 'Buscar', buttonAriaLabel: 'Buscar' },
            modal: {
              displayDetails: 'Ver detalle',
              resetButtonTitle: 'Limpiar búsqueda',
              backButtonTitle: 'Cerrar',
              noResultsText: 'Sin resultados para',
              footer: {
                selectText: 'para elegir',
                navigateText: 'para navegar',
                closeText: 'para cerrar'
              }
            }
          }
        }
      },
      nav: [
        { text: 'Qué es un FDE', link: '/rol/' },
        { text: 'Entrevistas', link: '/entrevistas/' },
        { text: 'Práctica', link: '/practica/' },
        { text: 'Recursos', link: '/material/' },
        { text: 'Preguntale a un agente', link: '/agente/' }
      ],
      socialLinks: [
        { icon: 'github', link: 'https://github.com/Nicolopez603/fde-guia', ariaLabel: 'GitHub · fde-guia (privado)' }
      ],
      sidebar: buildSidebar(),
      docFooter: {
        prev: 'Anterior',
        next: 'Siguiente'
      },
      darkModeSwitchLabel: 'Apariencia',
      lightModeSwitchTitle: 'Cambiar a modo claro',
      darkModeSwitchTitle: 'Cambiar a modo oscuro',
      sidebarMenuLabel: 'Menú',
      returnToTopLabel: 'Volver arriba'
    }
})
