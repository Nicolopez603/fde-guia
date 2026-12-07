[fde](../../../../README.md) › [Práctica](../../../README.md) › [System design](../../README.md) › [Nivel 3 — Avanzado](../../README.md#nivel-3) › **06. Búsqueda semántica**

# Búsqueda semántica de productos de Amazon para ChatGPT

Práctica de system design / defensa de un take-home (45–60 min de diseño, o el take-home aparte) a partir de un relato de OpenAI FDE de 05/2026: búsqueda semántica sobre productos de Amazon para que ChatGPT la use, y qué tan específica tiene que ser según la intención.

**Nivel 3 — Avanzado** · [Ruta de la ronda](../../README.md#nivel-3)

> [!NOTE]
> **Nivel 3 — Avanzado.** Lo que entrena este nivel y el criterio para subir están en el [README de la ronda](../../README.md#niveles).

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

**Fuente:** OpenAI, relato propio, 05/2026, Aced vía toptechtransition: [experiences.toptechtransition.com/e/openai-forward-deployed-engineer-interview-0b9c09](https://experiences.toptechtransition.com/e/openai-forward-deployed-engineer-interview-0b9c09). Ver [`loops-por-empresa.md`](../../../../entrevistas/loops-por-empresa.md) y el [banco](../../../../entrevistas/preguntas-reales.md). Hay un ejercicio hermano en [take-home](../../../take-home/ejercicios/nivel-4/03-busqueda-semantica-amazon.md), con el mismo origen, enfocado en la entrega.

**Lo que reporta la fuente:** take-home de una semana, búsqueda semántica sobre productos de Amazon para que ChatGPT la use; se entrega código y una app andando. En la defensa te preguntan por el caso de uso, por qué tomaste cada decisión y **qué tan específica tiene que ser la búsqueda**. Un take-home de OpenAI que no compilaba aparece como motivo de rechazo en este repo: si lo implementás, tiene que correr.

> [!IMPORTANT]
> El [banco de preguntas](../../../../entrevistas/preguntas-reales.md) aclara que las fuentes reportan **el tema o un resumen**, no el texto oficial de la entrevista. Abajo se cita exactamente lo que sí está en la fuente. **El resto de esta página es una consigna reconstruida / un ejemplo parecido inventado** para que puedas practicar. No afirmamos que la empresa haya pedido estos detalles.

## 2. Contexto del cliente

*El dominio (productos de Amazon + ChatGPT) sí está en la fuente. El usuario y las métricas de abajo son un recorte inventado para practicar.*

Un usuario le pide a ChatGPT algo como «necesito un regalito para una persona que empieza a correr» o «el cable exacto de este modelo». El sistema tiene que recuperar productos y devolver algo útil: a veces un set amplio, a veces un ítem preciso. No tenés el catálogo real de Amazon en esta práctica: usá un corpus chico y decilo.

## Para entender la consigna

> [!NOTE]
> Los videos son de un **problema parecido**, no el enunciado oficial de una empresa ni de este loop. Si hay diagrama, muestra el escenario como lo ve el cliente (o un ejemplo de entrada/salida), **no la solución**.

### Escenario, como lo ve el cliente

```mermaid
flowchart LR
  User["Usuario en un chat\ntipo ChatGPT"] -->|"query vaga o específica"| Search["Búsqueda semántica\n(a diseñar)"]
  Catalog["Catálogo de productos"] --> Search
  Search -->|"productos ranqueados\n+ señal de especificidad"| User

```

### Videos

1. **[AI Engineer System Design Interview: Design a RAG System](https://www.youtube.com/watch?v=Gvqu0YXxlto&t=373s)** (EN, ~11 min). DataInterview. Empieza en 06:13 (`t=373s`), capítulo «Step 4: Retrieval», verificado en los capítulos del video el 27/11/2026. Retrieval, híbrido y rerank en un diseño de RAG; calza con especificidad vs. recall.
2. **[Design YouTube Recommendation System: Systems Design Interview with a Google Engineer](https://www.youtube.com/watch?v=qHNlmSnxal0&t=256s)** (EN, ~66 min). interviewing.io. Empieza en 04:16 (`t=256s`), capítulo «Requirements gathering and business objectives», verificado en los capítulos del video el 27/11/2026. Mock de un sistema de recomendación/búsqueda: cómo arrancan por requisitos de negocio.
3. **[How to Answer Any System Design Interview (The Delivery Framework)](https://www.youtube.com/watch?v=FkLAEAcQXcc&t=51s)** (EN, ~14 min). Hello Interview. Empieza en 00:51 (`t=51s`), capítulo «The Delivery Framework», verificado en los capítulos del video el 27/11/2026. El marco para no saltar al modelo de embeddings sin aclarar el job-to-be-done.

## 3. El pedido

Diseñá (y, si lo hacés como take-home, implementá un recorte de) la búsqueda. El punto que la fuente marca en la defensa: **qué tan específica es la búsqueda según la intención**. Explicá cómo detectás o inferís esa intención y cómo cambia el retrieval (recall amplio vs. un SKU).

## 4. Requisitos

Funcionales (el recorte de intención sí está inspirado en la fuente; el detalle es inventado):

- Indexar un corpus de productos (título, atributos, descripción).
- Dado un pedido en lenguaje natural, devolver una lista ranqueada.
- Ajustar qué tan estrecha es la búsqueda según la intención (exploratoria vs. precisa).
- Poder explicar una decisión de diseño (por qué semántica, por qué un filtro estructurado, por qué un híbrido).

No funcionales: una app o un endpoint que corre; latencia aceptable en un corpus chico; no alucinar un producto que no está en el índice.

## 5. Restricciones

*Inventadas, más lo de «código y app andando» de la fuente.*

- Datos: un dump o un subset, no la API real de Amazon ni datos que no puedas compartir. Sin secretos en el repo.
- Latencia: en el corpus de práctica, una consulta en un par de segundos.
- Compliance: no scrapees ni subas un catálogo que no te pertenece a un repo público.
- Presupuesto / tiempo: si lo pensás como take-home, acotá el MVP (el relato habla de 1 semana; otros comentarios de OpenAI hablan de 4–15 h; no lo tomes como cifra única).

## 6. Preguntas que deberías hacer

- ¿La «especificidad» la decide un clasificador de intención, el propio LLM, o reglas?
- ¿Hay filtros estructurados (precio, marca, talle) además del vector?
- ¿Qué es un buen resultado: un click, un add-to-cart, o que el usuario no reformule?
- ¿Qué hacés cuando no hay un match bueno?
- ¿ChatGPT llama a tu API como tool y después redacta, o mostrás cards?

## 7. Qué suele evaluar el entrevistador

En el relato: decisiones de diseño, el caso de uso y la especificidad según intención, más que un ranking perfecto. También, en este repo, que lo entregado **corra**. La [plantilla](../../README.md) ayuda a hablar de retrieval, evals y fallback.

## 8. Giros y repreguntas

- «Traeme *ese* cargador y no uno parecido.» ¿Cómo evitás un vector que devuelve «parecidos»?
- «Necesito ideas para un regalo de 30 dólares.» ¿Cómo abrís la búsqueda a propósito?
- El catálogo tiene 100× más ítems. ¿Qué se rompe (índice, latencia, precisión)?

## 9. Tiempo

Como system design: 45–60 min. Como take-home: ver la [consigna hermana](../../../take-home/ejercicios/nivel-4/03-busqueda-semantica-amazon.md).

<details>
<summary>Pistas (no es la solución)</summary>

- Intent: una rama «preciso» (SKU, modelo, «el mismo que…») con filtros duros; una rama «exploratoria» con semántica amplia y diversidad.
- Híbrido (léxico + vector) suele ser más fácil de defender que solo embeddings.
- Evals: un set de queries etiquetadas (preciso vs. amplio) y un «el producto no está» que no debería alucinar.
- README: cómo corre, supuestos, límites, qué harías con más tiempo.

</details>

<details>
<summary>Esquema de respuesta posible (solo outline)</summary>

1. Aclarar: tool de ChatGPT sobre un índice propio; corpus chico.
2. Clasificar o inferir intención; dos modos de retrieval.
3. Ranking, citas (id de producto), fallback «no encontré».
4. Evals y un ejemplo de query de cada modo.
5. Cómo lo mostrarías andando y qué no entra en el MVP.

</details>

---

[← Anterior: Cancelación de suscripción](../nivel-2/08-cancelacion-suscripcion.md) · [Siguiente → Asistente enterprise](04-asistente-enterprise-atlassian.md)
