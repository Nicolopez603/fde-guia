# Materiales — system design

Links chequeados el 27/11/2026.

| Recurso | Tipo | Gratis/pago | Por qué te sirve | Chequeo |
| --- | --- | --- | --- | --- |
| [System Design Primer](https://github.com/donnemartin/system-design-primer) | Repo / guía | Gratis | Base clásica (APIs, caches, colas) para no llegar en blanco a una ronda mixta; no reemplaza el diseño de agentes | 200 |
| [ByteByteGo](https://bytebytego.com/) | Newsletter + curso | Hay material visible y oferta paga; **precio no anotado** (no lo confirmé en la ficha) | Diagramas de sistemas; Silver menciona este tipo de material teórico | 200 |
| [Grokking the System Design Interview](https://www.educative.io/courses/grokking-the-system-design-interview) (Educative) | Curso | Pago (Educative). Silver lo menciona como material recomendado en SilverEd. **Precio no anotado.** | Formato de la entrevista; no es un diseño de agentes | 200 |
| [Hello Interview](https://www.hellointerview.com/) | Práctica | Silver dice que es pago y que hay un challenge gratis (Bit.ly). **Precio no anotado.** | Silver lo recomienda para el formato; usalo si el filtro de SD pesa en el target | 200 |
| [System design meta — Silver](https://docs.silver.dev/interview-ready/system-design-interviews/system-design-meta) | Guía (ES) | Incluida en IR | Cómo evalúan y las «escuelas» de entrevistador (teórico / pragmático / auténtico) | 200 |
| [OpenSea case — Silver](https://docs.silver.dev/interview-ready/system-design-interviews/open-sea) | Caso (ES) | Incluida en IR | Un case study de SD en el programa | docs.silver.dev |
| [Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) | Artículo | Gratis | Contexto, tools y agentes; calza con Google/Anthropic | 200 (redirige a /research/…) |
| [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) | Artículo | Gratis | Patrones de agentes; encaja con tu gap de un agent loop en Python puro | 200 |
| [OpenAI, Agents](https://developers.openai.com/api/docs/guides/agents) | Docs | Gratis | Cómo piensan agents en el producto que vas a integrar | 200 |
| [OpenAI, Evals](https://developers.openai.com/api/docs/guides/evals) | Docs | Gratis | Cómo hablar de evals en un diseño, no solo de prompts | 200 |
| [Chip Huyen, AI Engineering](https://huyenchip.com/books/) | Libro | Pago (O'Reilly / Amazon, según su sitio). **Precio no anotado.** | RAG, evals, agentes, deploy; es el tipo de diseño que te piden, no un frontend pesado | 200 (huyenchip.com/books/) |
| [Arize, evaluation pipeline](https://arize.com/glossary/evaluation-pipeline/) | Glosario | Gratis | Vocabulario de evals para el hito del 31/3 | 200 |
| [Guía FDE interviews 2026](https://www.sundeepteki.org/advice/the-definitive-guide-to-forward-deployed-engineer-interviews-in-2026) | Guía | Gratis (web) | Cómo se ven estas rondas en FDE | 200 |

Salteá tracks profundos de frontend/backend, Spark y Kubernetes en roadmap.sh; usalo como checklist: [roadmap.sh/FDE](https://roadmap.sh/forward-deployed-engineer) (200).

Notas de estudio del libro de Gayle (cap. 2, working set y costo cuando la factura no está a tu nombre): [`../../material/libro-fde-oreilly/02-el-deployment-stack.md`](../../material/libro-fde-oreilly/02-el-deployment-stack.md). Ejercicio inventado: [costo de un workload de LLM](ejercicios/nivel-3/13-costo-workload-llm.md).

## Interactivo

Herramientas reales para **practicar** esta ronda (pizarra, coding pad, mocks con pares o con IA). Links chequeados el 27/11/2026. Gratis o pago solo si la página lo decía en ese chequeo. Un 403 o 429 es un bloqueo del checker, no prueba de que el producto no exista.

| Recurso | Tipo | Gratis/pago | Por qué te sirve | Chequeo |
| --- | --- | --- | --- | --- |
| [Excalidraw](https://excalidraw.com/) | Pizarra | No anoto gratis/pago: la app abre en el browser; no confirmé un plan en este chequeo | Para dibujar el diseño o el modelo del caso, como en una ronda | 200 |
| [Hello Interview Practice](https://www.hellointerview.com/practice) | Guided practice (redirige a `/practice/overview`) | En esa página, el 27/11/2026, Premium figuraba como «1 Month Access $59» (el descuento aparecía como «undefined% off»; no lo tomo como dato). Silver, en material previo de este repo, menciona un challenge gratis de Bit.ly | Práctica guiada de system design; no es el enunciado de un loop FDE | 200 |
| [interviewing.io](https://interviewing.io/) | Mocks con ingenieros | Precio no anotado. En este chequeo, `/mock-interviews` y `/pricing` devolvieron 404; vinculo solo la home | Mocks reales; sirve para system design, coding o behavioral según el slot | 200 (solo la home) |
| [Aced](https://www.aced.io/) (antes Exponent) | AI interviewer y mocks entre pares (lo dice la home) | Precio no anotado. `/mocks` devolvió 404 en este chequeo; vinculo solo la home | Mocks de FDE, behavioral y take-home; no afirmamos el precio ni un cupo gratis | 200 (solo la home) |
| [Pramp](https://www.pramp.com/) | Practice Mock Interviews | No invento si es gratis ni el precio (la home y el dashboard dieron 200) | Mocks con pares, útil para live coding, behavioral o un pitch | 200 |
| [Interview Ready (docs)](https://docs.silver.dev/interview-ready) | Programa / docs (ES) | Incluida en IR (precio no verificado) | Lecciones y previews en español del formato de cada ronda | 200 |

Para esta ronda, el canal principal de práctica es la pizarra (Excalidraw) más un mock de diseño. Hello Interview Practice es el único de esta lista donde vi un precio puntual ($59 / mes) el 27/11/2026.
