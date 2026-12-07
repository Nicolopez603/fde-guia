[fde](../../../../README.md) › [Práctica](../../../README.md) › [DSA / live coding](../../README.md) › [Nivel 2 — Intermedio](../../README.md#nivel-2) › **06. Cliente de API**

# Cliente de una API con paginación y reintentos, y después extenderlo

El mismo tema que el take-home, acá en live coding. Fuente: Anthropic, AgenticPrep, s/f. El enunciado de abajo es reconstruido.

**Nivel 2 — Intermedio** · [Ruta de la ronda](../../README.md#nivel-2)

> [!NOTE]
> **Nivel 2 — Intermedio.** Lo que entrena este nivel y el criterio para subir están en el [README de la ronda](../../README.md#niveles).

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

**Fuente:** Anthropic, AgenticPrep, sin fecha, banco: «Cliente de una API con paginación y reintentos que después extendés.» Take-home hermano: [`../../take-home/ejercicios/04-api-client-anthropic.md`](../../../take-home/ejercicios/nivel-2/04-api-client-anthropic.md). AgenticPrep no es un comunicado de Anthropic. Loop: [`loops-por-empresa.md`](../../../../entrevistas/loops-por-empresa.md).

**Lo que reporta la fuente:** Armar el cliente de una API con paginación y reintentos, y después extenderlo. No está la API oficial.

> [!IMPORTANT]
> El [banco de preguntas](../../../../entrevistas/preguntas-reales.md) aclara que las fuentes reportan **el tema o un resumen**, no el texto oficial de la entrevista, salvo cuando abajo se cita entre comillas lo que sí aparece. **El resto de esta página es una consigna reconstruida / un ejemplo parecido inventado** para practicar. No afirmamos que la empresa haya pedido estos detalles.

> [!NOTE]
> El enunciado, los ejemplos y los constraints de esta página son **inventados para practicar**. No son el texto de Palantir, Karat, Google ni de ninguna plataforma oficial.

## 2. Contexto del cliente

Live coding 30–45 min, a veces a libro abierto. Te dan (o mockeás) una API paginada.

## Para entender la consigna

> [!NOTE]
> Los videos son de un **problema parecido**, no el enunciado oficial de una empresa ni de este loop. Si hay diagrama, muestra el escenario como lo ve el cliente (o un ejemplo de entrada/salida), **no la solución**.

### Ejemplo de entrada y salida (no es la solución)

```mermaid
flowchart LR
  P1["Página 1: A, B\nnext_cursor = x"] --> P2["Página 2: C\nnext_cursor = null"]
  P2 --> Out["fetch_all: A, B, C"]

```

### Videos

1. **[API Design in System Design Interviews w/ Meta Staff Engineer](https://www.youtube.com/watch?v=DQ57zYedMdQ&t=1307s)** (EN, ~29 min). Hello Interview. Empieza en 21:47 (`t=1307s`), capítulo «Pagination & Security», verificado en los capítulos del video el 27/11/2026. Capítulo de paginación en el contexto de una entrevista de diseño de APIs.
2. **[API Pagination - Offset and Cursor Pagination Explained - Backend Engineering](https://www.youtube.com/watch?v=mvlzhBgGS4s&t=836s)** (EN, ~26 min). Caleb Curry. Empieza en 13:56 (`t=836s`), capítulo «Cursor Based Pagination», verificado en los capítulos del video el 27/11/2026. Explica paginación por cursor frente a offset, que es el corazón de esta consigna.

## 3. El pedido

**Enunciado reconstruido (inventado).**

Una API `GET /items?cursor=...` devuelve JSON:

```
{ "items": [ {"id": "a"}, {"id": "b"} ], "next_cursor": "abc" | null }
```

Implementá `fetch_all()` que recorre todas las páginas y devuelve la lista de items. Reintentá con backoff un `429` o un `5xx` transitorio (máximo 3 reintentos). Un `4xx` distinto de `429` no se retría: propagá el error.

**Después (el «extenderlo» de la fuente, inventado en el detalle):** agregá un `limit` opcional, o un filtro por campo, o un timeout por request, según lo que pida el entrevistador.

**Ejemplo (inventado):** página 1 con `next_cursor="x"` e items `[A,B]`; página 2 con `next_cursor=null` e items `[C]` → `[A,B,C]`.

## 4. Requisitos

Recorrer hasta cursor null; no loop infinito si el cursor no cambia; retries solo en transitorios; una extensión chica al final.

## 5. Restricciones

**Constraints inventados:**

- Hasta 10^4 items, páginas de como máximo 100.
- Timer: 30–40 min + 10 min de extensión.
- Podés mockear el HTTP; no hace falta red.

## 6. Preguntas que deberías hacer

- ¿Cursor o offset?
- ¿Retry-After?
- ¿Items duplicados entre páginas?

## 7. Qué suele evaluar el entrevistador

El tema es un cliente usable, no un one-liner. Pesan errores y la extensión sin reescribir todo. [Plantilla](../../README.md).

## 8. Giros y repreguntas

- El cursor no avanza.
- Un 503 intermitente.
- Extensión: paginar en paralelo (¿se puede con cursor?).

## 9. Tiempo

30–45 min.

<details>
<summary>Pistas (no es la solución)</summary>

- Separá «una página» de «recorrer todo».
- Guardá el cursor visto para cortar un loop.
- 429 ≠ 400.

</details>

<details>
<summary>Esquema de respuesta posible (solo outline)</summary>

1. Contrato de la API.
2. fetch_all + retries.
3. Bordes.
4. Extensión mínima.

</details>

---

[← Anterior: Parsear JSON](09-parsear-json.md) · [Siguiente → Balancear requests](03-balancear-requests.md)
