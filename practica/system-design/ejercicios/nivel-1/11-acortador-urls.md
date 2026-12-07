[fde](../../../../README.md) › [Práctica](../../../README.md) › [System design](../../README.md) › [Nivel 1 — Básico](../../README.md#nivel-1) › **11. Acortador de URLs**

# Calentamiento: diseñá un acortador de URLs (15–20 min)

Challenge clásico de 15 min, el primero de la lista corta que suele aparecer en las guías de System Design (caso OpenSea). Inventado para calentar; no sale de una entrevista real de FDE.

**Nivel 1 — Básico** · [Ruta de la ronda](../../README.md#nivel-1)

## Contexto del cliente

15–20 min, pizarra o Excalidraw, en voz alta. El objetivo es el flow, no un diseño de Twitter.

## Para entender la consigna

### Escenario, como lo ve el cliente

```mermaid
flowchart LR
  User["Usuario"] -->|"URL larga"| Svc["Servicio acortador\n(a diseñar)"]
  Svc -->|"URL corta"| User
  Friend["Quien hace clic"] -->|"GET /abc123"| Svc
  Svc -->|"redirect a la URL original"| Friend

```

### Videos

1. **[Beginner System Design Interview: Design Bitly w/ a Ex-Meta Staff Engineer](https://www.youtube.com/watch?v=iUU4O1sWtJA&t=215s)** (EN, ~60 min). Hello Interview. Empieza en 03:35 (`t=215s`), capítulo «Requirements». Breakdown del mismo clásico (acortador / Bitly), arrancando por requisitos. No afirmamos que sea una pregunta FDE.
2. **[How to Answer Any System Design Interview (The Delivery Framework)](https://www.youtube.com/watch?v=FkLAEAcQXcc&t=51s)** (EN, ~14 min). Hello Interview. Empieza en 00:51 (`t=51s`), capítulo «The Delivery Framework». El framework de 45 min (requisitos → diseño → deep dive), en ~14 min.
3. **[System Design I - Preview de system design](https://www.youtube.com/watch?v=ch8sLOXAQoc)** (ES, ~4 min). Preview en español de cómo se presenta una ronda de system design (sin capítulos; el video entero dura ~4 min).

## El pedido

Diseñá un servicio que, dada una URL larga, devuelva una corta, y al visitarla redirija. Aclará requisitos (auth, expiración, custom slug, analytics) y recortá a un MVP. No hace falta un agente ni un LLM.

## Requisitos

Funcionales del MVP: acortar, redirigir, un slug único. No funcionales: un orden de magnitud de QPS (inventalo y decilo), consistencia del mapeo, qué pasa si se pisa un slug.

## Restricciones

15–20 min. Un MVP. Números de escala inventados y dichos como supuestos, no como datos de una empresa.

## Preguntas que deberías hacer

- ¿Los slugs expiran?
- ¿Hace falta login o custom alias?
- ¿Lecturas vs. escrituras?
- ¿Qué pasa si la URL destino es maliciosa?

## Qué suele evaluar el entrevistador

Hello Interview: un diseño que cumple los requisitos, no un deep dive de multi-región. Entregar un whiteboard. [Plantilla](../../README.md).

## Giros y repreguntas

Si terminás antes, agregá un caso borde o un follow-up chico. No hace falta un giro de entrevista real.

## Tiempo

15–20 min.

<details>
<summary>Pistas (no es la solución)</summary>

- Una tabla `slug → url`, un generador de slugs (hash o ID + base62), un redirect 302.
- El write path es mucho menor que el read path: cache.
- No empieces por Kafka.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Requisitos y MVP. 2. API. 3. Data model. 4. Flujo de lectura/escritura. 5. Un trade-off (hash vs. contador).

</details>

> [!WARNING]
> **Spoiler.** Si ya intentaste esta consigna, hay un [diseño resuelto](../../ejemplos/01-acortador-urls.md), con el diagrama de la **solución**. Intentá la consigna antes.

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado (calentamiento, no sale de una entrevista real de FDE).

**Fuente:** Práctica general. , System Design: el caso de OpenSea, challenges de 15 min: «Design a url shortener». También aparece como problema de arranque en el [System Design Primer](https://github.com/donnemartin/system-design-primer). No está en el banco FDE de este repo como pregunta de una empresa de este mapa.

**Lo que reporta la fuente:** No aplica: no es un relato de entrevista. Es un calentamiento de esta ronda.

> [!NOTE]
> **Calentamiento inventado.** No es una consigna que alguien haya reportado en una entrevista real de FDE. Sirve para subir de a poco, no para afirmar que una empresa lo pregunta así.

</details>

---

[← Anterior: System design](../../README.md) · [Siguiente → FAQ de solo lectura](12-faq-solo-lectura.md)
