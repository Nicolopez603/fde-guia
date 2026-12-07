[fde](../../../../README.md) › [Práctica](../../../README.md) › [DSA / live coding](../../README.md) › [Nivel 3 — Avanzado](../../README.md#nivel-3) › **02. Camino más corto en grilla**

# Camino más corto en una grilla con pesos y celdas restringidas por acceso

Práctica de un problema de grafos sobre una grilla, que alguien reportó en una entrevista de Palantir hecha a través de Karat, en febrero de 2026. El enunciado de abajo es una reconstrucción.

## La situación

Es una entrevista de programación en vivo; este suele ser el segundo problema de una ronda de Karat, y es de grafos. Tenés entre 25 y 35 minutos.

## Qué tenés que hacer

**Enunciado reconstruido (inventado).**

Tenés una grilla `cost` de `m` filas por `n` columnas con números enteros positivos: cada número es lo que cuesta **entrar** a esa celda `(i, j)`. Tenés otra grilla, `access`, del mismo tamaño, con el nivel de permiso mínimo que hace falta para entrar a cada celda. Tu nivel de permiso es `level`.

Te podés mover hacia arriba, abajo, izquierda o derecha (no en diagonal), y no podés entrar a una celda que pida más permiso del que tenés (`access[i][j] > level`). Encontrá el costo mínimo de un camino desde `start` hasta `end`, sumando el costo de cada celda que pisás, incluidas la de inicio y la de llegada. Si no hay ningún camino posible, devolvé `-1`.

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

### Un ejemplo (no es la solución)

```mermaid
flowchart TB
  G["Grilla 3x3, el centro está bloqueado\npor nivel de acceso"] --> P["Un camino válido:\n(0,0) (0,1) (0,2) (1,2) (2,2)"]
  P --> C["Costo 1+3+1+1+1 = 7"]

```

**Tiempo:** 25 a 35 minutos.

## Qué tiene que incluir

**Casos que tiene que resolver:** el ejemplo; inicio igual a llegada (devolvés el costo de esa celda, si tenés permiso para entrar); que no haya camino (devolvés `-1`); que el inicio o la llegada estén bloqueados (también `-1`).

**Además:** explicar por qué no alcanza con una búsqueda en anchura común (*BFS*), que encuentra el camino con menos pasos, cuando cada celda cuesta distinto.

**Límites:**

**Restricciones inventadas:**

- La grilla tiene entre 1 y 200 filas y columnas (`1 <= m, n <= 200`).
- Cada costo está entre 1 y 1.000.
- Los niveles de permiso están entre 0 y 10⁹.
- El inicio y la llegada siempre están dentro de la grilla.

Tomate 25 a 35 minutos con reloj.

## Qué suelen evaluar

Según el banco de preguntas, en Karat aparece el tema de grafos. Pesan que modeles bien el problema (ver la grilla como un grafo, donde cada celda es un nodo), que uses el algoritmo de Dijkstra u otro correcto, y que cubras los casos límite. Mirá la [plantilla](../../README.md).

## Para practicar más

### Preguntas que conviene hacer

- **¿El costo se suma al entrar a cada celda, y la celda de inicio cuenta?** Cambia el valor con el que arrancás y, por lo tanto, el resultado final.
- **¿Me puedo mover en 4 direcciones o en 8?** Las diagonales cambian qué celdas son vecinas.
- **¿Se puede pasar dos veces por la misma celda?** Con costos positivos nunca conviene, pero preguntarlo muestra que pensaste en los ciclos.

### Qué te pueden cambiar o repreguntar

- *Inventado:* celdas con costo 0, o un atajo que solo se puede usar con un nivel de permiso más alto.
- «¿Qué cambia si todas las celdas cuestan 1?» (Ahí sí alcanza con una búsqueda en anchura.)

## Para profundizar

Videos que ayudan con esta consigna:

1. **[Network Delay Time - Dijkstra's algorithm - Leetcode 743](https://www.youtube.com/watch?v=EaphyqKU4PQ&t=277s)** (EN, ~20 min). NeetCode. Empieza en 04:37 (`t=277s`), capítulo «Drawing Explanation». Dijkstra sobre un grafo ponderado, el algoritmo típico cuando los costos de la grilla no son 1. El tablero de este video no es el de la consigna.

<details>
<summary>Pistas (no es la solución)</summary>

- Si las celdas no cuestan todas lo mismo, la búsqueda en anchura no alcanza: usá Dijkstra (o una variante llamada *0-1 BFS* si aparecen costos 0).
- No entres a una celda prohibida, ni siquiera a la de inicio.
- Si la celda de inicio cuenta, la distancia inicial es su costo, no 0.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Un ejemplo a mano.
2. El modelo: cada celda permitida es un nodo, se conecta con sus 4 vecinas, y el peso de cada paso es el costo de la celda a la que entrás.
3. Dijkstra.
4. Casos límite y complejidad: O(mn log mn).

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
