[fde](../../../../README.md) › [Práctica](../../../README.md) › [Cliente en inglés](../../README.md) › [Nivel 3 — Avanzado](../../README.md#nivel-3) › **04. Evals a un no técnico**

# Explicale a un stakeholder no técnico qué es un eval y por qué no deployás escritura el día uno

Práctica de vocabulario last-mile / Day 2, en inglés. No está reportada con este enunciado exacto en el banco; hay preguntas vecinas (explicarle algo técnico a alguien no técnico; por qué el RAG no garantiza 100%).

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

**Fuente:** Lista de esta ronda: [`../README.md`](../../README.md). Preguntas vecinas en el banco (Cliente simulado): «Contale a alguien no técnico un tema técnico que elijas» (Sierra, Aced, 2026); «Explicale a un VP no técnico por qué el RAG no puede garantizar 100% de precisión» (compilado Aced, no es de primera mano). Aced no es prueba de que una empresa lo pregunte así.

**Lo que reporta la fuente:** Este enunciado (eval + no escribir en el core el día uno) es práctica de esta ronda. Las vecinas de Aced están marcadas como compilado / no primera mano cuando corresponde.

> [!IMPORTANT]
> El [banco de preguntas](../../../../entrevistas/preguntas-reales.md) aclara que las fuentes reportan **el tema o un resumen**, no el texto oficial de la entrevista, salvo cuando abajo se cita entre comillas lo que sí aparece. **El resto de esta página es una consigna reconstruida / un ejemplo parecido inventado** para practicar. No afirmamos que la empresa haya pedido estos detalles.

## 2. Contexto del cliente

*Inventado.* Un director de operaciones (no técnico) quiere «que el agente ya escriba en el sistema de verdad». Tenés 10–15 min en inglés para explicar qué es un eval y por qué el día uno es lectura o borrador, no escritura en el core.

## Para entender la consigna

> [!NOTE]
> Los videos son de un **problema parecido**, no el enunciado oficial de una empresa ni de este loop. Si hay diagrama, muestra el escenario como lo ve el cliente (o un ejemplo de entrada/salida), **no la solución**.

### Escenario, como lo ve el cliente

```mermaid
sequenceDiagram
  participant D as Director de operaciones
  participant V as Vos
  D->>V: I want the agent writing to the core on day one
  V->>D: Qué es un eval, en una analogía
  V->>D: Por qué el día uno es lectura o borrador
  V->>D: Piloto y next step

```

### Videos

1. **[How to Explain Technical Concepts to Non-Technical Stakeholders](https://www.youtube.com/watch?v=6Fx2dDs4qdU&t=21s)** (EN, ~5 min). Clear English Communication. Empieza en 00:21 (`t=21s`), capítulo «The 3-Step Method Explained», verificado en los capítulos del video el 27/11/2026. Explicar un concepto técnico a alguien no técnico, en inglés. El oEmbed de YouTube no devolvió 200; confirmé título, canal, duración y capítulos con los metadatos públicos del video el 27/11/2026.
2. **[AI Engineer System Design Interview: Design a RAG System](https://www.youtube.com/watch?v=Gvqu0YXxlto&t=588s)** (EN, ~11 min). DataInterview. Empieza en 09:48 (`t=588s`), capítulo «Follow-up 2: Evaluation», verificado en los capítulos del video el 27/11/2026. Qué es un eval, para después traducirlo sin jerga.

## 3. El pedido

En inglés, sin jerga innecesaria: qué es un eval, qué mide, por qué un demo no alcanza, y por qué el write en el core espera un criterio (humano en el loop, un score, un piloto). Cerrá con un next step.

## 4. Requisitos

Una analogía breve; un ejemplo de fallo si escribís el día uno; qué sería un piloto seguro; no prometer 100% de precisión.

## 5. Restricciones

10–15 min. Inglés. Sin datos de un empleador ni de un core real. Sin métricas inventadas de «el eval dio 99%».

## 6. Preguntas que deberías hacer

- What does «write to the core» mean for you today?
- Who approves a change, and what is the cost of a bad write?
- What would make you comfortable going from draft to write?

## 7. Qué suele evaluar el entrevistador

Si traductís riesgo y un plan, no un paper de evals. La [plantilla](../../README.md): restate, opciones, next step.

## 8. Giros y repreguntas

- «Our vendor said the model is accurate enough.»
- «Just put a human at the end» — ¿alcanza, y cómo lo auditás?

## 9. Tiempo

10–15 min. Grabate.

<details>
<summary>Pistas (no es la solución)</summary>

- Eval = un examen chico y repetible, no «probamos un par de ejemplos».
- Día uno: leer y sugerir; escribir, con aprobación, cuando el eval y el audit lo bancan.
- Evitá «hallucination» sin traducirlo: «it can invent a number that looks real».

</details>

<details>
<summary>Esquema de respuesta posible (solo outline)</summary>

1. Restate del pedido de escritura.
2. Qué es un eval, en una analogía.
3. Riesgo de escribir el día uno.
4. Piloto (read/draft → write con aprobación) y next step.

</details>

---

[← Anterior: Typical day](../nivel-2/05-typical-day-salesforce.md) · [Siguiente → Banco VIP](01-banco-vip.md)
