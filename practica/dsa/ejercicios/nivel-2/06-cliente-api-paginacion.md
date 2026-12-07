[fde](../../../../README.md) › [Práctica](../../../README.md) › [DSA / live coding](../../README.md) › [Nivel 2 — Intermedio](../../README.md#nivel-2) › **06. Cliente de API**

# Cliente de una API con paginación y reintentos, y después extenderlo

El mismo tema que el ejercicio para hacer en casa, pero acá en programación en vivo. Fuente: Anthropic, según AgenticPrep (una guía de preparación), sin fecha. El enunciado de abajo es una reconstrucción.

## La situación

Es una entrevista de programación en vivo de 30 a 45 minutos, a veces con permiso para consultar documentación. Te dan una API que devuelve los resultados por páginas, o la simulás vos.

## Qué tenés que hacer

**Enunciado reconstruido (inventado).**

Una API `GET /items?cursor=...` devuelve un JSON así:

```
{ "items": [ {"id": "a"}, {"id": "b"} ], "next_cursor": "abc" | null }
```

El `next_cursor` es una marca que indica dónde empieza la página siguiente; cuando vale `null`, no hay más páginas. Programá una función `fetch_all()` que recorra todas las páginas y devuelva la lista completa de items.

Si la API responde con un error pasajero, reintentá esperando cada vez un poco más (*backoff*), con un máximo de 3 reintentos. Los errores pasajeros son el `429` (demasiados pedidos) y los `5xx` (errores del servidor). Cualquier otro error `4xx` no se reintenta: lo devolvés hacia arriba.

**Después (la parte de «extenderlo» que menciona la fuente; el detalle es inventado):** agregá un `limit` opcional, un filtro por algún campo o un tiempo máximo de espera por pedido, según lo que te pida el entrevistador.

**Ejemplo (inventado):** la página 1 trae los items `[A,B]` y `next_cursor="x"`; la página 2 trae `[C]` y `next_cursor=null` → el resultado es `[A,B,C]`.

### Un ejemplo (no es la solución)

```mermaid
flowchart LR
  P1["Página 1: A, B\nnext_cursor = x"] --> P2["Página 2: C\nnext_cursor = null"]
  P2 --> Out["fetch_all: A, B, C"]

```

**Tiempo:** 30 a 45 minutos.

## Qué tiene que incluir

- Recorrer páginas hasta que el cursor sea `null`.
- No quedarse en un ciclo infinito si la API devuelve siempre el mismo cursor.
- Reintentar solo los errores pasajeros.
- Una extensión chica al final.

**Límites:**

**Restricciones inventadas:**

- Hasta 10.000 items, en páginas de 100 como máximo.
- Tomate 30 a 40 minutos con reloj, más 10 minutos para la extensión.
- Podés simular las respuestas de la API; no hace falta conectarse a internet.

## Qué suelen evaluar

Lo que se busca es un cliente que se pueda usar de verdad, no una solución en una línea. Pesan cómo manejás los errores y que puedas agregar la extensión sin reescribir todo. Mirá la [plantilla](../../README.md).

## Para practicar más

### Preguntas que conviene hacer

- **¿La API pagina con un cursor o con un número de posición (*offset*)?** Cambia cómo pedís la página siguiente y qué pasa si los datos cambian mientras recorrés.
- **Cuando la API responde 429, ¿manda un encabezado `Retry-After` que diga cuánto esperar?** Si lo manda, tenés que respetarlo en vez de usar tu propia espera.
- **¿Puede repetirse un item entre una página y otra?** Si puede, vas a necesitar descartar duplicados por id.

### Qué te pueden cambiar o repreguntar

- El cursor deja de avanzar: la API devuelve siempre el mismo.
- La API responde con un error 503 (servicio no disponible) de vez en cuando.
- Extensión: pedir varias páginas en paralelo. ¿Se puede hacer cuando cada página depende del cursor de la anterior?

## Para profundizar

Videos que ayudan con esta consigna:

1. **[API Design in System Design Interviews w/ Meta Staff Engineer](https://www.youtube.com/watch?v=DQ57zYedMdQ&t=1307s)** (EN, ~29 min). Hello Interview. Empieza en 21:47 (`t=1307s`), capítulo «Pagination & Security». Capítulo de paginación en el contexto de una entrevista de diseño de APIs.
2. **[API Pagination - Offset and Cursor Pagination Explained - Backend Engineering](https://www.youtube.com/watch?v=mvlzhBgGS4s&t=836s)** (EN, ~26 min). Caleb Curry. Empieza en 13:56 (`t=836s`), capítulo «Cursor Based Pagination». Explica paginación por cursor frente a offset, que es el corazón de esta consigna.

<details>
<summary>Pistas (no es la solución)</summary>

- Separá «pedir una página» de «recorrer todas».
- Guardá los cursores que ya viste para cortar si se repiten.
- Un 429 no es lo mismo que un 400: el primero se reintenta, el segundo no.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Qué devuelve la API y cómo se pide cada página.
2. `fetch_all` con los reintentos.
3. Casos límite.
4. Una extensión mínima.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** Anthropic, AgenticPrep, sin fecha, banco: «Cliente de una API con paginación y reintentos que después extendés.» Take-home hermano: [`../../take-home/ejercicios/04-api-client-anthropic.md`](../../../take-home/ejercicios/nivel-2/04-api-client-anthropic.md). AgenticPrep no es un comunicado de Anthropic. Loop: [`por-empresa.md`](../../../../entrevistas/por-empresa.md).

**Lo que reporta la fuente:** Armar el cliente de una API con paginación y reintentos, y después extenderlo. No está la API oficial.

> [!NOTE]
> El enunciado, los ejemplos y los constraints de esta página son **inventados para practicar**. No son el texto de Palantir, Karat, Google ni de ninguna plataforma oficial.

</details>

---

[← Anterior: Parsear JSON](09-parsear-json.md) · [Siguiente → Balancear requests](03-balancear-requests.md)
