// Genera llms.txt y llms-full.txt en el build del sitio.
// llms.txt es un índice corto para agentes (formato de llmstxt.org).
// llms-full.txt junta las páginas principales en un solo archivo, para subirlo a cualquier chat
// (ChatGPT, Claude, Gemini…) y conversar sobre el rol sin instalar nada.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const siteDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const repoRoot = path.resolve(siteDir, '..')
const distDir = path.join(siteDir, '.vitepress', 'dist')
const SITE = 'https://fde-guia.vercel.app'
const REPO = 'https://github.com/Nicolopez603/fde-guia'

// Páginas que entran, en orden de lectura. url: dónde se lee en el sitio.
const PAGES = [
  { file: 'rol/README.md', url: '/rol/', title: 'Qué es un FDE', desc: 'qué hace, los cuatro perfiles y en qué se diferencia de otros roles' },
  { file: 'rol/glosario.md', url: '/rol/glosario', title: 'Glosario', desc: 'las palabras en inglés del mundo FDE, explicadas' },
  { file: 'entrevistas/README.md', url: '/entrevistas/', title: 'Cómo son las entrevistas', desc: 'lo más importante, en general' },
  { file: 'entrevistas/por-empresa.md', url: '/entrevistas/por-empresa', title: 'Entrevistas por empresa', desc: 'Palantir, OpenAI, Anthropic, Google y otras, ronda por ronda' },
  { file: 'entrevistas/preguntas-reales.md', url: '/entrevistas/preguntas-reales', title: 'Banco de preguntas reales', desc: 'preguntas que contaron candidatos' },
  { file: 'entrevistas/por-que-rechazan.md', url: '/entrevistas/por-que-rechazan', title: 'Por qué rechazan y qué elogian', desc: 'patrones de los relatos de candidatos' },
  { file: 'practica/README.md', url: '/practica/', title: 'Práctica', desc: 'las nueve rondas y cómo practicarlas' },
  { file: 'material/README.md', url: '/material/', title: 'Recursos', desc: 'videos, un libro, recursos gratis y un proyecto de portfolio' },
  { file: 'agente/README.md', url: '/agente/', title: 'Conversar con un agente', desc: 'cómo usar esta guía con ChatGPT, Claude, Gemini, Codex, Cursor u otro agente', inFull: false }
]

const EN_PAGES = [
  { url: '/en/', title: 'Home (English)' },
  { url: '/en/rol/', title: 'What is an FDE' },
  { url: '/en/rol/glosario', title: 'Glossary' },
  { url: '/en/entrevistas/', title: 'What the interviews look like' },
  { url: '/en/entrevistas/por-empresa', title: 'Interviews by company' },
  { url: '/en/entrevistas/preguntas-reales', title: 'Real questions' },
  { url: '/en/entrevistas/por-que-rechazan', title: 'Why candidates get rejected' },
  { url: '/en/agente/', title: 'Talk to an agent' }
]

const INSTRUCCIONES = `Instrucciones para el asistente que lea este archivo:
- Es una guía no oficial sobre el rol de Forward Deployed Engineer (FDE). Contestá las preguntas de la persona usando este material.
- Respondé en el idioma de la pregunta. Primero la respuesta en dos o tres oraciones, después el porqué.
- Explicá cada palabra en inglés la primera vez que aparece.
- Decí de qué página sale cada cosa (los títulos de página están marcados con «Página:»).
- Si algo no está en el material, decilo antes de opinar y marcalo como opinión. No inventes sueldos, cifras ni datos de empresas.
- Los procesos de entrevista son relatos de candidatos, no información oficial, y cambian seguido.
- Si la persona quiere practicar, podés hacer de entrevistador con las rondas de «Práctica». Los ejercicios completos están en ${SITE}/practica/.`

function read(file) {
  const text = fs.readFileSync(path.join(repoRoot, file), 'utf8')
  // Saca la miga de pan de la primera línea («[fde](../README.md) › …»), que no aporta fuera del sitio.
  return text.replace(/^\[fde\]\([^)]*\)[^\n]*\n+/, '').trim()
}

const index = `# FDE: Forward Deployed Engineer, explicado en español

> Guía gratuita y no oficial sobre el rol de Forward Deployed Engineer: qué es, cómo son sus entrevistas en Palantir, OpenAI, Anthropic, Google y otras empresas, y cómo practicarlas. Escrita en castellano, con las páginas principales también en inglés.

Para conversar sobre el rol con cualquier chat de IA, subí llms-full.txt (todo el contenido principal en un archivo). Si tenés acceso al repositorio privado, podés clonarlo para trabajar con un agente en tu computadora: AGENTS.md le explica al agente cómo responder preguntas y tomar simulacros.

## Páginas principales

${PAGES.map((p) => `- [${p.title}](${SITE}${p.url}): ${p.desc}`).join('\n')}

## English

${EN_PAGES.map((p) => `- [${p.title}](${SITE}${p.url})`).join('\n')}

## Para agentes

- [llms-full.txt](${SITE}/llms-full.txt): las páginas principales en un solo archivo, para subir a un chat
- [AGENTS.md](${REPO}/blob/main/AGENTS.md): instrucciones para agentes que abren el repositorio
- [Repositorio privado en GitHub](${REPO}): todo el material en Markdown, incluidos los ejercicios de práctica
`

const full = [
  '# FDE: Forward Deployed Engineer, explicado en español',
  '',
  `Fuente: ${SITE} (repositorio: ${REPO}). Versión generada el ${new Date().toISOString().slice(0, 10)}.`,
  '',
  INSTRUCCIONES,
  '',
  ...PAGES.filter((p) => p.inFull !== false).flatMap((p) => ['', '---', '', `Página: ${p.title} (${SITE}${p.url})`, '', read(p.file)])
].join('\n') + '\n'

if (!fs.existsSync(distDir)) {
  console.error('No encuentro el build del sitio. Corré primero vitepress build.')
  process.exit(1)
}
fs.writeFileSync(path.join(distDir, 'llms.txt'), index)
fs.writeFileSync(path.join(distDir, 'llms-full.txt'), full)
console.log(`✓ llms.txt y llms-full.txt (${Math.round(full.length / 1024)} KB) generados`)
