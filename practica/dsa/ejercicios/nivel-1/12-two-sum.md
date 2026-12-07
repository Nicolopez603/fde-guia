[fde](../../../../README.md) › [Práctica](../../../README.md) › [DSA / live coding](../../README.md) › [Nivel 1 — Básico](../../README.md#nivel-1) › **12. Two Sum**

# Calentamiento: Two Sum

El easy clásico de un mapa de complementos. Sigue Arrays & Hashing de NeetCode. Inventado acá como práctica; el enunciado de LeetCode no es de un loop FDE.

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

**Fuente:** Práctica general. [NeetCode Roadmap](https://neetcode.io/roadmap), Arrays & Hashing. Se parece a «Two Sum»; no es una pregunta reportada en un loop FDE de este repo.

**Lo que reporta la fuente:** No aplica: no es un relato de entrevista. Es un calentamiento de esta ronda.

> [!NOTE]
> **Calentamiento inventado.** No es un enunciado reportado en un loop FDE. Sirve para subir de a poco, no para afirmar que una empresa lo pregunta así.

> [!IMPORTANT]
> El [banco de preguntas](../../../../entrevistas/preguntas-reales.md) aclara que las fuentes reportan **el tema o un resumen**, no el texto oficial, salvo citas. **Esta página es un calentamiento inventado** para practicar.

## 2. Contexto del cliente

15–25 min, Python, editor simple. Es el segundo easy de la ruta.

## Para entender la consigna

> [!NOTE]
> Los videos son de un **problema parecido**, no el enunciado oficial de una empresa ni de este loop. Si hay diagrama, muestra el escenario como lo ve el cliente (o un ejemplo de entrada/salida), **no la solución**.

### Ejemplo de entrada y salida (no es la solución)

```mermaid
flowchart TB
  I["nums = [2, 7, 11, 15], target = 9"] --> Q["¿Qué dos índices suman 9?"]
  Q --> O["Output: [0, 1] porque 2 + 7 = 9"]

```

### Videos

1. **[Two Sum - Leetcode 1 - HashMap - Python](https://www.youtube.com/watch?v=KLlXCFG5TnA&t=110s)** (EN, ~8 min). NeetCode. Empieza en 01:50 (`t=110s`), capítulo «One Pass (Conceptual)», verificado en los capítulos del video el 27/11/2026. Explicación del mismo problema clásico (Two Sum). El enunciado de LeetCode no es el de un loop FDE, pero el tipo coincide.

## 3. El pedido

**Enunciado inventado.**

Dado `nums` y un `target`, devolvé los **índices** de dos números distintos que sumen `target`. Hay exactamente una solución. No uses el mismo elemento dos veces. El orden de los dos índices no importa.

**Ejemplos (inventados):**

```
nums = [2, 7, 11, 15], target = 9 → [0, 1]
nums = [3, 2, 4], target = 6 → [1, 2]
nums = [3, 3], target = 6 → [0, 1]
```

## 4. Requisitos

Los ejemplos; O(n) con un mapa valor→índice (no la fuerza bruta O(n²) como solución final).

## 5. Restricciones

**Constraints inventados:** `2 <= len(nums) <= 10^5`. Timer: 15–25 min.

## 6. Preguntas que deberías hacer

- ¿Hay siempre una solución? (sí, en esta versión.)
- ¿Puedo devolver cualquier par si hubiera más de uno? (acá hay uno solo.)

## 7. Qué suele evaluar el entrevistador

Plantilla de la ronda: mapa de complementos y bordes (dos iguales).

## 8. Giros y repreguntas

Si terminás antes, agregá un caso borde o un follow-up chico. No hace falta un giro de entrevista real.

## 9. Tiempo

15–25 min.

<details>
<summary>Pistas (no es la solución)</summary>

- Mientras recorres, buscá `target - nums[i]` en el mapa de ya vistos.
- No pises el índice actual.

</details>

<details>
<summary>Esquema de respuesta posible (solo outline)</summary>

1. Ejemplo a mano. 2. Fuerza bruta. 3. Hash map. 4. Complejidad.

</details>

---

[← Anterior: Elementos duplicados](11-elementos-duplicados.md) · [Siguiente → Paréntesis válidos](13-parentesis-validos.md)
