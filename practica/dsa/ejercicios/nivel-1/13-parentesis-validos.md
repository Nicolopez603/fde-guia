[fde](../../../../README.md) › [Práctica](../../../README.md) › [DSA / live coding](../../README.md) › [Nivel 1 — Básico](../../README.md#nivel-1) › **13. Paréntesis válidos**

# Calentamiento: paréntesis válidos

Un problema fácil del bloque de pilas (*Stack*) del [recorrido de NeetCode](https://neetcode.io/roadmap). El enunciado es nuestro, pero se parece a «Valid Parentheses» de LeetCode.

## La situación

Tenés entre 15 y 20 minutos, en Python.

## Qué tenés que hacer

**Enunciado inventado.**

Recibís un texto `s` que solo tiene los caracteres `()[]{}`. Devolvé `True` si está bien balanceado: cada símbolo que abre se cierra con el del mismo tipo y en el orden correcto.

**Ejemplos (inventados):**

```
s = "()" → True
s = "()[]{}" → True
s = "(]" → False
s = "([)]" → False
s = "" → True
```

### Un ejemplo (no es la solución)

```mermaid
flowchart TB
  A["s = ()[]{}"] --> A1["True"]
  B["s = (]"] --> B1["False"]
  C["s = ([)]"] --> C1["False: el cierre no matchea el último abierto"]

```

**Tiempo:** 15 a 20 minutos.

## Qué tiene que incluir

- Que funcione con los ejemplos.
- Una solución con una pila: una lista donde vas apilando lo que se abre y sacando lo de arriba cuando algo se cierra.
- Que recorra el texto una sola vez (O(n)).

**Límites:** Restricciones inventadas: el texto tiene entre 0 y 10.000 caracteres (`0 <= len(s) <= 10^4`), y solo esos seis. Tomate 15 a 20 minutos con reloj.

## Qué suelen evaluar

Si usar una pila te sale de forma natural, y si cubrís los dos errores típicos: un cierre que sobra y una apertura que nunca se cierra.

## Para practicar más

### Preguntas que conviene hacer

- **¿Un texto vacío cuenta como válido?** Acá sí, pero es un caso límite que conviene confirmar antes de programar.
- **¿Puede haber otros caracteres además de los paréntesis?** Si los hay, tenés que decidir si los ignorás o si invalidan el texto.

### Qué te pueden cambiar o repreguntar

Si terminás antes, agregá un caso límite o una variante chica (por ejemplo, devolver la posición del primer error). No hace falta que sea un giro de una entrevista real.

## Para profundizar

Videos que ayudan con esta consigna:

1. **[Valid Parentheses - Stack - Leetcode 20 - Python](https://www.youtube.com/watch?v=WTzjTskDFMg&t=85s)** (EN, ~11 min). NeetCode. Empieza en 01:25 (`t=85s`), capítulo «Drawing Explanation». Explicación del mismo problema clásico (Valid Parentheses), con un dibujo del stack.

<details>
<summary>Pistas (no es la solución)</summary>

- Apilá los símbolos que abren; cada símbolo que cierra tiene que corresponder con el que está arriba de la pila.
- Al final, la pila tiene que quedar vacía.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Un ejemplo a mano.
2. La pila y un diccionario que relacione cada cierre con su apertura.
3. Los casos límite.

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
