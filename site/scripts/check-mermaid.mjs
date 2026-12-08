// Revisa que todos los diagramas Mermaid del sitio se puedan leer antes de publicar.
// Si alguno tiene un error de sintaxis, el build falla y dice en qué archivo y en qué diagrama está,
// en vez de publicar una página con el cartel «Syntax error in text».
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const siteDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const repoDir = path.resolve(siteDir, '..')
const SKIP = new Set(['node_modules', 'site', '.git', 'skills'])

// Mermaid espera un navegador. Para solo leer la sintaxis alcanza con esto: el error que nos importa
// (Parse error / Lexical error) aparece antes de que Mermaid necesite el DOM.
const { default: mermaid } = await import('mermaid')

function walk(dir, out = []) {
  for (const name of fs.readdirSync(dir)) {
    if (name.startsWith('.') || SKIP.has(name)) continue
    const full = path.join(dir, name)
    if (fs.statSync(full).isDirectory()) walk(full, out)
    else if (name.endsWith('.md')) out.push(full)
  }
  return out
}

const fence = /^```mermaid[^\n]*\n([\s\S]*?)^```/gm
const problems = []
let total = 0
for (const file of walk(repoDir)) {
  const text = fs.readFileSync(file, 'utf8')
  let match
  let index = 0
  while ((match = fence.exec(text))) {
    index += 1
    total += 1
    const line = text.slice(0, match.index).split('\n').length
    try {
      await mermaid.parse(match[1])
    } catch (error) {
      const message = String(error?.message ?? error)
      // En Node no hay DOM: si falla recién al limpiar el HTML, la sintaxis ya se leyó bien.
      if (/DOMPurify|document is not defined|window is not defined/.test(message)) continue
      problems.push(`${path.relative(repoDir, file)}:${line} (diagrama ${index})\n  ${message.split('\n').slice(0, 4).join('\n  ')}`)
    }
  }
}

if (problems.length) {
  console.error(`\n✗ ${problems.length} de ${total} diagramas Mermaid tienen errores de sintaxis:\n`)
  console.error(problems.join('\n\n'))
  process.exit(1)
}
console.log(`✓ ${total} diagramas Mermaid revisados, sin errores de sintaxis.`)
