[fde](../../../../README.md) › [Práctica](../../../README.md) › [DSA / live coding](../../README.md) › [Nivel 3 — Avanzado](../../README.md#nivel-3) › **07. Referencias circulares**

# Detectar referencias circulares entre celdas de una planilla

Práctica a partir de un screen técnico de Sierra (Aced, 2026): un grafo con ciclos. El enunciado de abajo es reconstruido.

**Nivel 3 — Avanzado** · [Ruta de la ronda](../../README.md#nivel-3)

## Contexto del cliente

Screen de 60 min (puede ser este problema u otro). Grafos: aristas = «esta celda depende de esta otra».

## Para entender la consigna

### Ejemplo de entrada y salida (no es la solución)

```mermaid
flowchart LR
  A1["A1 depende de B1"] --> B1["B1 depende de A1"]
  B1 --> A1
  Out["Hay ciclo: True"]

```

### Videos

1. **[Course Schedule - Graph Adjacency List - Leetcode 207](https://www.youtube.com/watch?v=EgI5nU9etnU&t=100s)** (EN, ~16 min). NeetCode. Empieza en 01:40 (`t=100s`), capítulo «Drawing Solution». Detección de ciclos en un grafo dirigido (Course Schedule), el mismo problema de fondo que las celdas de una planilla.

## El pedido

**Enunciado reconstruido (inventado).**

Te dan un mapa `formulas: dict[str, list[str]]` donde la clave es una celda (`"A1"`) y el valor es la lista de celdas de las que depende. Las celdas que son un valor literal no aparecen, o aparecen con lista vacía. Devolvé `True` si existe al menos un ciclo, si no `False`. Opcional (si hay tiempo): devolvé un ciclo de ejemplo.

**Ejemplos (inventados):**

```
formulas = {"A1": ["B1"], "B1": ["C1"], "C1": []}
Output: False

formulas = {"A1": ["B1"], "B1": ["A1"]}
Output: True

formulas = {"A1": ["B1", "C1"], "B1": ["C1"], "C1": ["A1"]}
Output: True
```

## Requisitos

Detectar ciclo (incluido un self-loop `A1 → A1`). Celdas mencionadas solo como dependencia también son nodos. Opcional: un ciclo.

## Restricciones

**Constraints inventados:**

- Hasta `10^4` celdas, grado de salida acotado (por ejemplo 20).
- Timer: 30–40 min (queda margen en un screen de 60).

## Preguntas que deberías hacer

- ¿Self-loop es ciclo? (sí, en esta versión.)
- ¿Hay que devolver el ciclo o solo un booleano?
- ¿Las referencias pueden ser a otra hoja?

## Qué suele evaluar el entrevistador

El loop lo describe como un grafo con ciclos. Pesan modelar bien y un DFS/Kahn correcto, no un ensayo sobre Excel. [Plantilla](../../README.md).

## Giros y repreguntas

- Devolver *todas* las celdas que participan de un ciclo.
- «¿Cómo lo harías incremental cuando el usuario edita una fórmula?»

## Tiempo

30–40 min.

<details>
<summary>Pistas (no es la solución)</summary>

- Grafo dirigido: arista A→B si A depende de B (o al revés, pero sé consistente).
- DFS con colores (blanco/gris/negro) o topological sort de Kahn.
- Self-loop: `A1` en su propia lista.

</details>

<details>
<summary>Esquema de respuesta posible (solo outline)</summary>

1. Modelo del grafo.
2. Ejemplo a mano.
3. DFS o Kahn.
4. Opcional: reconstruir un ciclo.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** Sierra, compilado Aced, 2026, banco: «Detectar referencias circulares entre celdas de una planilla.» Loop: screen técnico 60 min, «detectar referencias circulares en una planilla, es decir, un grafo con ciclos.» [Aced](https://www.aced.io/guides/sierra-agent-engineer-interview). Aced no es un comunicado de Sierra.

**Lo que reporta la fuente:** Detectar referencias circulares entre celdas de una planilla (un grafo con ciclos). No hay el formato de las fórmulas.

> [!NOTE]
> El enunciado, los ejemplos y los constraints de esta página son **inventados para practicar**. No son el texto de Palantir, Karat, Google ni de ninguna plataforma oficial.

</details>

---

[← Anterior: Canchas de tenis](08-canchas-de-tenis.md) · [Siguiente → Convertir identificadores](04-convertir-identificadores.md)
