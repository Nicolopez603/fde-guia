[fde](../../../../README.md) › [Práctica](../../../README.md) › [DSA / live coding](../../README.md) › [Nivel 1 — Básico](../../README.md#nivel-1) › **13. Paréntesis válidos**

# Calentamiento: paréntesis válidos

Problema easy del bloque Stack del [roadmap de NeetCode](https://neetcode.io/roadmap). Inventado; se parece a «Valid Parentheses».

**Nivel 1 — Básico** · [Ruta de la ronda](../../README.md#nivel-1)

## Contexto del cliente

15–20 min, Python.

## Para entender la consigna

### Ejemplo de entrada y salida (no es la solución)

```mermaid
flowchart TB
  A["s = ()[]{}"] --> A1["True"]
  B["s = (]"] --> B1["False"]
  C["s = ([)]"] --> C1["False: el cierre no matchea el último abierto"]

```

### Videos

1. **[Valid Parentheses - Stack - Leetcode 20 - Python](https://www.youtube.com/watch?v=WTzjTskDFMg&t=85s)** (EN, ~11 min). NeetCode. Empieza en 01:25 (`t=85s`), capítulo «Drawing Explanation». Explicación del mismo problema clásico (Valid Parentheses), con un dibujo del stack.

## El pedido

**Enunciado inventado.**

Dado un string `s` que solo contiene `()[]{}`, devolvé `True` si está bien balanceado: cada apertura se cierra con el tipo correcto y en el orden correcto.

**Ejemplos (inventados):**

```
s = "()" → True
s = "()[]{}" → True
s = "(]" → False
s = "([)]" → False
s = "" → True
```

## Requisitos

Los ejemplos; un stack. Complejidad O(n).

## Restricciones

**Constraints inventados:** `0 <= len(s) <= 10^4`, solo esos seis caracteres. Timer: 15–20 min.

## Preguntas que deberías hacer

- ¿El vacío es válido? (sí, acá.)
- ¿Hay otros caracteres?

## Qué suele evaluar el entrevistador

Si el stack te sale natural y cubrís el cierre de más y la apertura de más.

## Giros y repreguntas

Si terminás antes, agregá un caso borde o un follow-up chico. No hace falta un giro de entrevista real.

## Tiempo

15–20 min.

<details>
<summary>Pistas (no es la solución)</summary>

- Apilá aperturas; un cierre tiene que matchear el tope.
- Al final el stack queda vacío.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Ejemplo. 2. Stack + mapa de pares. 3. Bordes.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado (calentamiento, no sale de una entrevista real de FDE).

**Fuente:** Práctica general. Stacks & Queues. [NeetCode](https://neetcode.io/roadmap), Stack. No es un enunciado FDE de este repo.

**Lo que reporta la fuente:** No aplica: no es un relato de entrevista. Es un calentamiento de esta ronda.

> [!NOTE]
> **Calentamiento inventado.** No es una consigna que alguien haya reportado en una entrevista real de FDE. Sirve para subir de a poco, no para afirmar que una empresa lo pregunta así.

</details>

---

[← Anterior: Two Sum](12-two-sum.md) · [Siguiente → Palabras en todas las oraciones](../nivel-2/01-palabras-en-todas-las-oraciones.md)
