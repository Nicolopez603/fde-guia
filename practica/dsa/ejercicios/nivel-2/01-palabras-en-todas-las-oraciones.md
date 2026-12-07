[fde](../../../../README.md) › [Práctica](../../../README.md) › [DSA / live coding](../../README.md) › [Nivel 2 — Intermedio](../../README.md#nivel-2) › **01. Palabras en todas las oraciones**

# Palabras que aparecen en todas las oraciones de un párrafo

Práctica de un problema de strings reportado en Palantir / Karat (02/2026). El enunciado de abajo es reconstruido.

**Nivel 2 — Intermedio** · [Ruta de la ronda](../../README.md#nivel-2)

## Contexto del cliente

Live coding (Karat o similar), 30–45 min para este problema (a veces son dos en la misma ronda). El entrevistador o la plataforma te dan un enunciado de strings. Comunicá mientras pensás.

## Para entender la consigna

### Ejemplo de entrada y salida (no es la solución)

```mermaid
flowchart TB
  P["Apple banana cherry. Banana apple. Apple banana lime."] --> S1["or1: apple banana cherry"]
  P --> S2["or2: banana apple"]
  P --> S3["or3: apple banana lime"]
  S1 --> I["intersección en minúsculas"]
  S2 --> I
  S3 --> I
  I --> O["Output: apple, banana"]

```

### Videos

1. **[Contains Duplicate - Leetcode 217 - Python](https://www.youtube.com/watch?v=3OamzN90kPg&t=75s)** (EN, ~7 min). NeetCode. Empieza en 01:15 (`t=75s`), capítulo «Drawing Explanation». Usa conjuntos / hashing, el mismo músculo que intersecar palabras entre oraciones. No es este enunciado.
2. **[Two Sum - Leetcode 1 - HashMap - Python](https://www.youtube.com/watch?v=KLlXCFG5TnA&t=110s)** (EN, ~8 min). NeetCode. Empieza en 01:50 (`t=110s`), capítulo «One Pass (Conceptual)». Otro easy de hash map, útil si venís de calentar arrays.

## El pedido

**Enunciado reconstruido (inventado).**

Dado un párrafo `paragraph` (string) con una o más oraciones terminadas en `.`, devolvé la lista de palabras que aparecen en **todas** las oraciones. Una palabra se compara en minúsculas. Ignorá oraciones vacías (por ejemplo, un `.` extra). El orden de salida: lexicográfico ascendente. No repitas una palabra en la salida.

**Ejemplos (inventados):**

```
Input:  "Apple banana cherry. Banana apple. Apple banana lime."
Output: ["apple", "banana"]

Input:  "One two. Three four."
Output: []

Input:  "Hello world."
Output: ["hello", "world"]

Input:  "Cats and dogs. Cats and birds. cats AND mice."
Output: ["and", "cats"]
```

## Requisitos

Funcionales: el caso feliz de los ejemplos; párrafo de una sola oración; ninguna palabra en común; mayúsculas/minúsculas; oraciones vacías.

No funcionales: explicar complejidad; no mutar el input si no hace falta.

## Restricciones

**Constraints inventados para practicar** (no oficiales):

- `1 <= len(paragraph) <= 10^5`
- Palabras de letras inglesas `[A-Za-z]+`, separadas por un espacio.
- El único signo de puntuación es `.` al final de cada oración.
- Tiempo objetivo: O(n) o O(n log k) por el sort de la salida, con n = largo del string.

Timer de la ronda: 25–35 min si hay un segundo problema. En Palantir el tiempo es estricto (a uno lo sacaron a los 30 min, según el loop).

## Preguntas que deberías hacer

- ¿Las palabras son case-insensitive?
- ¿Hay comas u otra puntuación?
- ¿El orden de salida importa?
- ¿Una palabra repetida en la misma oración cuenta una vez por oración?

## Qué suele evaluar el entrevistador

El relato solo marca el tema (strings en un screen Karat). En esta ronda: código correcto, bordes, complejidad, comunicar. Ver [plantilla](../../README.md). No invento rúbrica de Palantir.

## Giros y repreguntas

- *Inventado:* «¿Y si además te pido las que aparecen en al menos k oraciones?»
- Palabras con apóstrofe o guion (si relajás el constraint).

## Tiempo

25–35 min (o 30–60 min la ronda completa).

<details>
<summary>Pistas (no es la solución)</summary>

- Split por `.`, tokenizar, un set por oración, intersección, sort.
- Cuidado con el último split vacío.
- Lowercase antes de comparar.

</details>

<details>
<summary>Esquema de respuesta posible (solo outline)</summary>

1. Repetir enunciado + un ejemplo.
2. Fuerza bruta (contar en un mapa).
3. Sets + intersección.
4. Bordes y complejidad.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** Palantir, Karat, 02/2026, según el [banco](../../../../entrevistas/preguntas-reales.md): «Dado un párrafo, encontrar las palabras que aparecen en todas las oraciones.» El loop: coding screen Karat o propio, 30–60 min, strings/arrays/grafos. Relatos: [12/02/2026](https://www.reddit.com/r/InterviewCoderHQ/comments/1r2iu0o/palantir_new_grad_software_engineer_interview/) y [15/03/2026](https://www.reddit.com/r/InterviewCoderHQ/comments/1ruqmm3/palantir_swe_interview_breakdown/) en r/InterviewCoderHQ, citados en [`loops-por-empresa.md`](../../../../entrevistas/loops-por-empresa.md). Esos hilos no transcriben acá este enunciado palabra por palabra.

**Lo que reporta la fuente:** Dado un párrafo, encontrar las palabras que aparecen en todas las oraciones. No hay ejemplos, constraints ni firma oficiales.

> [!NOTE]
> El enunciado, los ejemplos y los constraints de esta página son **inventados para practicar**. No son el texto de Palantir, Karat, Google ni de ninguna plataforma oficial.

</details>

---

[← Anterior: Paréntesis válidos](../nivel-1/13-parentesis-validos.md) · [Siguiente → Parsear JSON](09-parsear-json.md)
