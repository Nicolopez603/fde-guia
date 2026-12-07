[fde](../../../../README.md) › [Práctica](../../../README.md) › [DSA / live coding](../../README.md) › [Nivel 1 — Básico](../../README.md#nivel-1) › **11. Elementos duplicados**

# Calentamiento: ¿hay elementos duplicados?

Problema easy de Arrays & Hashing, el primer bloque del [roadmap de NeetCode](https://neetcode.io/roadmap) y del arranque de Strings & Arrays en un recorrido de práctica de entrevistas. Inventado para este repo; no es una pregunta FDE.

**Nivel 1 — Básico** · [Ruta de la ronda](../../README.md#nivel-1)

## Contexto del cliente

10–20 min, Python, en un editor simple o un Google Doc, como en un OA fácil. Comunicá complejidad.

## Para entender la consigna

### Ejemplo de entrada y salida (no es la solución)

```mermaid
flowchart TB
  I1["nums = [1, 2, 3, 1]"] --> O1["True, porque 1 aparece dos veces"]
  I2["nums = [1, 2, 3, 4]"] --> O2["False, todos distintos"]

```

### Videos

1. **[Contains Duplicate - Leetcode 217 - Python](https://www.youtube.com/watch?v=3OamzN90kPg&t=75s)** (EN, ~7 min). NeetCode. Empieza en 01:15 (`t=75s`), capítulo «Drawing Explanation». Mismo tipo de problema (¿hay un valor repetido?). No es el enunciado de una entrevista real de FDE.
2. **[Two Sum - Leetcode 1 - HashMap - Python](https://www.youtube.com/watch?v=KLlXCFG5TnA&t=110s)** (EN, ~8 min). NeetCode. Empieza en 01:50 (`t=110s`), capítulo «One Pass (Conceptual)». El mapa de valores también aparece en otros easy de hashing. No es esta consigna.

## El pedido

**Enunciado inventado.**

Dado un arreglo `nums` de enteros, devolvé `True` si algún valor aparece al menos dos veces, si no `False`.

**Ejemplos (inventados):**

```
nums = [1, 2, 3, 1] → True
nums = [1, 2, 3, 4] → False
nums = [] → False
nums = [7] → False
```

## Requisitos

Correcto en los ejemplos; un enfoque O(n) tiempo (un set). Explicá también la fuerza bruta O(n²).

## Restricciones

**Constraints inventados:** `0 <= len(nums) <= 10^5`, enteros de 32-bit. Timer: 15–20 min.

## Preguntas que deberías hacer

- ¿El arreglo puede estar vacío?
- ¿Hay límite de memoria para un set?

## Qué suele evaluar el entrevistador

Si usás la plantilla de [esta ronda](../../README.md): ejemplo, fuerza bruta, enfoque, bordes, complejidad. No es una rúbrica de empresa.

## Giros y repreguntas

Si terminás antes, agregá un caso borde o un follow-up chico. No hace falta un giro de entrevista real.

## Tiempo

15–20 min.

<details>
<summary>Pistas (no es la solución)</summary>

- Un set de vistos: si el número ya está, True.
- Ordenar y comparar adyacentes es O(n log n).

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Ejemplo. 2. Fuerza bruta. 3. Set. 4. Complejidad.

</details>

> [!WARNING]
> **Spoiler.** Si ya intentaste esta consigna, hay una [solución explicada, con complejidad](../../ejemplos/01-elementos-duplicados.md). Intentá el problema antes.

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado (calentamiento, no sale de una entrevista real de FDE).

**Fuente:** Práctica general. Referencias: [NeetCode Roadmap](https://neetcode.io/roadmap) (Arrays & Hashing) y un set de 20 LeetCode easy en Python. Se parece a «Contains Duplicate»; **no lo presentes como enunciado oficial de una empresa**.

**Lo que reporta la fuente:** No aplica: no es un relato de entrevista. Es un calentamiento de esta ronda.

> [!NOTE]
> **Calentamiento inventado.** No es una consigna que alguien haya reportado en una entrevista real de FDE. Sirve para subir de a poco, no para afirmar que una empresa lo pregunta así.

</details>

---

[← Anterior: DSA / live coding](../../README.md) · [Siguiente → Two Sum](12-two-sum.md)
