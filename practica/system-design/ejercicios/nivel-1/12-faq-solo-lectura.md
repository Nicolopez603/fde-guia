[fde](../../../../README.md) › [Práctica](../../../README.md) › [System design](../../README.md) › [Nivel 1 — Básico](../../README.md#nivel-1) › **12. FAQ de solo lectura**

# Calentamiento: un FAQ con RAG de solo lectura (20–25 min)

Puente inventado entre un diseño clásico y el mundo FDE: un bot que **solo lee** un corpus y cita la fuente. Sin tools de escritura. No es un relato de una empresa.

**Nivel 1 — Básico** · [Ruta de la ronda](../../README.md#nivel-1)

## Contexto del cliente

20–25 min. Un «cliente» interno quiere un bot de FAQ para un manual de 200 páginas. No es un cliente real.

## Para entender la consigna

### Escenario, como lo ve el cliente

```mermaid
flowchart LR
  Emp["Empleado"] -->|"pregunta"| Bot["Bot de FAQ\n(a diseñar)"]
  Manual["Manual de 200 páginas\n(solo lectura)"] --> Bot
  Bot -->|"respuesta + cita / no sé"| Emp
  Bot -.->|"escala si no está en el manual"| Humano["Humano de soporte"]

```

### Videos

1. **[AI Engineer System Design Interview: Design a RAG System](https://www.youtube.com/watch?v=Gvqu0YXxlto&t=47s)** (EN, ~11 min). DataInterview. Empieza en 00:47 (`t=47s`), capítulo «What RAG is». Qué es un RAG y un caso de asistente sobre documentación, cercano a un FAQ de solo lectura.
2. **[AI Engineer System Design Interview: Design a RAG System](https://www.youtube.com/watch?v=Gvqu0YXxlto&t=588s)** (EN, ~11 min). DataInterview. Empieza en 09:48 (`t=588s`), capítulo «Follow-up 2: Evaluation». Follow-up de evaluación, útil para el eval informal de esta consigna.
3. **[System design meta - Preview de system design](https://www.youtube.com/watch?v=MHyvYBaSTPQ)** (ES, ~3 min). Preview en español de cómo se evalúa una ronda de system design (~3 min, sin capítulos).

## El pedido

Diseñá un sistema que responda preguntas sobre un corpus estático, cite el pasaje, y diga «no sé» si no está en el manual. Solo lectura. Definí un eval informal (10 preguntas) y un fallback humano.

## Requisitos

Ingesta, retrieval, generación, citas, abstenerse, un eval chico, sin escritura en ningún sistema de atrás.

## Restricciones

20–25 min. Corpus estático. Sin números inventados de «95% de precisión».

## Preguntas que deberías hacer

- ¿Quién mantiene el manual?
- ¿Qué es peor, un no-sé o una invención?
- ¿Hay datos sensibles en el corpus?

## Qué suele evaluar el entrevistador

Si recortás a read-only y nombrás eval + abstención. No un orquestador de 8 agentes.

## Giros y repreguntas

Si terminás antes, agregá un caso borde o un follow-up chico. No hace falta un giro de entrevista real.

## Tiempo

20–25 min.

<details>
<summary>Pistas (no es la solución)</summary>

- Chunks + embeddings + top-k + un prompt que obliga a citar.
- Un «no encounter» cuando el score es bajo.
- Un canal de escalamiento a un humano.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Job-to-be-done. 2. Flujo read-only. 3. Eval de 10 preguntas. 4. Fallback.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado (calentamiento, no sale de una entrevista real de FDE).

**Fuente:** Calentamiento inventado de esta ronda. La idea de «no escribir en el core el día uno» aparece en la [plantilla](../../README.md) y en los casos de fraude/conciliación; acá se practica en chiquito. Intro a system design de apps con LLM, que suele aparecer más adelante en un recorrido de system design.

**Lo que reporta la fuente:** No aplica: no es un relato de entrevista. Es un calentamiento de esta ronda.

> [!NOTE]
> **Calentamiento inventado.** No es una consigna que alguien haya reportado en una entrevista real de FDE. Sirve para subir de a poco, no para afirmar que una empresa lo pregunta así.

</details>

---

[← Anterior: Acortador de URLs](11-acortador-urls.md) · [Siguiente → Google Cars](../nivel-2/05-google-cars.md)
