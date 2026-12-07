[Práctica](../README.md) › **DSA / live coding**

# DSA y live coding

Si podés escribir código correcto bajo tiempo, comunicar mientras pensás, y usar o no usar IA según las reglas. Silver describe live coding de 45–60 min y challenges automáticos (HackerRank, CodeSignal, etc.) como filtro temprano, a menudo nivel easy, con reloj estricto. Fuentes: [Automated challenges](https://docs.silver.dev/interview-ready/live-coding/automated-challenges).

## Empezá acá

1. [¿Hay elementos duplicados?](ejercicios/nivel-1/11-elementos-duplicados.md)
2. [Two Sum](ejercicios/nivel-1/12-two-sum.md)
3. [Paréntesis válidos](ejercicios/nivel-1/13-parentesis-validos.md)

Son calentamientos inventados (tipo NeetCode easy), no un enunciado de un loop FDE. Hay una [solución explicada](ejemplos/01-elementos-duplicados.md) del primero (spoiler).

## Ruta (nivel 1 → 4)

Los niveles son una ruta de este repo, no una rúbrica de empresa. Los calentamientos o la práctica general están etiquetados en el archivo.

**Nivel 1 — Básico.** Formato: repetir el enunciado, un ejemplo, complejidad. Problems easy de arrays, hashing y stacks (arranque de Interview Ready; el entregable de Silver es «las 20 easy en Python»).

1. [Elementos duplicados](ejercicios/nivel-1/11-elementos-duplicados.md)
2. [Two Sum](ejercicios/nivel-1/12-two-sum.md)
3. [Paréntesis válidos](ejercicios/nivel-1/13-parentesis-validos.md)

Pasá al 2 cuando: los tres, en Python, en un editor simple o un doc, en ~20–25 min cada uno, con bordes y complejidad en voz alta. Después, las 20 easy del curso (práctica general; no están como archivos acá).

**Nivel 2 — Intermedio.** Un problema de 25–35 min al estilo de un screen FDE (strings, API, parser, balanceo). Comunicá mientras pensás.

1. [Palabras en todas las oraciones](ejercicios/nivel-2/01-palabras-en-todas-las-oraciones.md)
2. [Parsear JSON en Python](ejercicios/nivel-2/09-parsear-json.md)
3. [Cliente de una API con paginación](ejercicios/nivel-2/06-cliente-api-paginacion.md)
4. [Distribuir requests entre servidores](ejercicios/nivel-2/03-balancear-requests.md)

Pasá al 3 cuando: en 60 min cerrás dos de este nivel, con casos borde, sin quedarte 10 minutos en silencio (motivo de rechazo en un coding de Palantir, según el loop).

**Nivel 3 — Avanzado.** Grafos, intervalos, Trie y el follow-up de «cómo lo aplicarías».

1. [Canchas de tenis](ejercicios/nivel-3/08-canchas-de-tenis.md)
2. [Referencias circulares](ejercicios/nivel-3/07-referencias-circulares.md)
3. [Convertir identificadores](ejercicios/nivel-3/04-convertir-identificadores.md)
4. [Autocomplete con Trie](ejercicios/nivel-3/05-autocomplete-trie.md)
5. [Camino más corto en una grilla](ejercicios/nivel-3/02-camino-mas-corto-grilla.md)

Pasá al 4 cuando: en 40–45 min llegás a un algoritmo correcto, complejidad, y un follow-up de diseño o escala.

**Nivel 4 — Entrevista FDE.** Formato de un OA: 3 problemas en 60 min (2 easy, 1 medium; relatos de Palantir Londres / ElevenLabs CodeSignal). Reloj estricto.

1. [Simulacro de 60 min](ejercicios/nivel-4/10-simulacro-60-min.md)

Pasá cuando: terminás los dos easy y dejás un medium con un enfoque correcto (aunque no esté perfecto), dentro de la hora, al menos dos veces.

Además, práctica general (no son archivos de este repo): [NeetCode roadmap](https://neetcode.io/roadmap) y [Tech Interview Handbook](https://www.techinterviewhandbook.org/coding-interview-study-plan/). Útiles para las 20 easy de Silver (entregable al 20/12). Un problema tipo «Subarray Sum Equals K» se *parece* a un relato de DevRev; el enunciado de LeetCode no es el oficial de esa empresa.

## Plantilla (45–60 min)

1. Repetir el enunciado y un ejemplo; preguntar constraints (n, memoria, si hay que mutar in-place).
2. Fuerza bruta y complejidad.
3. Enfoque mejorado; escribir; casos borde.
4. Complejidad final tiempo/memoria (te lo preguntan también con IA habilitada).
5. Si hay tiempo: un test o un seguimiento a mano.

No te quedes 10 minutos charlando en un coding de 30 con corte estricto. Cómo lo corren (Palantir, Google, ElevenLabs, etc.): [preguntas reales](../../entrevistas/preguntas-reales.md). Materiales: [`materiales.md`](materiales.md). Log: [`intentos/LOG.template.md`](intentos/LOG.template.md).

---

[← Recruiter screening](../recruiter-screening/README.md) · [System design →](../system-design/README.md)
