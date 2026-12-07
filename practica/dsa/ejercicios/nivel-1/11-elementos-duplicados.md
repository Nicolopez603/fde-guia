[fde](../../../../README.md) › [Práctica](../../../README.md) › [DSA / live coding](../../README.md) › [Nivel 1 — Básico](../../README.md#nivel-1) › **11. Elementos duplicados**

# Calentamiento: ¿hay elementos duplicados?

Un problema fácil del tema «arreglos y tablas hash» (*Arrays & Hashing*), que es el primer bloque del [recorrido de NeetCode](https://neetcode.io/roadmap) y también el arranque de muchos planes de práctica de entrevistas. Lo armamos para este sitio; no es una pregunta de una entrevista de FDE.

## La situación

Tenés entre 10 y 20 minutos y lo resolvés en Python, en un editor simple o en un Google Doc, como en una prueba en línea fácil (*OA*, *online assessment*). Mientras programás, decí en voz alta cuánto tarda y cuánta memoria usa tu solución (su *complejidad*).

## Qué tenés que hacer

**Enunciado inventado.**

Recibís una lista `nums` de números enteros. Devolvé `True` si algún valor aparece al menos dos veces y `False` si no.

**Ejemplos (inventados):**

```
nums = [1, 2, 3, 1] → True
nums = [1, 2, 3, 4] → False
nums = [] → False
nums = [7] → False
```

### Un ejemplo (no es la solución)

```mermaid
flowchart TB
  I1["nums = [1, 2, 3, 1]"] --> O1["True, porque 1 aparece dos veces"]
  I2["nums = [1, 2, 3, 4]"] --> O2["False, todos distintos"]

```

**Tiempo:** 15 a 20 minutos.

## Qué tiene que incluir

- Que funcione con todos los ejemplos.
- Una solución que recorra la lista una sola vez, usando un conjunto (*set*) de números ya vistos. En notación de complejidad, eso es O(n): el tiempo crece en proporción al largo de la lista.
- Contá también la solución por fuerza bruta (comparar cada número con todos los demás), que es O(n²), y por qué es peor.

**Límites:** Restricciones inventadas: la lista tiene entre 0 y 100.000 elementos (`0 <= len(nums) <= 10^5`), y cada número es un entero de 32 bits. Tomate 15 a 20 minutos con reloj.

> [!WARNING]
> **Spoiler.** Si ya intentaste esta consigna, hay una [solución explicada, con complejidad](../../ejemplos/01-elementos-duplicados.md). Intentá el problema antes.

## Qué suelen evaluar

Si seguís los pasos de la [plantilla de esta ronda](../../README.md): un ejemplo a mano, la fuerza bruta, la idea mejor, los casos límite y la complejidad. No es una rúbrica de ninguna empresa.

## Para practicar más

### Preguntas que conviene hacer

- **¿La lista puede venir vacía?** Es el caso límite más común, y conviene confirmar qué hay que devolver.
- **¿Hay un límite de memoria?** El conjunto de vistos ocupa memoria extra; si está limitada, quizás convenga ordenar la lista y comparar vecinos.

### Qué te pueden cambiar o repreguntar

Si terminás antes, agregá un caso límite o una variante chica (por ejemplo, devolver cuál es el número repetido). No hace falta que sea un giro de una entrevista real.

## Para profundizar

Videos que ayudan con esta consigna:

1. **[Contains Duplicate - Leetcode 217 - Python](https://www.youtube.com/watch?v=3OamzN90kPg&t=75s)** (EN, ~7 min). NeetCode. Empieza en 01:15 (`t=75s`), capítulo «Drawing Explanation». Mismo tipo de problema (¿hay un valor repetido?). No es el enunciado de una entrevista real de FDE.
2. **[Two Sum - Leetcode 1 - HashMap - Python](https://www.youtube.com/watch?v=KLlXCFG5TnA&t=110s)** (EN, ~8 min). NeetCode. Empieza en 01:50 (`t=110s`), capítulo «One Pass (Conceptual)». El mapa de valores también aparece en otros easy de hashing. No es esta consigna.

<details>
<summary>Pistas (no es la solución)</summary>

- Un conjunto de números vistos: si el número ya está en el conjunto, devolvés `True`.
- Ordenar la lista y comparar cada número con el siguiente también funciona, pero ordenar cuesta O(n log n).

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Un ejemplo a mano.
2. La fuerza bruta.
3. La solución con conjunto.
4. La complejidad.

</details>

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
