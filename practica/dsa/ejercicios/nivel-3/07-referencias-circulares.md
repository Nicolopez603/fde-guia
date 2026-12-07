[fde](../../../../README.md) › [Práctica](../../../README.md) › [DSA / live coding](../../README.md) › [Nivel 3 — Avanzado](../../README.md#nivel-3) › **07. Referencias circulares**

# Detectar referencias circulares entre celdas de una planilla

Práctica basada en una entrevista técnica inicial de Sierra (según la guía de Aced, 2026): un grafo con ciclos. El enunciado de abajo es una reconstrucción.

## La situación

Es una entrevista técnica inicial de 60 minutos, que puede ser este problema u otro. Se trata de un grafo donde cada flecha significa «esta celda depende de esta otra», como en una planilla de cálculo.

## Qué tenés que hacer

**Enunciado reconstruido (inventado).**

Recibís un diccionario `formulas: dict[str, list[str]]`: cada clave es una celda (por ejemplo, `"A1"`) y su valor es la lista de celdas de las que depende su fórmula. Las celdas que tienen un valor fijo no aparecen, o aparecen con una lista vacía. Devolvé `True` si hay al menos una referencia circular (un *ciclo*: una celda que, siguiendo las dependencias, termina dependiendo de sí misma) y `False` si no. Opcional, si te sobra tiempo: devolvé un ciclo de ejemplo.

**Ejemplos (inventados):**

```
formulas = {"A1": ["B1"], "B1": ["C1"], "C1": []}
Output: False

formulas = {"A1": ["B1"], "B1": ["A1"]}
Output: True

formulas = {"A1": ["B1", "C1"], "B1": ["C1"], "C1": ["A1"]}
Output: True
```

### Un ejemplo (no es la solución)

```mermaid
flowchart LR
  A1["A1 depende de B1"] --> B1["B1 depende de A1"]
  B1 --> A1
  Out["Hay ciclo: True"]

```

**Tiempo:** 30 a 40 minutos.

## Qué tiene que incluir

- Detectar ciclos, incluido el de una celda que depende de sí misma (`A1 → A1`).
- Tratar también como nodos a las celdas que solo aparecen como dependencia de otra.
- Opcional: devolver un ciclo.

**Límites:**

**Restricciones inventadas:**

- Hasta 10.000 celdas, y cada una depende de pocas otras (por ejemplo, 20 como máximo).
- Tomate 30 a 40 minutos con reloj; en una entrevista de 60 te queda margen.

## Qué suelen evaluar

El proceso lo describe como un problema de grafos con ciclos. Pesan que lo modeles bien y que uses un recorrido en profundidad (*DFS*) o el algoritmo de Kahn de forma correcta, no que des una charla sobre Excel. Mirá la [plantilla](../../README.md).

## Para practicar más

### Preguntas que conviene hacer

- **¿Una celda que depende de sí misma cuenta como ciclo?** En esta versión sí; confirmarlo evita olvidarte de ese caso.
- **¿Tengo que devolver el ciclo o alcanza con decir si hay uno?** Devolver el ciclo pide guardar el camino recorrido, que es más trabajo.
- **¿Una celda puede depender de una celda de otra hoja?** Si puede, el nombre de la celda tiene que incluir la hoja para no confundir nodos.

### Qué te pueden cambiar o repreguntar

- Devolver *todas* las celdas que forman parte de algún ciclo.
- «¿Cómo lo harías para no recalcular todo cada vez que el usuario edita una fórmula?»

## Para profundizar

Videos que ayudan con esta consigna:

1. **[Course Schedule - Graph Adjacency List - Leetcode 207](https://www.youtube.com/watch?v=EgI5nU9etnU&t=100s)** (EN, ~16 min). NeetCode. Empieza en 01:40 (`t=100s`), capítulo «Drawing Solution». Detección de ciclos en un grafo dirigido (Course Schedule), el mismo problema de fondo que las celdas de una planilla.

<details>
<summary>Pistas (no es la solución)</summary>

- Un grafo con dirección: una flecha de A a B si A depende de B (o al revés, pero siempre igual).
- Un recorrido en profundidad que marca cada celda con tres estados (sin visitar, en el camino actual, terminada), o el algoritmo de Kahn, que va sacando las celdas que no dependen de nadie.
- Ciclo de una sola celda: `A1` aparece en su propia lista.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. El modelo del grafo.
2. Un ejemplo a mano.
3. Recorrido en profundidad o Kahn.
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
