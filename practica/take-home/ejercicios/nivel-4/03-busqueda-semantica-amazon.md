[fde](../../../../README.md) › [Práctica](../../../README.md) › [Take-home](../../README.md) › [Nivel 4 — Nivel entrevista FDE real](../../README.md#nivel-4) › **03. Búsqueda semántica**

# Take-home: búsqueda semántica sobre productos de Amazon

El mismo tema que el ejercicio de system design, pero acá el entregable es un repo que corre, no un diseño en pizarra. Fuente: OpenAI, 05/2026.

**Nivel 4 — Nivel entrevista FDE real** · [Ruta de la ronda](../../README.md#nivel-4)

## Contexto del cliente

*Inventado para práctica.* Un corpus chico de productos (título, categoría, atributos, texto). Queries de distinto nivel de intención: vagas («algo para correr») y específicas (marca + talle + uso). El usuario llega desde un chat tipo ChatGPT.

## Para entender la consigna

### Escenario, como lo ve el cliente

```mermaid
flowchart LR
  User["Usuario en un chat"] -->|"query vaga o específica"| Proto["Prototipo de búsqueda"]
  Catalog["Catálogo estático\nde productos"] --> Proto
  Proto -->|"ranking + especificidad"| User
  Eval["Eval set chico"] -.-> Proto
  Defensa["Defensa 30-45 min"] -.-> Proto

```

### Videos

1. **[How to Prepare for a Product/Technical Take Home Interview](https://www.youtube.com/watch?v=YrrW-pVMDEU&t=185s)** (EN, ~4 min). Aced (formerly Exponent). Empieza en 03:05 (`t=185s`), capítulo «Expect to answer follow-up questions». Defensa del take-home (especificidad vs. recall).
2. **[AI Engineer System Design Interview: Design a RAG System](https://www.youtube.com/watch?v=Gvqu0YXxlto&t=373s)** (EN, ~11 min). DataInterview. Empieza en 06:13 (`t=373s`), capítulo «Step 4: Retrieval». Retrieval y ranking, el tipo de pipeline a implementar.
3. **[AI Engineer System Design Interview: Design a RAG System](https://www.youtube.com/watch?v=Gvqu0YXxlto&t=588s)** (EN, ~11 min). DataInterview. Empieza en 09:48 (`t=588s`), capítulo «Follow-up 2: Evaluation». Cómo hablar de un eval set cuando no hay labels perfectos.

## El pedido

Implementá un prototipo que, dada una query, devuelva productos ranqueados y un criterio de cuán específica fue la intención. Entregá README, cómo correrlo, tests o un eval set chico. Defendé el trade-off de recall vs. precisión. Si no corre, no lo envíes.

## Requisitos

Funcionales: endpoint o CLI de búsqueda; un score o una etiqueta de especificidad; al menos un caso vago y uno específico documentados.

No funcionales: README, reproducibilidad, un eval informal (10–20 queries). Sin scrapear Amazon en vivo si no hace falta: un dataset estático alcanza.

## Restricciones

Timebox de práctica: 8–15 h (en FDE se reportan 4–15 h; un relato de OpenAI habla de un take-home de un mes: no unifiques esos plazos como si fueran el mismo). Sin keys en git. No uses un dump masivo de Amazon.

## Preguntas que deberías hacer

- ¿Hay un dataset provisto?
- ¿Hay que hospedarlo?
- ¿La defensa es una call o un escrito?
- ¿Qué métrica les importa?

## Qué suele evaluar el entrevistador

Criterios de [esta ronda](../../README.md): que corra, README, tests. La fuente suma la defensa de especificidad según intención. No invento la rúbrica de OpenAI.

## Giros y repreguntas

- En la defensa: una query ambigua y otra que parece específica pero el catálogo no tiene match.
- «¿Cómo lo evalúas cuando no hay labels?»

## Tiempo

8–15 h de práctica + una defensa de 30–45 min (simulacro).

<details>
<summary>Pistas (no es la solución)</summary>

- Un eval set de 20 queries bien elegidas vale más que un modelo grande mal medido.
- Separá retrieval, ranking y la etiqueta de intención.
- Documentá fallos, no solo el happy path.

</details>

<details>
<summary>Esquema de respuesta posible (solo outline)</summary>

1. Dataset estático + 20 queries etiquetadas a mano.
2. Pipeline (embed + rank + specificity).
3. README y cómo correrlo.
4. Notas para la defensa.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** OpenAI, 05/2026: take-home de búsqueda semántica sobre productos de Amazon, y defensa de qué tan específica es según la intención, según [`../README.md`](../../README.md) y el [banco](../../../../entrevistas/preguntas-reales.md). El system design hermano es [`../../system-design/ejercicios/06-busqueda-semantica-amazon.md`](../../../system-design/ejercicios/nivel-3/06-busqueda-semantica-amazon.md). El loop de OpenAI en este repo cita Glassdoor (12/05/2026 y otros) y un take-home de un mes; no transcribe acá el texto oficial del enunciado de Amazon.

**Lo que reporta la fuente:** Take-home de búsqueda semántica sobre productos de Amazon y, en la defensa, qué tan específica es la búsqueda según la intención del usuario. No está el dataset oficial ni la rúbrica.

</details>

---

[← Anterior: Agente de recetas](../nivel-3/01-agente-recetas-elevenlabs.md) · [Siguiente → Take-home](../../README.md)
