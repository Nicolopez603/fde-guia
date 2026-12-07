[fde](../../../../README.md) › [Práctica](../../../README.md) › [DSA / live coding](../../README.md) › [Nivel 4 — Nivel entrevista FDE real](../../README.md#nivel-4) › **10. Simulacro 60 min**

# Simulacro: 3 problemas en 60 min (2 easy, 1 medium)

Práctica del formato reportado en Palantir FDE Londres (HackerRank, 10/2026) y en ElevenLabs (CodeSignal, relato de Madrid): 3 ejercicios en 60 min, dos fáciles y uno más difícil. **Los tres enunciados de abajo son inventados** y no son los oficiales de esas empresas ni de esas plataformas.

**Nivel 4 — Nivel entrevista FDE real** · [Ruta de la ronda](../../README.md#nivel-4)

> [!NOTE]
> **Nivel 4 — Nivel entrevista FDE real.** Lo que entrena este nivel y el criterio para subir están en el [README de la ronda](../../README.md#niveles).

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

**Fuente:** Palantir FDE Londres, Glassdoor, 10/2026, banco: «HackerRank de 60 minutos con 3 preguntas: dos tipo LeetCode fácil y una media.» Loop: [Glassdoor Londres](https://www.glassdoor.es/Entrevista/Palantir-Technologies-Forward-Deployed-Engineer-Preguntas-de-entrevista-EI_IE236375.0,21_KO22,47.htm). ElevenLabs: CodeSignal 60 min, 3 ejercicios (2 fáciles, 1 difícil), relato de Madrid; Aced/Glassdoor en [`loops-por-empresa.md`](../../../../entrevistas/loops-por-empresa.md). El formato es lo que está reportado; los problemas no.

**Lo que reporta la fuente:** El formato (60 min, 3 preguntas, dos easy y una media/difícil). No hay los tres enunciados oficiales.

> [!IMPORTANT]
> El [banco de preguntas](../../../../entrevistas/preguntas-reales.md) aclara que las fuentes reportan **el tema o un resumen**, no el texto oficial de la entrevista, salvo cuando abajo se cita entre comillas lo que sí aparece. **El resto de esta página es una consigna reconstruida / un ejemplo parecido inventado** para practicar. No afirmamos que la empresa haya pedido estos detalles.

> [!NOTE]
> El enunciado, los ejemplos y los constraints de esta página son **inventados para practicar**. No son el texto de Palantir, Karat, Google ni de ninguna plataforma oficial.

## 2. Contexto del cliente

OA con reloj estricto. En Palantir, a uno lo sacaron a los 30 min en un coding (loop): no te quedes charlando. En un OA no hay entrevistador: leé constraints, cubrí bordes, no dejes un easy a medias por arrancar el medium.

## Para entender la consigna

> [!NOTE]
> Los videos son de un **problema parecido**, no el enunciado oficial de una empresa ni de este loop. Si hay diagrama, muestra el escenario como lo ve el cliente (o un ejemplo de entrada/salida), **no la solución**.

### Formato del simulacro (no es una solución)

```mermaid
flowchart LR
  T["60 min, reloj estricto"] --> P1["P1 easy"]
  T --> P2["P2 easy"]
  T --> P3["P3 medium"]
  P3 --> Ej["Ejemplo P3: nums = [1,1,1], k = 2\nOutput: 2 subarreglos"]

```

### Videos

1. **[Two Sum - Leetcode 1 - HashMap - Python](https://www.youtube.com/watch?v=KLlXCFG5TnA&t=110s)** (EN, ~8 min). NeetCode. Empieza en 01:50 (`t=110s`), capítulo «One Pass (Conceptual)», verificado en los capítulos del video el 27/11/2026. Un easy típico de OA (P1 de este simulacro es otro, pero el ritmo de un easy de hashing sirve).
2. **[Subarray Sum Equals K - Prefix Sums - Leetcode 560 - Python](https://www.youtube.com/watch?v=fFVZt-6sgyo&t=147s)** (EN, ~15 min). NeetCode. Empieza en 02:27 (`t=147s`), capítulo «Drawing Explanation», verificado en los capítulos del video el 27/11/2026. Subarray Sum Equals K, el tipo del P3 inventado de este simulacro. No es el enunciado oficial de Palantir ni de DevRev.
3. **[Valid Parentheses - Stack - Leetcode 20 - Python](https://www.youtube.com/watch?v=WTzjTskDFMg&t=85s)** (EN, ~11 min). NeetCode. Empieza en 01:25 (`t=85s`), capítulo «Drawing Explanation», verificado en los capítulos del video el 27/11/2026. Otro easy clásico para completar un set de 60 min.

## 3. El pedido

**Tres enunciados inventados para este simulacro.** Hacelos en un editor simple o en un doc, con timer de 60 min, en Python. No son de Palantir ni de ElevenLabs.

**P1 — Easy (inventado). Primera letra única.**

Dado un string `s` de minúsculas, devolvé el índice de la primera letra que aparece una sola vez, o `-1`.

```
s = "abacabad" → 7  ('d')
s = "aabb" → -1
s = "z" → 0
```

**P2 — Easy (inventado). Suma de pares con diferencia k.**

Dado un arreglo de enteros `nums` (puede haber repetidos) y un `k >= 0`, cuántos pares de índices `i < j` cumplen `abs(nums[i]-nums[j]) == k`.

```
nums = [1, 2, 3, 1], k = 1 → 2  ((1,2) y (2,3); los dos 1 con 2 cuentan uno si hay un 2)
Cuidado: contá índices, no valores únicos.
nums = [1, 1, 1], k = 0 → 3
```

**P3 — Medium (inventado). Subarreglo con suma k.**

Dado `nums` (enteros, pueden ser negativos) y un `k`, cuántos subarreglos contiguos suman `k`. (Se *parece* a un relato de DevRev sobre «Subarray Sum Equals K»; **este enunciado no es el de esa entrevista ni el de LeetCode**.)

```
nums = [1, 1, 1], k = 2 → 2
nums = [1, 2, 3], k = 3 → 2
nums = [1, -1, 1], k = 1 → 3
```

## 4. Requisitos

Los tres, si llega; si no, dos easy perfectos > un medium a medias. Casos borde. Complejidad razonable en el medium (O(n) con un mapa de prefijos, no O(n²) si n es 10^5).

## 5. Restricciones

**Constraints inventados:**

- P1: `1 <= len(s) <= 10^5`
- P2: `1 <= n <= 10^5`, valores en un rango de 32-bit
- P3: `1 <= n <= 10^5`, enteros pueden ser negativos
- 60 min reloj, sin IA si querés simular un OA que la prohíbe (si la habilitás, igual te tienen que cerrar los casos).

En FDE a veces hay IA; en un OA clásico, no. Anotá en el log cuál regla usaste.

## 6. Preguntas que deberías hacer

En un OA no hay a quién preguntar: fijá supuestos y documentalos en un comentario. En un live, preguntá constraints.

## 7. Qué suele evaluar el entrevistador

El formato: terminar bajo reloj. Silver: challenges automáticos, reloj estricto, a menudo easy. [Plantilla](../../README.md). Motivo de rechazo en Palantir: hablar 10 min en un coding de 30.

## 8. Giros y repreguntas

Si terminás antes: tests extra, o una nota de complejidad. No empieces un cuarto problema a los 58 min.

## 9. Tiempo

60 min cronometrados.

<details>
<summary>Pistas (no es la solución)</summary>

- Orden sugerido: P1, P2, P3. Si P2 se traba a los 15 min, pasá a P3 y volvé.
- P1: un conteo + una segunda pasada.
- P2: un mapa de frecuencias; con k=0, combinatorio `c*(c-1)/2`.
- P3: prefijos + mapa de cuántas veces viste `prefix-k`.

</details>

<details>
<summary>Esquema de respuesta posible (solo outline)</summary>

1. Timer visible. 2. P1 completo. 3. P2 completo. 4. P3 (mapa de prefijos). 5. 5 min de revisar bordes.

</details>

---

[← Anterior: Camino más corto en grilla](../nivel-3/02-camino-mas-corto-grilla.md) · [Siguiente → DSA / live coding](../../README.md)
