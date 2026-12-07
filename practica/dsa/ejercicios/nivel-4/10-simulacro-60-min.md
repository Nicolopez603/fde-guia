[fde](../../../../README.md) › [Práctica](../../../README.md) › [DSA / live coding](../../README.md) › [Nivel 4 — Nivel entrevista FDE real](../../README.md#nivel-4) › **10. Simulacro 60 min**

# Simulacro: 3 problemas en 60 min (2 easy, 1 medium)

Práctica del formato que se reportó en Palantir FDE Londres (en HackerRank, octubre de 2026) y en ElevenLabs (en CodeSignal, según un relato de Madrid): tres ejercicios en 60 minutos, dos fáciles y uno más difícil. **Los tres enunciados de abajo son inventados**: no son los oficiales de esas empresas ni de esas plataformas.

## La situación

Es una prueba en línea (*OA*, *online assessment*) con un reloj que no perdona. En Palantir, según el proceso que recopila este sitio, a un candidato lo cortaron a los 30 minutos en una entrevista de programación: no te quedes hablando de más. En una prueba en línea no hay entrevistador: leé bien las restricciones, cubrí los casos límite y no dejes un problema fácil a medias por empezar el difícil.

### Formato del simulacro (no es una solución)

```mermaid
flowchart LR
  T["60 min, reloj estricto"] --> P1["P1 fácil"]
  T --> P2["P2 fácil"]
  T --> P3["P3 intermedio"]
  P3 --> Ej["P3: nums = [1,1,1], k = 2<br/>resultado: 2 subarreglos"]

```

## Qué tenés que hacer

**Tres enunciados inventados para este simulacro.** Resolvelos en Python, en un editor simple o en un documento, con un reloj de 60 minutos. No son de Palantir ni de ElevenLabs.

**P1. Fácil (inventado). Primera letra única.**

Recibís un texto `s` en minúsculas. Devolvé la posición de la primera letra que aparece una sola vez en todo el texto, o `-1` si no hay ninguna.

```
s = "abacabad" → 3  ('c')
s = "aabb" → -1
s = "z" → 0
```

**P2. Fácil (inventado). Pares con diferencia k.**

Recibís una lista de enteros `nums` (puede haber repetidos) y un número `k >= 0`. Devolvé cuántos pares de posiciones `i < j` cumplen que la diferencia entre sus valores es exactamente `k` (`abs(nums[i]-nums[j]) == k`).

```
nums = [1, 2, 3, 1], k = 1 → 3  (posiciones (0,1), (1,2) y (1,3))
Cuidado: contá pares de posiciones, no de valores distintos.
nums = [1, 1, 1], k = 0 → 3
```

**P3. Intermedio (inventado). Tramos que suman k.**

Recibís `nums` (enteros, que pueden ser negativos) y un número `k`. Devolvé cuántos tramos seguidos de la lista (*subarreglos contiguos*) suman exactamente `k`. (Se *parece* a un relato de DevRev sobre el problema «Subarray Sum Equals K», pero **este enunciado no es el de esa entrevista ni el de LeetCode**.)

```
nums = [1, 1, 1], k = 2 → 2
nums = [1, 2, 3], k = 3 → 2
nums = [1, -1, 1], k = 1 → 3
```

**Tiempo:** 60 minutos con reloj.

## Qué tiene que incluir

- Los tres problemas, si te da el tiempo. Si no, dos fáciles perfectos valen más que uno intermedio a medias.
- Los casos límite.
- En el intermedio, una complejidad razonable: con 100.000 números, tiene que recorrer la lista una vez (O(n)) usando un diccionario de sumas acumuladas, no comparar todos los tramos posibles (O(n²)).

**Límites:**

**Restricciones inventadas:**

- P1: el texto tiene entre 1 y 100.000 caracteres.
- P2: la lista tiene entre 1 y 100.000 números, enteros de 32 bits.
- P3: la lista tiene entre 1 y 100.000 números, que pueden ser negativos.
- 60 minutos de reloj. Si querés simular una prueba que prohíbe la IA, no la uses; si la habilitás, igual tenés que hacer que pasen todos los casos.

En algunos procesos de FDE se permite usar IA; en una prueba en línea clásica, no. Anotá en tu registro de práctica qué regla usaste.

## Qué suelen evaluar

En este formato, lo que importa es terminar dentro del tiempo. Son problemas que corrige una máquina, con reloj estricto y casi siempre fáciles. Mirá la [plantilla](../../README.md). Un motivo de rechazo reportado en Palantir: pasarse 10 minutos hablando en una entrevista de programación de 30.

## Para practicar más

### Preguntas que conviene hacer

En una prueba en línea no hay a quién preguntarle: decidí tus supuestos y dejalos escritos en un comentario en el código. En una entrevista en vivo, sí preguntá por las restricciones antes de programar.

### Qué te pueden cambiar o repreguntar

Si terminás antes, sumá pruebas o una nota sobre la complejidad. No empieces un cuarto problema a los 58 minutos.

## Para profundizar

Videos que ayudan con esta consigna:

1. **[Two Sum - Leetcode 1 - HashMap - Python](https://www.youtube.com/watch?v=KLlXCFG5TnA&t=110s)** (EN, ~8 min). NeetCode. Empieza en 01:50 (`t=110s`), capítulo «One Pass (Conceptual)». Un easy típico de OA (P1 de este simulacro es otro, pero el ritmo de un easy de hashing sirve).
2. **[Subarray Sum Equals K - Prefix Sums - Leetcode 560 - Python](https://www.youtube.com/watch?v=fFVZt-6sgyo&t=147s)** (EN, ~15 min). NeetCode. Empieza en 02:27 (`t=147s`), capítulo «Drawing Explanation». Subarray Sum Equals K, el tipo del P3 inventado de este simulacro. No es el enunciado oficial de Palantir ni de DevRev.
3. **[Valid Parentheses - Stack - Leetcode 20 - Python](https://www.youtube.com/watch?v=WTzjTskDFMg&t=85s)** (EN, ~11 min). NeetCode. Empieza en 01:25 (`t=85s`), capítulo «Drawing Explanation». Otro easy clásico para completar un set de 60 min.

<details>
<summary>Pistas (no es la solución)</summary>

- Orden sugerido: P1, P2, P3. Si a los 15 minutos te trabás con P2, pasá a P3 y volvé después.
- P1: contá cuántas veces aparece cada letra y después recorré el texto otra vez buscando la primera con cuenta 1.
- P2: un diccionario con cuántas veces aparece cada valor. Con `k=0`, por cada valor que aparece `c` veces hay `c*(c-1)/2` pares.
- P3: mientras recorrés, llevá la suma acumulada y un diccionario con cuántas veces viste cada suma; en cada paso, buscá cuántas veces viste `suma - k`.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Reloj a la vista.
2. P1 completo.
3. P2 completo.
4. P3, con el diccionario de sumas acumuladas.
5. Cinco minutos para revisar los casos límite.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** Palantir FDE Londres, Glassdoor, 10/2026, banco: «HackerRank de 60 minutos con 3 preguntas: dos tipo LeetCode fácil y una media.» Loop: [Glassdoor Londres](https://www.glassdoor.es/Entrevista/Palantir-Technologies-Forward-Deployed-Engineer-Preguntas-de-entrevista-EI_IE236375.0,21_KO22,47.htm). ElevenLabs: CodeSignal 60 min, 3 ejercicios (2 fáciles, 1 difícil), relato de Madrid; Aced/Glassdoor en [`por-empresa.md`](../../../../entrevistas/por-empresa.md). El formato es lo que está reportado; los problemas no.

**Lo que reporta la fuente:** El formato (60 min, 3 preguntas, dos easy y una media/difícil). No hay los tres enunciados oficiales.

> [!NOTE]
> El enunciado, los ejemplos y los constraints de esta página son **inventados para practicar**. No son el texto de Palantir, Karat, Google ni de ninguna plataforma oficial.

</details>

---

[← Anterior: Camino más corto en grilla](../nivel-3/02-camino-mas-corto-grilla.md) · [Siguiente → DSA / live coding](../../README.md)
