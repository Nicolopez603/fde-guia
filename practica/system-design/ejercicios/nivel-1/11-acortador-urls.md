[fde](../../../../README.md) › [Práctica](../../../README.md) › [System design](../../README.md) › [Nivel 1 — Básico](../../README.md#nivel-1) › **11. Acortador de URLs**

# Calentamiento: diseñá un acortador de URLs (15–20 min)

Challenge clásico de 15 min, el primero de la lista corta que Silver publica en la guía de System Design (caso OpenSea). Inventado para calentar; no es un loop FDE.

**Nivel 1 — Básico** · [Ruta de la ronda](../../README.md#nivel-1)

> [!NOTE]
> **Nivel 1 — Básico.** Lo que entrena este nivel y el criterio para subir están en el [README de la ronda](../../README.md#niveles).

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

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado (calentamiento, no es un loop FDE).

**Fuente:** Práctica general. Silver, [System Design: el caso de OpenSea](https://docs.silver.dev/interview-ready/system-design-interviews/open-sea), challenges de 15 min: «Design a url shortener». También aparece como problema de arranque en el [System Design Primer](https://github.com/donnemartin/system-design-primer). No está en el banco FDE de este repo como pregunta de una empresa de este mapa.

**Lo que reporta la fuente:** No aplica: no es un relato de entrevista. Es un calentamiento de esta ronda.

> [!NOTE]
> **Calentamiento inventado.** No es un enunciado reportado en un loop FDE. Sirve para subir de a poco, no para afirmar que una empresa lo pregunta así.

> [!IMPORTANT]
> El [banco de preguntas](../../../../entrevistas/preguntas-reales.md) aclara que las fuentes reportan **el tema o un resumen**, no el texto oficial, salvo citas. **Esta página es un calentamiento inventado** para practicar.

## 2. Contexto del cliente

15–20 min, pizarra o Excalidraw, en voz alta. El objetivo es el flow, no un diseño de Twitter.

## Para entender la consigna

> [!NOTE]
> Los videos son de un **problema parecido**, no el enunciado oficial de una empresa ni de este loop. Si hay diagrama, muestra el escenario como lo ve el cliente (o un ejemplo de entrada/salida), **no la solución**.

### Escenario, como lo ve el cliente

```mermaid
flowchart LR
  User["Usuario"] -->|"URL larga"| Svc["Servicio acortador\n(a diseñar)"]
  Svc -->|"URL corta"| User
  Friend["Quien hace clic"] -->|"GET /abc123"| Svc
  Svc -->|"redirect a la URL original"| Friend

```

### Videos

1. **[Beginner System Design Interview: Design Bitly w/ a Ex-Meta Staff Engineer](https://www.youtube.com/watch?v=iUU4O1sWtJA&t=215s)** (EN, ~60 min). Hello Interview. Empieza en 03:35 (`t=215s`), capítulo «Requirements», verificado en los capítulos del video el 27/11/2026. Breakdown del mismo clásico (acortador / Bitly), arrancando por requisitos. No afirmamos que sea una pregunta FDE.
2. **[How to Answer Any System Design Interview (The Delivery Framework)](https://www.youtube.com/watch?v=FkLAEAcQXcc&t=51s)** (EN, ~14 min). Hello Interview. Empieza en 00:51 (`t=51s`), capítulo «The Delivery Framework», verificado en los capítulos del video el 27/11/2026. El framework de 45 min (requisitos → diseño → deep dive), en ~14 min.
3. **[System Design I - Preview de Interview Ready](https://www.youtube.com/watch?v=ch8sLOXAQoc)** (ES, ~4 min). Silver-dev. Preview en español de cómo Silver presenta una ronda de system design (sin capítulos; el video entero dura ~4 min).

## 3. El pedido

Diseñá un servicio que, dada una URL larga, devuelva una corta, y al visitarla redirija. Aclará requisitos (auth, expiración, custom slug, analytics) y recortá a un MVP. No hace falta un agente ni un LLM.

## 4. Requisitos

Funcionales del MVP: acortar, redirigir, un slug único. No funcionales: un orden de magnitud de QPS (inventalo y decilo), consistencia del mapeo, qué pasa si se pisa un slug.

## 5. Restricciones

15–20 min. Un MVP. Números de escala inventados y dichos como supuestos, no como datos de una empresa.

## 6. Preguntas que deberías hacer

- ¿Los slugs expiran?
- ¿Hace falta login o custom alias?
- ¿Lecturas vs. escrituras?
- ¿Qué pasa si la URL destino es maliciosa?

## 7. Qué suele evaluar el entrevistador

Hello Interview: un diseño que cumple los requisitos, no un deep dive de multi-región. Silver: entregar un whiteboard. [Plantilla](../../README.md).

## 8. Giros y repreguntas

Si terminás antes, agregá un caso borde o un follow-up chico. No hace falta un giro de entrevista real.

## 9. Tiempo

15–20 min.

<details>
<summary>Pistas (no es la solución)</summary>

- Una tabla `slug → url`, un generador de slugs (hash o ID + base62), un redirect 302.
- El write path es mucho menor que el read path: cache.
- No empieces por Kafka.

</details>

<details>
<summary>Esquema de respuesta posible (solo outline)</summary>

1. Requisitos y MVP. 2. API. 3. Data model. 4. Flujo de lectura/escritura. 5. Un trade-off (hash vs. contador).

</details>

> [!WARNING]
> **Spoiler.** Si ya intentaste esta consigna, hay un [diseño resuelto](../../ejemplos/01-acortador-urls.md), con el diagrama de la **solución**. Intentá la consigna antes.

---

[← Anterior: System design](../../README.md) · [Siguiente → FAQ de solo lectura](12-faq-solo-lectura.md)
