[fde](../../../../README.md) › [Práctica](../../../README.md) › [DSA / live coding](../../README.md) › [Nivel 3 — Avanzado](../../README.md#nivel-3) › **02. Camino más corto en grilla**

# Camino más corto en una grilla con pesos y celdas restringidas por acceso

Práctica de un problema de grafos / grilla reportado en Palantir / Karat (02/2026). El enunciado de abajo es reconstruido.

**Nivel 3 — Avanzado** · [Ruta de la ronda](../../README.md#nivel-3)

## Contexto del cliente

Live coding, segundo problema típico de una ronda Karat (grafos). 25–35 min.

## Para entender la consigna

### Ejemplo de entrada y salida (no es la solución)

```mermaid
flowchart TB
  G["Grilla 3x3, el centro está bloqueado\npor nivel de acceso"] --> P["Un camino válido:\n(0,0) (0,1) (0,2) (1,2) (2,2)"]
  P --> C["Costo 1+3+1+1+1 = 7"]

```

### Videos

1. **[Network Delay Time - Dijkstra's algorithm - Leetcode 743](https://www.youtube.com/watch?v=EaphyqKU4PQ&t=277s)** (EN, ~20 min). NeetCode. Empieza en 04:37 (`t=277s`), capítulo «Drawing Explanation». Dijkstra sobre un grafo ponderado, el algoritmo típico cuando los costos de la grilla no son 1. El tablero de este video no es el de la consigna.

## El pedido

**Enunciado reconstruido (inventado).**

Tenés una grilla `cost` de `m x n` enteros positivos: el costo de **entrar** a la celda `(i, j)`. Otra grilla `access` del mismo tamaño: el nivel mínimo de permiso para entrar. Tu nivel es `level`. Podés moverte arriba, abajo, izquierda, derecha (no en diagonal). Encontrá el costo mínimo de un camino de `start` a `end` (sumando el costo de cada celda que pisás, incluyendo start y end). Si no hay camino, devolvé `-1`. No podés entrar a una celda con `access[i][j] > level`.

**Ejemplo (inventado):**

```
cost = [
  [1, 3, 1],
  [1, 5, 1],
  [4, 2, 1]
]
access = [
  [1, 1, 1],
  [1, 9, 1],
  [1, 1, 1]
]
level = 1
start = (0, 0), end = (2, 2)

El centro (1,1) está bloqueado (access 9 > 1).
Un camino válido: (0,0)→(0,1)→(0,2)→(1,2)→(2,2) con costo 1+3+1+1+1 = 7.
Output: 7
```

## Requisitos

Funcionales: el ejemplo; start == end (devolver `cost[start]` si el acceso alcanza); sin camino → `-1`; start o end bloqueados → `-1`.

No funcionales: explicar por qué no alcanza un BFS no ponderado si los costos no son uniformes.

## Restricciones

**Constraints inventados:**

- `1 <= m, n <= 200`
- `1 <= cost[i][j] <= 10^3`
- `0 <= access[i][j], level <= 10^9`
- start y end están dentro de la grilla.

Timer: 25–35 min.

## Preguntas que deberías hacer

- ¿El costo se suma al entrar, y start cuenta?
- ¿4 direcciones o 8?
- ¿Se puede pisar una celda dos veces? (en costos positivos, no conviene.)

## Qué suele evaluar el entrevistador

Tema de grafos en Karat, según el banco. Pesan el modelo (grilla → grafo), Dijkstra o un algoritmo correcto, y los bordes. [Plantilla](../../README.md).

## Giros y repreguntas

- *Inventado:* costos 0 o un atajo con level más alto.
- «¿Qué cambia si todos los costos son 1?» (BFS).

## Tiempo

25–35 min.

<details>
<summary>Pistas (no es la solución)</summary>

- Si los pesos no son 1, BFS no alcanza: Dijkstra (o 0-1 BFS si aparece un 0).
- No entres a una celda prohibida; ni siquiera al start.
- Distancia inicial: cost[start], no 0, si start cuenta.

</details>

<details>
<summary>Esquema de respuesta posible (solo outline)</summary>

1. Ejemplo a mano.
2. Modelo: nodos = celdas permitidas, aristas 4-dir, peso = costo del destino (o el del enter).
3. Dijkstra.
4. Bordes y complejidad O(mn log mn).

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** Palantir, Karat, 02/2026, banco: «Camino más corto en una grilla con pesos y celdas restringidas por nivel de acceso.» Mismas fuentes de loop que el [ejercicio 1](../nivel-2/01-palabras-en-todas-las-oraciones.md).

**Lo que reporta la fuente:** Camino más corto en una grilla con pesos y celdas restringidas por nivel de acceso. No hay tablero ni reglas oficiales.

> [!NOTE]
> El enunciado, los ejemplos y los constraints de esta página son **inventados para practicar**. No son el texto de Palantir, Karat, Google ni de ninguna plataforma oficial.

</details>

---

[← Anterior: Autocomplete con Trie](05-autocomplete-trie.md) · [Siguiente → Simulacro 60 min](../nivel-4/10-simulacro-60-min.md)
