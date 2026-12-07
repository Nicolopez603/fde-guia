[fde](../../../../README.md) › [Práctica](../../../README.md) › [Take-home](../../README.md) › [Nivel 2 — Intermedio](../../README.md#nivel-2) › **04. Cliente de API**

# Take-home o live: cliente de una API (paginación y errores)

Práctica a partir de relatos de Anthropic: armar el cliente de una API (a veces aparece como ejercicio live o como parte de un take-home / work sample). El enunciado oficial no está.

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

**Fuente:** Anthropic. El [banco](../../../../entrevistas/preguntas-reales.md) y el README de DSA: «Armar el cliente de una API, 15/04/2026» (y un glassdoor 18/03/2026 en el loop). También figura en [debugging](../../../debugging/README.md) y en coding. Tratalo como el mismo tema en formato take-home: un cliente usable, no un one-liner. Loop: [`loops-por-empresa.md`](../../../../entrevistas/loops-por-empresa.md).

**Lo que reporta la fuente:** Armar el cliente de una API. No está la API oficial ni si era take-home o live en todos los relatos.

> [!IMPORTANT]
> El [banco de preguntas](../../../../entrevistas/preguntas-reales.md) aclara que las fuentes reportan **el tema o un resumen**, no el texto oficial de la entrevista, salvo cuando abajo se cita entre comillas lo que sí aparece. **El resto de esta página es una consigna reconstruida / un ejemplo parecido inventado** para practicar. No afirmamos que la empresa haya pedido estos detalles.

## 2. Contexto del cliente

*Inventado.* Una API paginada de «items» (cursor o page), con 429, 5xx y un payload a veces incompleto. Autenticación por header. No uses una API de un cliente real.

## Para entender la consigna

> [!NOTE]
> Los videos son de un **problema parecido**, no el enunciado oficial de una empresa ni de este loop. Si hay diagrama, muestra el escenario como lo ve el cliente (o un ejemplo de entrada/salida), **no la solución**.

### Escenario, como lo ve el cliente

```mermaid
flowchart LR
  App["Tu cliente HTTP"] -->|"GET /items?cursor="| API["API paginada"]
  API -->|"items + next_cursor"| App
  API -->|"429 / 5xx"| App
  App -->|"reintento o error claro"| User["Quien usa el cliente"]

```

### Videos

1. **[How to Prepare for a Product/Technical Take Home Interview](https://www.youtube.com/watch?v=YrrW-pVMDEU&t=60s)** (EN, ~4 min). Aced (formerly Exponent). Empieza en 01:00 (`t=60s`), capítulo «Understand your assignment», verificado en los capítulos del video el 27/11/2026. Criterio de un entregable que se entiende y se puede extender.
2. **[API Design in System Design Interviews w/ Meta Staff Engineer](https://www.youtube.com/watch?v=DQ57zYedMdQ&t=1307s)** (EN, ~29 min). Hello Interview. Empieza en 21:47 (`t=1307s`), capítulo «Pagination & Security», verificado en los capítulos del video el 27/11/2026. Paginación en APIs, el núcleo de este cliente.
3. **[API Pagination - Offset and Cursor Pagination Explained - Backend Engineering](https://www.youtube.com/watch?v=mvlzhBgGS4s&t=836s)** (EN, ~26 min). Caleb Curry. Empieza en 13:56 (`t=836s`), capítulo «Cursor Based Pagination», verificado en los capítulos del video el 27/11/2026. Offset vs. cursor, con limitaciones.

## 3. El pedido

Implementá un cliente (Python o TypeScript) con paginación automática o explícita, reintentos con backoff para errores transitorios, y errores claros para los 4xx. README + tests (incluyendo un server mock). Si no corre, no lo envíes.

## 4. Requisitos

Funcionales: listar todos los items; parar en un 4xx no retrieable; respetar Retry-After si existe.

No funcionales: tests, timeout, no loguear secrets, una interfaz chica y estable.

## 5. Restricciones

2–6 h de práctica. Stdlib o un HTTP client común. Sin keys reales en el repo.

## 6. Preguntas que deberías hacer

- ¿Cursor o offset?
- ¿Tengo que respetar rate limits?
- ¿El cliente es sync o async?

## 7. Qué suele evaluar el entrevistador

Criterios de [esta ronda](../../README.md). En un FDE, un cliente que explota en un 429 es un mal entregable. No invento rúbrica de Anthropic.

## 8. Giros y repreguntas

- La página vuelve el mismo cursor.
- Un 503 intermitente. ¿Cuántos reintentos?

## 9. Tiempo

2–6 h + 20 min de self-review.

<details>
<summary>Pistas (no es la solución)</summary>

- Mockeá la API; no dependas de la red para los tests.
- Separá «una página» de «recorrer todo».
- El 429 no se retría igual que un 400.

</details>

<details>
<summary>Esquema de respuesta posible (solo outline)</summary>

1. Interfaz del cliente.
2. Paginación + retries.
3. Tests con mock.
4. README.

</details>

---

[← Anterior: Mini CLI + README](../nivel-1/06-mini-cli.md) · [Siguiente → Calidad de código](05-calidad-cognition.md)
