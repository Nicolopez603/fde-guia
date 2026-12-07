[fde](../../../../README.md) › [Práctica](../../../README.md) › [DSA / live coding](../../README.md) › [Nivel 2 — Intermedio](../../README.md#nivel-2) › **01. Palabras en todas las oraciones**

# Palabras que aparecen en todas las oraciones de un párrafo

Práctica de un problema de texto que alguien reportó en una entrevista de Palantir hecha a través de Karat (una empresa que hace entrevistas técnicas para otras), en febrero de 2026. El enunciado de abajo es una reconstrucción.

## La situación

Es una entrevista de programación en vivo (en Karat o una plataforma parecida), y tenés 30 a 45 minutos para este problema; a veces hay dos problemas en la misma ronda. El entrevistador o la plataforma te dan un enunciado sobre manejo de texto. Contá lo que vas pensando mientras programás.

## Qué tenés que hacer

**Enunciado reconstruido (inventado).**

Recibís un párrafo `paragraph` (un texto) con una o más oraciones, cada una terminada en punto. Devolvé la lista de palabras que aparecen en **todas** las oraciones. Las palabras se comparan en minúsculas. Ignorá las oraciones vacías (por ejemplo, un punto de más). Devolvé las palabras ordenadas alfabéticamente y sin repetir.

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

### Un ejemplo (no es la solución)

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

**Tiempo:** 25 a 35 minutos para este problema (la ronda completa dura entre 30 y 60).

## Qué tiene que incluir

**Casos que tiene que resolver:** el caso normal de los ejemplos; un párrafo de una sola oración; oraciones sin ninguna palabra en común; mayúsculas y minúsculas mezcladas; oraciones vacías.

**Además:** explicar la complejidad, y no modificar el texto de entrada si no hace falta.

**Límites:**

**Restricciones inventadas para practicar** (no son oficiales):

- El párrafo tiene entre 1 y 100.000 caracteres (`1 <= len(paragraph) <= 10^5`).
- Las palabras están formadas solo por letras sin acentos (`[A-Za-z]+`) y separadas por un espacio.
- El único signo de puntuación es el punto al final de cada oración.
- Objetivo de tiempo: que recorra el texto una vez (O(n), con n el largo del texto), más lo que cueste ordenar el resultado.

Tomate el tiempo: 25 a 35 minutos si hay un segundo problema. En Palantir el tiempo es estricto: según el proceso que recopila este sitio, a un candidato lo cortaron a los 30 minutos.

## Qué suelen evaluar

El relato solo dice el tema: manejo de texto en una entrevista inicial con Karat. En esta ronda pesan que el código funcione, los casos límite, la complejidad y que expliques lo que hacés. Mirá la [plantilla](../../README.md). No hay una rúbrica de Palantir.

## Para practicar más

### Preguntas que conviene hacer

- **¿Da igual si una palabra está en mayúscula o en minúscula?** Si no lo preguntás, «Apple» y «apple» pueden quedar como palabras distintas y el resultado sale mal.
- **¿Puede haber comas u otros signos además del punto?** Cambia cómo separás las palabras.
- **¿Importa el orden de la lista que devuelvo?** Si importa, tenés que ordenar al final, y eso suma a la complejidad.
- **Si una palabra se repite dentro de la misma oración, ¿cuenta una sola vez?** Te confirma que alcanza con un conjunto por oración en vez de contar repeticiones.

### Qué te pueden cambiar o repreguntar

- *Inventado:* «¿Y si ahora te pido las palabras que aparecen en al menos k oraciones?»
- Palabras con apóstrofo o con guion (si aflojás la restricción de solo letras).

## Para profundizar

Videos que ayudan con esta consigna:

1. **[Contains Duplicate - Leetcode 217 - Python](https://www.youtube.com/watch?v=3OamzN90kPg&t=75s)** (EN, ~7 min). NeetCode. Empieza en 01:15 (`t=75s`), capítulo «Drawing Explanation». Usa conjuntos / hashing, el mismo músculo que intersecar palabras entre oraciones. No es este enunciado.
2. **[Two Sum - Leetcode 1 - HashMap - Python](https://www.youtube.com/watch?v=KLlXCFG5TnA&t=110s)** (EN, ~8 min). NeetCode. Empieza en 01:50 (`t=110s`), capítulo «One Pass (Conceptual)». Otro easy de hash map, útil si venís de calentar arrays.

<details>
<summary>Pistas (no es la solución)</summary>

- Separá el texto por puntos, partí cada oración en palabras, armá un conjunto por oración, quedate con las palabras que están en todos los conjuntos (la *intersección*) y ordená.
- Cuidado con el pedazo vacío que queda después del último punto.
- Pasá todo a minúsculas antes de comparar.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Repetir el enunciado con tus palabras y hacer un ejemplo.
2. Fuerza bruta (contar las palabras en un diccionario).
3. Conjuntos e intersección.
4. Casos límite y complejidad.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** Palantir, Karat, 02/2026, según el [banco](../../../../entrevistas/preguntas-reales.md): «Dado un párrafo, encontrar las palabras que aparecen en todas las oraciones.» El loop: coding screen Karat o propio, 30–60 min, strings/arrays/grafos. Relatos: [12/02/2026](https://www.reddit.com/r/InterviewCoderHQ/comments/1r2iu0o/palantir_new_grad_software_engineer_interview/) y [15/03/2026](https://www.reddit.com/r/InterviewCoderHQ/comments/1ruqmm3/palantir_swe_interview_breakdown/) en r/InterviewCoderHQ, citados en [`por-empresa.md`](../../../../entrevistas/por-empresa.md). Esos hilos no transcriben acá este enunciado palabra por palabra.

**Lo que reporta la fuente:** Dado un párrafo, encontrar las palabras que aparecen en todas las oraciones. No hay ejemplos, constraints ni firma oficiales.

> [!NOTE]
> El enunciado, los ejemplos y los constraints de esta página son **inventados para practicar**. No son el texto de Palantir, Karat, Google ni de ninguna plataforma oficial.

</details>

---

[← Anterior: Paréntesis válidos](../nivel-1/13-parentesis-validos.md) · [Siguiente → Parsear JSON](09-parsear-json.md)
