[fde](../../../../README.md) › [Práctica](../../../README.md) › [DSA / live coding](../../README.md) › [Nivel 1 — Básico](../../README.md#nivel-1) › **13. Paréntesis válidos**

# Calentamiento: paréntesis válidos

Easy de Stack, el bloque que un recorrido de práctica de entrevistas pone después de Strings & Arrays (7/12–20/12) y que NeetCode pone en Stack. Inventado; se parece a «Valid Parentheses».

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

**Fuente:** Práctica general. Stacks & Queues. [NeetCode](https://neetcode.io/roadmap), Stack. No es un enunciado FDE de este repo.

**Lo que reporta la fuente:** No aplica: no es un relato de entrevista. Es un calentamiento de esta ronda.

> [!NOTE]
> **Calentamiento inventado.** No es un enunciado reportado en un loop FDE. Sirve para subir de a poco, no para afirmar que una empresa lo pregunta así.

> [!IMPORTANT]
> El [banco de preguntas](../../../../entrevistas/preguntas-reales.md) aclara que las fuentes reportan **el tema o un resumen**, no el texto oficial, salvo citas. **Esta página es un calentamiento inventado** para practicar.

## 2. Contexto del cliente

15–20 min, Python.

## Para entender la consigna

> [!NOTE]
> Los videos son de un **problema parecido**, no el enunciado oficial de una empresa ni de este loop. Si hay diagrama, muestra el escenario como lo ve el cliente (o un ejemplo de entrada/salida), **no la solución**.

### Ejemplo de entrada y salida (no es la solución)

```mermaid
flowchart TB
  A["s = ()[]{}"] --> A1["True"]
  B["s = (]"] --> B1["False"]
  C["s = ([)]"] --> C1["False: el cierre no matchea el último abierto"]

```

### Videos

1. **[Valid Parentheses - Stack - Leetcode 20 - Python](https://www.youtube.com/watch?v=WTzjTskDFMg&t=85s)** (EN, ~11 min). NeetCode. Empieza en 01:25 (`t=85s`), capítulo «Drawing Explanation», verificado en los capítulos del video el 27/11/2026. Explicación del mismo problema clásico (Valid Parentheses), con un dibujo del stack.

## 3. El pedido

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

## 4. Requisitos

Los ejemplos; un stack. Complejidad O(n).

## 5. Restricciones

**Constraints inventados:** `0 <= len(s) <= 10^4`, solo esos seis caracteres. Timer: 15–20 min.

## 6. Preguntas que deberías hacer

- ¿El vacío es válido? (sí, acá.)
- ¿Hay otros caracteres?

## 7. Qué suele evaluar el entrevistador

Si el stack te sale natural y cubrís el cierre de más y la apertura de más.

## 8. Giros y repreguntas

Si terminás antes, agregá un caso borde o un follow-up chico. No hace falta un giro de entrevista real.

## 9. Tiempo

15–20 min.

<details>
<summary>Pistas (no es la solución)</summary>

- Apilá aperturas; un cierre tiene que matchear el tope.
- Al final el stack queda vacío.

</details>

<details>
<summary>Esquema de respuesta posible (solo outline)</summary>

1. Ejemplo. 2. Stack + mapa de pares. 3. Bordes.

</details>

---

[← Anterior: Two Sum](12-two-sum.md) · [Siguiente → Palabras en todas las oraciones](../nivel-2/01-palabras-en-todas-las-oraciones.md)
