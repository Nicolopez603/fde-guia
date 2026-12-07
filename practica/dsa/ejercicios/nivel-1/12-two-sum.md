[fde](../../../../README.md) › [Práctica](../../../README.md) › [DSA / live coding](../../README.md) › [Nivel 1 — Básico](../../README.md#nivel-1) › **12. Two Sum**

# Calentamiento: Two Sum

El easy clásico de un mapa de complementos. Sigue Arrays & Hashing de NeetCode. Inventado acá como práctica; el enunciado de LeetCode no es de una entrevista real de FDE.

**Nivel 1 — Básico** · [Ruta de la ronda](../../README.md#nivel-1)

## Contexto del cliente

15–25 min, Python, editor simple. Es el segundo easy de la ruta.

## Para entender la consigna

### Ejemplo de entrada y salida (no es la solución)

```mermaid
flowchart TB
  I["nums = [2, 7, 11, 15], target = 9"] --> Q["¿Qué dos índices suman 9?"]
  Q --> O["Output: [0, 1] porque 2 + 7 = 9"]

```

### Videos

1. **[Two Sum - Leetcode 1 - HashMap - Python](https://www.youtube.com/watch?v=KLlXCFG5TnA&t=110s)** (EN, ~8 min). NeetCode. Empieza en 01:50 (`t=110s`), capítulo «One Pass (Conceptual)». Explicación del mismo problema clásico (Two Sum). El enunciado de LeetCode no es el de una entrevista real de FDE, pero el tipo coincide.

## El pedido

**Enunciado inventado.**

Dado `nums` y un `target`, devolvé los **índices** de dos números distintos que sumen `target`. Hay exactamente una solución. No uses el mismo elemento dos veces. El orden de los dos índices no importa.

**Ejemplos (inventados):**

```
nums = [2, 7, 11, 15], target = 9 → [0, 1]
nums = [3, 2, 4], target = 6 → [1, 2]
nums = [3, 3], target = 6 → [0, 1]
```

## Requisitos

Los ejemplos; O(n) con un mapa valor→índice (no la fuerza bruta O(n²) como solución final).

## Restricciones

**Constraints inventados:** `2 <= len(nums) <= 10^5`. Timer: 15–25 min.

## Preguntas que deberías hacer

- ¿Hay siempre una solución? (sí, en esta versión.)
- ¿Puedo devolver cualquier par si hubiera más de uno? (acá hay uno solo.)

## Qué suele evaluar el entrevistador

Plantilla de la ronda: mapa de complementos y bordes (dos iguales).

## Giros y repreguntas

Si terminás antes, agregá un caso borde o un follow-up chico. No hace falta un giro de entrevista real.

## Tiempo

15–25 min.

<details>
<summary>Pistas (no es la solución)</summary>

- Mientras recorres, buscá `target - nums[i]` en el mapa de ya vistos.
- No pises el índice actual.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Ejemplo a mano. 2. Fuerza bruta. 3. Hash map. 4. Complejidad.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado (calentamiento, no sale de una entrevista real de FDE).

**Fuente:** Práctica general. [NeetCode Roadmap](https://neetcode.io/roadmap), Arrays & Hashing. Se parece a «Two Sum»; no es una pregunta reportada en una entrevista de FDE de este repo.

**Lo que reporta la fuente:** No aplica: no es un relato de entrevista. Es un calentamiento de esta ronda.

> [!NOTE]
> **Calentamiento inventado.** No es una consigna que alguien haya reportado en una entrevista real de FDE. Sirve para subir de a poco, no para afirmar que una empresa lo pregunta así.

</details>

---

[← Anterior: Elementos duplicados](11-elementos-duplicados.md) · [Siguiente → Paréntesis válidos](13-parentesis-validos.md)
