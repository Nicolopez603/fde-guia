[fde](../../../../README.md) › [Práctica](../../../README.md) › [Cliente en inglés](../../README.md) › [Nivel 3 — Avanzado](../../README.md#nivel-3) › **04. Evals a un no técnico**

# Explicale a un stakeholder no técnico qué es un eval y por qué no deployás escritura el día uno

Práctica de vocabulario last-mile / Day 2, en inglés. No está reportada con este enunciado exacto en el banco; hay preguntas vecinas (explicarle algo técnico a alguien no técnico; por qué el RAG no garantiza 100%).

**Nivel 3 — Avanzado** · [Ruta de la ronda](../../README.md#nivel-3)

## Contexto del cliente

*Inventado.* Un director de operaciones (no técnico) quiere «que el agente ya escriba en el sistema de verdad». Tenés 10–15 min en inglés para explicar qué es un eval y por qué el día uno es lectura o borrador, no escritura en el core.

## Para entender la consigna

### Escenario, como lo ve el cliente

```mermaid
sequenceDiagram
  participant D as Director de operaciones
  participant V as Vos
  D->>V: I want the agent writing to the core on day one
  V->>D: Qué es un eval, en una analogía
  V->>D: Por qué el día uno es lectura o borrador
  V->>D: Piloto y próximo paso

```

### Videos

1. **[How to Explain Technical Concepts to Non-Technical Stakeholders](https://www.youtube.com/watch?v=6Fx2dDs4qdU&t=21s)** (EN, ~5 min). Clear English Communication. Empieza en 00:21 (`t=21s`), capítulo «The 3-Step Method Explained». Explicar un concepto técnico a alguien no técnico, en inglés. El oEmbed de YouTube no devolvió 200; confirmé título, canal, duración y capítulos con los metadatos públicos del video el 27/11/2026.
2. **[AI Engineer System Design Interview: Design a RAG System](https://www.youtube.com/watch?v=Gvqu0YXxlto&t=588s)** (EN, ~11 min). DataInterview. Empieza en 09:48 (`t=588s`), capítulo «Follow-up 2: Evaluation». Qué es un eval, para después traducirlo sin jerga.

## El pedido

En inglés, sin jerga innecesaria: qué es un eval, qué mide, por qué un demo no alcanza, y por qué el write en el core espera un criterio (humano en el loop, un score, un piloto). Cerrá con un próximo paso.

## Requisitos

Una analogía breve; un ejemplo de fallo si escribís el día uno; qué sería un piloto seguro; no prometer 100% de precisión.

## Restricciones

10–15 min. Inglés. Sin datos de un empleador ni de un core real. Sin métricas inventadas de «el eval dio 99%».

## Preguntas que deberías hacer

- What does «write to the core» mean for you today?
- Who approves a change, and what is the cost of a bad write?
- What would make you comfortable going from draft to write?

## Qué suele evaluar el entrevistador

Si traductís riesgo y un plan, no un paper de evals. La [plantilla](../../README.md): restate, opciones, próximo paso.

## Giros y repreguntas

- «Our vendor said the model is accurate enough.»
- «Just put a human at the end» — ¿alcanza, y cómo lo auditás?

## Tiempo

10–15 min. Grabate.

<details>
<summary>Pistas (no es la solución)</summary>

- Eval = un examen chico y repetible, no «probamos un par de ejemplos».
- Día uno: leer y sugerir; escribir, con aprobación, cuando el eval y el audit lo bancan.
- Evitá «hallucination» sin traducirlo: «it can invent a number that looks real».

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Restate del pedido de escritura.
2. Qué es un eval, en una analogía.
3. Riesgo de escribir el día uno.
4. Piloto (read/draft → write con aprobación) y próximo paso.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** Lista de esta ronda: [`../README.md`](../../README.md). Preguntas vecinas en el banco (Cliente simulado): «Contale a alguien no técnico un tema técnico que elijas» (Sierra, Aced, 2026); «Explicale a un VP no técnico por qué el RAG no puede garantizar 100% de precisión» (compilado Aced, no es de primera mano). Aced no es prueba de que una empresa lo pregunte así.

**Lo que reporta la fuente:** Este enunciado (eval + no escribir en el core el día uno) es práctica de esta ronda. Las vecinas de Aced están marcadas como compilado / no primera mano cuando corresponde.

</details>

---

[← Anterior: Typical day](../../../behavioral-star/ejercicios/nivel-2/08-typical-day-salesforce.md) · [Siguiente → Banco VIP](01-banco-vip.md)
