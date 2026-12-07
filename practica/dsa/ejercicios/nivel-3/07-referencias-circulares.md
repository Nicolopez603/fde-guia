[fde](../../../../README.md) › [Práctica](../../../README.md) › [DSA / live coding](../../README.md) › [Nivel 3 — Avanzado](../../README.md#nivel-3) › **07. Referencias circulares**

# Detectar referencias circulares entre celdas de una planilla

Práctica a partir de un screen técnico de Sierra (Aced, 2026): un grafo con ciclos. El enunciado de abajo es reconstruido.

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

**Fuente:** Sierra, compilado Aced, 2026, banco: «Detectar referencias circulares entre celdas de una planilla.» Loop: screen técnico 60 min, «detectar referencias circulares en una planilla, es decir, un grafo con ciclos.» [Aced](https://www.aced.io/guides/sierra-agent-engineer-interview). Aced no es un comunicado de Sierra.

**Lo que reporta la fuente:** Detectar referencias circulares entre celdas de una planilla (un grafo con ciclos). No hay el formato de las fórmulas.

> [!IMPORTANT]
> El [banco de preguntas](../../../../entrevistas/preguntas-reales.md) aclara que las fuentes reportan **el tema o un resumen**, no el texto oficial de la entrevista, salvo cuando abajo se cita entre comillas lo que sí aparece. **El resto de esta página es una consigna reconstruida / un ejemplo parecido inventado** para practicar. No afirmamos que la empresa haya pedido estos detalles.

> [!NOTE]
> El enunciado, los ejemplos y los constraints de esta página son **inventados para practicar**. No son el texto de Palantir, Karat, Google ni de ninguna plataforma oficial.

## 2. Contexto del cliente

Screen de 60 min (puede ser este problema u otro). Grafos: aristas = «esta celda depende de esta otra».

## Para entender la consigna

> [!NOTE]
> Los videos son de un **problema parecido**, no el enunciado oficial de una empresa ni de este loop. Si hay diagrama, muestra el escenario como lo ve el cliente (o un ejemplo de entrada/salida), **no la solución**.

### Ejemplo de entrada y salida (no es la solución)

```mermaid
flowchart LR
  A1["A1 depende de B1"] --> B1["B1 depende de A1"]
  B1 --> A1
  Out["Hay ciclo: True"]

```

### Videos

1. **[Course Schedule - Graph Adjacency List - Leetcode 207](https://www.youtube.com/watch?v=EgI5nU9etnU&t=100s)** (EN, ~16 min). NeetCode. Empieza en 01:40 (`t=100s`), capítulo «Drawing Solution», verificado en los capítulos del video el 27/11/2026. Detección de ciclos en un grafo dirigido (Course Schedule), el mismo problema de fondo que las celdas de una planilla.

## 3. El pedido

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

## 4. Requisitos

Detectar ciclo (incluido un self-loop `A1 → A1`). Celdas mencionadas solo como dependencia también son nodos. Opcional: un ciclo.

## 5. Restricciones

**Constraints inventados:**

- Hasta `10^4` celdas, grado de salida acotado (por ejemplo 20).
- Timer: 30–40 min (queda margen en un screen de 60).

## 6. Preguntas que deberías hacer

- ¿Self-loop es ciclo? (sí, en esta versión.)
- ¿Hay que devolver el ciclo o solo un booleano?
- ¿Las referencias pueden ser a otra hoja?

## 7. Qué suele evaluar el entrevistador

El loop lo describe como un grafo con ciclos. Pesan modelar bien y un DFS/Kahn correcto, no un ensayo sobre Excel. [Plantilla](../../README.md).

## 8. Giros y repreguntas

- Devolver *todas* las celdas que participan de un ciclo.
- «¿Cómo lo harías incremental cuando el usuario edita una fórmula?»

## 9. Tiempo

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

---

[← Anterior: Canchas de tenis](08-canchas-de-tenis.md) · [Siguiente → Convertir identificadores](04-convertir-identificadores.md)
