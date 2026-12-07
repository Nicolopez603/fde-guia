[fde](../../../../README.md) › [Práctica](../../../README.md) › [Take-home](../../README.md) › [Nivel 4 — Nivel entrevista FDE real](../../README.md#nivel-4) › **03. Búsqueda semántica**

# Take-home: búsqueda semántica sobre productos de Amazon

El mismo tema que el ejercicio de system design, pero acá el entregable es un repo que corre, no un diseño en pizarra. Fuente: OpenAI, 05/2026.

**Nivel 4 — Nivel entrevista FDE real** · [Ruta de la ronda](../../README.md#nivel-4)

> [!NOTE]
> **Nivel 4 — Nivel entrevista FDE real.** Lo que entrena este nivel y el criterio para subir están en el [README de la ronda](../../README.md#niveles).

## En esta página

- [1. Fuente y etiqueta](#1-fuente-y-etiqueta)
- [2. Contexto del cliente](#2-contexto-del-cliente)
- [Para entender la consigna](#para-entender-la-consigna)
- [3. El pedido](#3-el-pedido)
- [4. Requisitos](#4-requisitos)
- [5. Restricciones](#5-restricciones)
- [6. Preguntas que deberías hacer](#6-preguntas-que-deberías-hacer)
- [7. Qué suele evaluar el entrevistador](#7-qué-suele-evaluar-el-entrevistador)
- [8. Giros y repreguntas](#8-giros-y-repreguntas)
- [9. Tiempo](#9-tiempo)
- [Pistas](#pistas-no-es-la-solución)
- [Esquema de respuesta posible](#esquema-de-respuesta-posible-solo-outline)

## 1. Fuente y etiqueta

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** OpenAI, 05/2026: take-home de búsqueda semántica sobre productos de Amazon, y defensa de qué tan específica es según la intención, según [`../README.md`](../../README.md) y el [banco](../../../../entrevistas/preguntas-reales.md). El system design hermano es [`../../system-design/ejercicios/06-busqueda-semantica-amazon.md`](../../../system-design/ejercicios/nivel-3/06-busqueda-semantica-amazon.md). El loop de OpenAI en este repo cita Glassdoor (12/05/2026 y otros) y un take-home de un mes; no transcribe acá el texto oficial del enunciado de Amazon.

**Lo que reporta la fuente:** Take-home de búsqueda semántica sobre productos de Amazon y, en la defensa, qué tan específica es la búsqueda según la intención del usuario. No está el dataset oficial ni la rúbrica.

> [!IMPORTANT]
> El [banco de preguntas](../../../../entrevistas/preguntas-reales.md) aclara que las fuentes reportan **el tema o un resumen**, no el texto oficial de la entrevista, salvo cuando abajo se cita entre comillas lo que sí aparece. **El resto de esta página es una consigna reconstruida / un ejemplo parecido inventado** para practicar. No afirmamos que la empresa haya pedido estos detalles.

## 2. Contexto del cliente

*Inventado para práctica.* Un corpus chico de productos (título, categoría, atributos, texto). Queries de distinto nivel de intención: vagas («algo para correr») y específicas (marca + talle + uso). El usuario llega desde un chat tipo ChatGPT.

## Para entender la consigna

> [!NOTE]
> Los videos son de un **problema parecido**, no el enunciado oficial de una empresa ni de este loop. Si hay diagrama, muestra el escenario como lo ve el cliente (o un ejemplo de entrada/salida), **no la solución**.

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

1. **[How to Prepare for a Product/Technical Take Home Interview](https://www.youtube.com/watch?v=YrrW-pVMDEU&t=185s)** (EN, ~4 min). Aced (formerly Exponent). Empieza en 03:05 (`t=185s`), capítulo «Expect to answer follow-up questions», verificado en los capítulos del video el 27/11/2026. Defensa del take-home (especificidad vs. recall).
2. **[AI Engineer System Design Interview: Design a RAG System](https://www.youtube.com/watch?v=Gvqu0YXxlto&t=373s)** (EN, ~11 min). DataInterview. Empieza en 06:13 (`t=373s`), capítulo «Step 4: Retrieval», verificado en los capítulos del video el 27/11/2026. Retrieval y ranking, el tipo de pipeline a implementar.
3. **[AI Engineer System Design Interview: Design a RAG System](https://www.youtube.com/watch?v=Gvqu0YXxlto&t=588s)** (EN, ~11 min). DataInterview. Empieza en 09:48 (`t=588s`), capítulo «Follow-up 2: Evaluation», verificado en los capítulos del video el 27/11/2026. Cómo hablar de un eval set cuando no hay labels perfectos.

## 3. El pedido

Implementá un prototipo que, dada una query, devuelva productos ranqueados y un criterio de cuán específica fue la intención. Entregá README, cómo correrlo, tests o un eval set chico. Defendé el trade-off de recall vs. precisión. Si no corre, no lo envíes.

## 4. Requisitos

Funcionales: endpoint o CLI de búsqueda; un score o una etiqueta de especificidad; al menos un caso vago y uno específico documentados.

No funcionales: README, reproducibilidad, un eval informal (10–20 queries). Sin scrapear Amazon en vivo si no hace falta: un dataset estático alcanza.

## 5. Restricciones

Timebox de práctica: 8–15 h (en FDE se reportan 4–15 h; un relato de OpenAI habla de un take-home de un mes: no unifiques esos plazos como si fueran el mismo). Sin keys en git. No uses un dump masivo de Amazon.

## 6. Preguntas que deberías hacer

- ¿Hay un dataset provisto?
- ¿Hay que hospedarlo?
- ¿La defensa es una call o un escrito?
- ¿Qué métrica les importa?

## 7. Qué suele evaluar el entrevistador

Criterios de [esta ronda](../../README.md): que corra, README, tests. La fuente suma la defensa de especificidad según intención. No invento la rúbrica de OpenAI.

## 8. Giros y repreguntas

- En la defensa: una query ambigua y otra que parece específica pero el catálogo no tiene match.
- «¿Cómo lo evalúas cuando no hay labels?»

## 9. Tiempo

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

---

[← Anterior: Agente de recetas](../nivel-3/01-agente-recetas-elevenlabs.md) · [Siguiente → Take-home](../../README.md)
