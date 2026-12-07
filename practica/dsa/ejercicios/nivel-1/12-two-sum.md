[fde](../../../../README.md) › [Práctica](../../../README.md) › [DSA / live coding](../../README.md) › [Nivel 1 — Básico](../../README.md#nivel-1) › **12. Two Sum**

# Calentamiento: Two Sum

El problema fácil clásico que se resuelve guardando, para cada número, el que le falta para llegar a la suma (el *complemento*). Es el siguiente del bloque de arreglos y tablas hash de NeetCode. Lo usamos para practicar; el enunciado de LeetCode no sale de una entrevista real de FDE.

## La situación

Tenés entre 15 y 25 minutos, en Python y en un editor simple. Es el segundo problema fácil del recorrido.

## Qué tenés que hacer

**Enunciado inventado.**

Recibís una lista `nums` y un número `target`. Devolvé las **posiciones** (índices) de dos números distintos de la lista que sumen `target`. Siempre hay exactamente una solución. No podés usar el mismo elemento dos veces, y no importa en qué orden devuelvas los dos índices.

**Ejemplos (inventados):**

```
nums = [2, 7, 11, 15], target = 9 → [0, 1]
nums = [3, 2, 4], target = 6 → [1, 2]
nums = [3, 3], target = 6 → [0, 1]
```

### Un ejemplo (no es la solución)

```mermaid
flowchart TB
  I["nums = [2, 7, 11, 15], target = 9"] --> Q["¿Qué dos índices suman 9?"]
  Q --> O["Output: [0, 1] porque 2 + 7 = 9"]

```

**Tiempo:** 15 a 25 minutos.

## Qué tiene que incluir

- Que funcione con los ejemplos.
- Una solución que recorra la lista una sola vez (O(n)) usando un diccionario que guarde cada valor con su posición. La fuerza bruta, que prueba todos los pares (O(n²)), la podés mencionar, pero no como solución final.

**Límites:** Restricciones inventadas: la lista tiene entre 2 y 100.000 elementos (`2 <= len(nums) <= 10^5`). Tomate 15 a 25 minutos con reloj.

## Qué suelen evaluar

Según la plantilla de la ronda: que se te ocurra guardar los complementos en un diccionario y que cubras los casos límite, como dos números iguales.

## Para practicar más

### Preguntas que conviene hacer

- **¿Siempre hay una solución?** En esta versión sí. Si no la hubiera, tendrías que decidir qué devolver.
- **Si hubiera más de un par posible, ¿puedo devolver cualquiera?** Acá hay uno solo, pero preguntarlo muestra que pensás en los casos que el enunciado no cubre.

### Qué te pueden cambiar o repreguntar

Si terminás antes, agregá un caso límite o una variante chica (por ejemplo, qué pasa si la lista ya viene ordenada). No hace falta que sea un giro de una entrevista real.

## Para profundizar

Videos que ayudan con esta consigna:

1. **[Two Sum - Leetcode 1 - HashMap - Python](https://www.youtube.com/watch?v=KLlXCFG5TnA&t=110s)** (EN, ~8 min). NeetCode. Empieza en 01:50 (`t=110s`), capítulo «One Pass (Conceptual)». Explicación del mismo problema clásico (Two Sum). El enunciado de LeetCode no es el de una entrevista real de FDE, pero el tipo coincide.

<details>
<summary>Pistas (no es la solución)</summary>

- Mientras recorrés la lista, buscá `target - nums[i]` en el diccionario de números que ya viste.
- Fijate que no termines usando el mismo índice dos veces.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Un ejemplo a mano.
2. La fuerza bruta.
3. La solución con diccionario.
4. La complejidad.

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
