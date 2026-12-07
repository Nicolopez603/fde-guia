[fde](../README.md) › [Material](README.md) › **Recursos externos**

# Siete recursos gratis para preparar FDE

Siete repos públicos que Reyhan Merekar armó en un post de LinkedIn como lista de material gratis. Los links dieron HTTP 200 el 5/12/2026; los README, la licencia y la fecha del último commit se leyeron el 6/12/2026 (America/Buenos_Aires).

Esta página es un **resumen propio**: qué es cada uno, para qué ronda de este repo sirve, y en qué momento de tu preparación conviene usarlo (al empezar, mientras practicás las rondas, o cuando ya tengas un proyecto). No está copiado el contenido de esos repos. Las citas, si aparecen, son cortas.

> [!WARNING]
> El post dice que los avisos de FDE «subieron más de 1.000% este año», **sin citar fuente**. Es una afirmación del autor del post, no un dato que hayamos podido chequear. No la uses en una entrevista como si fuera un número verificado.

Prioridad, en este repo: **imprescindible** (entra en la práctica de una ronda que ya tenemos), **útil** (suma, pero no reemplaza lo que ya está acá ni el curso), **opcional** (para cuando estés en un proyecto o en el día a día, no para el primer mes de entrevista).

## Vista rápida

| Recurso | Prioridad | Para qué, en este repo | Cuándo |
| --- | --- | --- | --- |
| [Guía de decomposition (#3)](#3-guía-de-decomposition) | Imprescindible | [Decomposition interview](../practica/decomposition-interview/README.md) y [case study](../practica/case-study/README.md) | Desde el principio, junto con los simulacros de esas rondas |
| [Handbook de entrevistas (#4)](#4-handbook-de-entrevistas) | Útil | Loops en [`entrevistas/loops-por-empresa.md`](../entrevistas/loops-por-empresa.md), system design, evals | Al empezar (loops y preguntas); después, para RAG, agentes y evals |
| [Notebooks en Colab (#2)](#2-notebooks-en-colab) | Útil | La parte técnica: APIs, RAG, evals, agentes, *serving* | Al empezar, para no llegar en blanco a un curso técnico; después, como laboratorio |
| [Awesome FDE Roadmap (#1)](#1-awesome-fde-roadmap) | Útil | Case study / discovery: marco C.A.S.E. y plantilla de *site survey* | Al practicar un case de 45 min, o un discovery tipo «primera semana» |
| [The FDE Handbook (#7)](#7-the-fde-handbook) | Útil | El trabajo en el cliente: discovery, producción, *handoff* | Cuando armes un proyecto de punta a punta, o tomes un curso de trabajo con clientes |
| [Skills de rpraharaj (#6)](#6-skills-de-rpraharaj) | Opcional | Debugging, take-home, un repo ajeno, el proyecto final | Cuando tengas un codebase real delante, no para leer de corrido |
| [FDEstack (#5)](#5-fdestack) | Opcional | Día a día con Claude Code (discovery, alcance, POC) | Si ya usás Claude Code en un proyecto o en un trabajo con un cliente |

## 1. Awesome FDE Roadmap

[pierpaolo28/Awesome-FDE-Roadmap](https://github.com/pierpaolo28/Awesome-FDE-Roadmap) — MIT. Último commit: 13/9/2026.

Una guía larga en un solo README: stack, un currículum por fases, playbook técnico (con mucho foco en Google Cloud), y una sección de entrevistas. Sirve sobre todo por dos piezas concretas, no por leerlo de punta a punta:

- El marco **C.A.S.E.** (cuatro pasos para un case): aclarar (datos, seguridad, qué es «listo»), armar el flujo, marcar el *delta* (lo que el producto no hace solo y hay que pegar vos) y definir cómo lo evaluás. Enlace: [sección The "C.A.S.E". Framework](https://github.com/pierpaolo28/Awesome-FDE-Roadmap#-the-case-framework-for-fde-interviews) en el README.
- Plantillas para copiar, en particular el ***site survey*** (relevamiento de la primera semana: de dónde salen los datos, qué restricciones hay, cuál es el hueco del producto, y un logro chico para la semana 2). Enlace: [Artifact Templates / Site Survey](https://github.com/pierpaolo28/Awesome-FDE-Roadmap#-artifact-templates-copy-paste).

**Cuándo usarlo.** En un [case study](../practica/case-study/README.md), *después* de los primeros 10 minutos de preguntas, para no saltar a dibujar un sistema. El *site survey* sirve para practicar discovery (por ejemplo, junto al [SOW de una página](../practica/case-study/ejercicios/nivel-3/11-sow-una-pagina.md)), no como respuesta recitada en una entrevista. Ojo: varios ejemplos del README están pensados para GCP; no los tomes como *el* stack de todas las empresas.

## 2. Notebooks en Colab

[calmrocks/ai-engineer-notebooks](https://github.com/calmrocks/ai-engineer-notebooks) — MIT. Último commit: 28/11/2026.

Cuadernos de Colab, sin casarse con un framework, en este orden: setup y cuidado del gasto, APIs de modelos (prompts, salida estructurada, *tools*, streaming), bases de evals, RAG, evals más serios, agentes (un loop escrito de cero), adaptación, seguridad, operaciones, *serving*, system design, y un capstone. Cada notebook instala lo suyo y termina con ejercicios.

**Cuándo usarlo.** Es el mejor laboratorio gratis de esta lista para la parte técnica. No reemplaza un programa de preparación ni un curso. Al empezar, recorré por lo menos APIs → RAG → evals → un agente, a la par del [proyecto de evals con τ-bench](../portfolio/evals-atencion-al-cliente.md). Más adelante, usalo cuando un tema de tu curso se quede corto en práctica. Vas a necesitar una API key de un proveedor: no dejes claves en este repo.

## 3. Guía de decomposition

[pingananth/fde-decomp-interview-guide](https://github.com/pingananth/fde-decomp-interview-guide) — MIT. Último commit: 24/11/2026.

Una guía corta, hecha para las rondas de *decomposition* y de simulación con cliente. Trae una rúbrica de **7 señales**, un marco de cinco pasos, preguntas de práctica y una nota de empresas. El fallo que más marca: proponer una solución (el ejemplo que usan es «armaría un dashboard») en los **primeros dos minutos**, sin aclarar el problema. Eso es la señal 1, en débil.

Esta ronda del repo ya tiene su propia rúbrica (priorizar, compañero, cliente, giro). Cómo se contrastan las 7 señales está escrito en el [README de decomposition](../practica/decomposition-interview/README.md#las-7-señales-de-la-guía-externa).

**Cuándo usarlo.** Imprescindible al ensayar [decomposition](../practica/decomposition-interview/README.md) y útil también en un [case](../practica/case-study/README.md) más «Palantir» (problema vago, sin el role-play compañero → cliente). Leé la rúbrica una vez y después practicá con nuestras consignas; no memorices la tabla.

## 4. Handbook de entrevistas

[bicced/ai-engineer-interview-handbook](https://github.com/bicced/ai-engineer-interview-handbook) — CC BY 4.0 (se puede reusar con atribución). Último commit y release `v2026.11`: 3/11/2026.

Un handbook en Markdown (12 temas: del rol a loops por empresa, más banco de preguntas y flashcards) y un **PDF de 113 páginas** en los [releases](https://github.com/bicced/ai-engineer-interview-handbook/releases/latest/download/ai-engineer-fde-interview-handbook.pdf) (comprobado el 6/12/2026: el archivo existe y se descarga). El contenido de los loops se pudo leer en el Markdown de [`topics/12-companies.md`](https://github.com/bicced/ai-engineer-interview-handbook/blob/main/topics/12-companies.md); no hizo falta transcribir el PDF.

Cubre LLM, *prompts*, RAG, agentes y MCP, evals, producción, system design, behavioral de FDE, un playbook por tipo de ronda, y procesos de Anthropic, OpenAI, Palantir y otras. Separa lo oficial de lo que cuentan candidatos, y fecha las fuentes. Un resumen de lo que dice de esos tres loops, y en qué se diferencia de lo que ya está en este repo, está en [`entrevistas/loops-por-empresa.md`](../entrevistas/loops-por-empresa.md#un-handbook-de-noviembre-de-2026).

**Cuándo usarlo.** Al empezar, para loops y para ensayar preguntas en voz alta. Más adelante, los temas de RAG, agentes y evals. No pisa los relatos que ya tenemos: es otra fuente, compilada, de noviembre de 2026.

## 5. FDEstack

[Dan-Cleary/fdestack](https://github.com/Dan-Cleary/fdestack) — MIT. Último commit: 19/5/2026 (el más viejo de los siete).

Un pack de *skills* para Claude Code, pensado para el trabajo en el cliente: contexto, discovery, alcance, cómo hablar del valor, un POC, integración, triage y una retrospectiva. Se apoya en un repo de operaciones tuyo (git), no en un servicio externo.

**Cuándo usarlo.** Opcional. No es material de entrevista de la primera semana. Si ya usás Claude Code en un proyecto (Henry, un proyecto final, un trabajo con un cliente), puede ordenar notas y no perder el hilo. Revisá el README: el pack no se actualiza desde mayo de 2026.

## 6. Skills de rpraharaj

[rpraharaj/forward-deployed-engineer](https://github.com/rpraharaj/forward-deployed-engineer) — MIT. Último commit: 27/10/2026.

**50** *skills* de Claude Code, en **7 packs** (`fde-core` es el más grande; después data, migración, operate, platform, AI y product). El foco es aterrizar en un codebase que no conocés y llevar el trabajo hasta que quede en producción, en más de un stack. El README dice que lo probaron en frío contra tres stacks.

**Cuándo usarlo.** Opcional. Sirve cuando tengas un repo ajeno adelante (debugging, take-home, el learning de Palantir, un proyecto propio). No hace falta instalar los 50 de una. Empezá por el pack *core* si te hace falta.

## 7. The FDE Handbook

[RichardXu001/the-fde-handbook](https://github.com/RichardXu001/the-fde-handbook) — licencia propia, no es MIT ni CC. Último commit: 10/9/2026.

Libro gratis de Richard Xu (许良), en inglés y en chino: 28 capítulos (rol, discovery, de un prototipo a producción, bases de ingeniería, adopción y *handoff*, negocio, equipos). El PDF en inglés está en el repo: [`The-FDE-Handbook-Richard-Xu.pdf`](https://github.com/RichardXu001/the-fde-handbook/blob/master/The-FDE-Handbook-Richard-Xu.pdf). También está el texto en `en/`. El *handoff* (dejar el sistema para que el cliente lo pueda operar) está en la cuarta parte, sobre todo el capítulo 17.

**Licencia (importante).** El README y el archivo LICENSE permiten lectura personal, estudio, citas y compartir **no comercial**, con atribución a Richard Xu. El uso comercial pide permiso escrito. En este repo solo hay un resumen y el enlace; no está el PDF ni el texto del libro.

**Cuándo usarlo.** Útil como lectura de fondo, a la par de las [notas del libro de Gayle](libro-fde-oreilly/README.md), cuando tu preparación pase de la entrevista al trabajo en el cliente (un curso, o un proyecto de punta a punta). No es un banco de loops.

## Cómo no ahogarse

1. **Al empezar:** la [guía de decomposition](#3-guía-de-decomposition) + las consignas de este repo; el [handbook #4](#4-handbook-de-entrevistas) para loops y preguntas; los [notebooks](#2-notebooks-en-colab) un rato por semana.
2. **Mientras practicás y cursás:** notebooks y handbook en los temas del curso; el [Roadmap](#1-awesome-fde-roadmap) y el [libro de Xu](#7-the-fde-handbook) cuando toque discovery, un relevamiento o un *handoff*.
3. Los dos packs de *skills* (#5 y #6), solo si ya estás dentro de un repo o de un engagement.

---

[← Material](README.md) · [Libro FDE →](libro-fde-oreilly/README.md)
