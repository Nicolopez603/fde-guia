[fde](../../../../README.md) › [Práctica](../../../README.md) › [DSA / live coding](../../README.md) › [Nivel 1 — Básico](../../README.md#nivel-1) › **11. Elementos duplicados**

# Calentamiento: ¿hay elementos duplicados?

Problema easy de Arrays & Hashing, el primer bloque del [roadmap de NeetCode](https://neetcode.io/roadmap) y del arranque de Strings & Arrays en un recorrido de práctica de entrevistas. Inventado para este repo; no es una pregunta FDE.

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

**Fuente:** Práctica general. Referencias: [NeetCode Roadmap](https://neetcode.io/roadmap) (Arrays & Hashing) y un set de 20 LeetCode easy en Python. Se parece a «Contains Duplicate»; **no lo presentes como enunciado oficial de una empresa**.

**Lo que reporta la fuente:** No aplica: no es un relato de entrevista. Es un calentamiento de esta ronda.

> [!NOTE]
> **Calentamiento inventado.** No es un enunciado reportado en un loop FDE. Sirve para subir de a poco, no para afirmar que una empresa lo pregunta así.

> [!IMPORTANT]
> El [banco de preguntas](../../../../entrevistas/preguntas-reales.md) aclara que las fuentes reportan **el tema o un resumen**, no el texto oficial, salvo citas. **Esta página es un calentamiento inventado** para practicar.

## 2. Contexto del cliente

10–20 min, Python, en un editor simple o un Google Doc, como en un OA fácil. Comunicá complejidad.

## Para entender la consigna

> [!NOTE]
> Los videos son de un **problema parecido**, no el enunciado oficial de una empresa ni de este loop. Si hay diagrama, muestra el escenario como lo ve el cliente (o un ejemplo de entrada/salida), **no la solución**.

### Ejemplo de entrada y salida (no es la solución)

```mermaid
flowchart TB
  I1["nums = [1, 2, 3, 1]"] --> O1["True, porque 1 aparece dos veces"]
  I2["nums = [1, 2, 3, 4]"] --> O2["False, todos distintos"]

```

### Videos

1. **[Contains Duplicate - Leetcode 217 - Python](https://www.youtube.com/watch?v=3OamzN90kPg&t=75s)** (EN, ~7 min). NeetCode. Empieza en 01:15 (`t=75s`), capítulo «Drawing Explanation», verificado en los capítulos del video el 27/11/2026. Mismo tipo de problema (¿hay un valor repetido?). No es el enunciado de un loop FDE.
2. **[Two Sum - Leetcode 1 - HashMap - Python](https://www.youtube.com/watch?v=KLlXCFG5TnA&t=110s)** (EN, ~8 min). NeetCode. Empieza en 01:50 (`t=110s`), capítulo «One Pass (Conceptual)», verificado en los capítulos del video el 27/11/2026. El mapa de valores también aparece en otros easy de hashing. No es esta consigna.

## 3. El pedido

**Enunciado inventado.**

Dado un arreglo `nums` de enteros, devolvé `True` si algún valor aparece al menos dos veces, si no `False`.

**Ejemplos (inventados):**

```
nums = [1, 2, 3, 1] → True
nums = [1, 2, 3, 4] → False
nums = [] → False
nums = [7] → False
```

## 4. Requisitos

Correcto en los ejemplos; un enfoque O(n) tiempo (un set). Explicá también la fuerza bruta O(n²).

## 5. Restricciones

**Constraints inventados:** `0 <= len(nums) <= 10^5`, enteros de 32-bit. Timer: 15–20 min.

## 6. Preguntas que deberías hacer

- ¿El arreglo puede estar vacío?
- ¿Hay límite de memoria para un set?

## 7. Qué suele evaluar el entrevistador

Si usás la plantilla de [esta ronda](../../README.md): ejemplo, fuerza bruta, enfoque, bordes, complejidad. No es una rúbrica de empresa.

## 8. Giros y repreguntas

Si terminás antes, agregá un caso borde o un follow-up chico. No hace falta un giro de entrevista real.

## 9. Tiempo

15–20 min.

<details>
<summary>Pistas (no es la solución)</summary>

- Un set de vistos: si el número ya está, True.
- Ordenar y comparar adyacentes es O(n log n).

</details>

<details>
<summary>Esquema de respuesta posible (solo outline)</summary>

1. Ejemplo. 2. Fuerza bruta. 3. Set. 4. Complejidad.

</details>

> [!WARNING]
> **Spoiler.** Si ya intentaste esta consigna, hay una [solución explicada, con complejidad](../../ejemplos/01-elementos-duplicados.md). Intentá el problema antes.

---

[← Anterior: DSA / live coding](../../README.md) · [Siguiente → Two Sum](12-two-sum.md)
