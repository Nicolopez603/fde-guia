[fde](../../../README.md) › [Práctica](../../README.md) › [DSA / live coding](../README.md) › [Ejemplos](README.md) › **Elementos duplicados**

# Ejemplo resuelto: ¿hay elementos duplicados?

Calentamiento de la [consigna de nivel 1](../ejercicios/nivel-1/11-elementos-duplicados.md). Enunciado inventado: dado un arreglo `nums` de enteros, devolver `True` si algún valor aparece al menos dos veces, si no `False`. Se parece a «Contains Duplicate»; no lo presentes como pregunta oficial de una empresa.

## En esta página

- [1. Ejemplos](#1-ejemplos)
- [2. Cómo hablarlo en la ronda](#2-cómo-hablarlo-en-la-ronda)
- [3. Fuerza bruta](#3-fuerza-bruta)
- [4. Enfoque con un set](#4-enfoque-con-un-set)
- [5. Complejidad y bordes](#5-complejidad-y-bordes)

> [!NOTE]
> **Calentamiento inventado.** Sirve para el formato (ejemplo, fuerza bruta, enfoque, bordes, complejidad), no para afirmar que un loop FDE lo pregunta así.

> [!WARNING]
> **Spoiler.** Intentá el problema en 15–20 min, en un editor simple o un doc, antes de mirar el set.

## 1. Ejemplos

Los de la consigna (inventados):

```
nums = [1, 2, 3, 1]  → True
nums = [1, 2, 3, 4]  → False
nums = []            → False
nums = [7]           → False
```

## 2. Cómo hablarlo en la ronda

Antes de codear, en voz alta: repetí el pedido, caminá el primer ejemplo, preguntá si el arreglo puede estar vacío y si hay un límite de memoria para un set. Después: fuerza bruta, el enfoque mejor, bordes, complejidad. Recién ahí, el código.

## 3. Fuerza bruta

Para cada índice `i`, recorrer `j > i` y ver si `nums[i] == nums[j]`. En `[1, 2, 3, 1]` encontrás la pareja `(0, 3)` y devolvés `True`. Si terminás, `False`.

```python
def has_duplicate(nums):
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            if nums[i] == nums[j]:
                return True
    return False
```

Tiempo **O(n²)**, espacio **O(1)**. Está bien decirla; no te quedes acá si `n` puede ser 10^5 (el constraint inventado de la consigna).

## 4. Enfoque con un set

Recorrés una vez. Para cada valor, si ya está en el set, hay duplicado (`True`). Si no, lo agregás. Si terminás, `False`.

En `[1, 2, 3, 1]`: el set va `{1}`, `{1,2}`, `{1,2,3}`; al ver el segundo `1`, ya está, devolvés `True`. En `[1, 2, 3, 4]` el set crece hasta el final y devolvés `False`.

```python
def has_duplicate(nums):
    seen = set()
    for x in nums:
        if x in seen:
            return True
        seen.add(x)
    return False
```

Una variante equivalente: `return len(set(nums)) != len(nums)`. Es más corta; la del loop te deja explicar el early return. Cualquiera de las dos está bien si decís la complejidad.

## 5. Complejidad y bordes

| Enfoque | Tiempo | Espacio extra |
| --- | --- | --- |
| Dos loops | O(n²) | O(1) |
| Set (o comparar largos) | O(n) promedio | O(n) |

Bordes: `[]` y un solo elemento → `False`. Todos iguales → `True` en el segundo elemento. Un `n` grande: el set usa memoria; si el entrevistador limita memoria, lo nombrás y volvés a la fuerza bruta o a un sort + pasada (O(n log n) tiempo, O(1) extra si se permite mutar; si no, decí el costo de la copia).

No hace falta un diagrama de la solución acá: el de la consigna ya muestra entrada y salida, no el algoritmo.

---

[← Anterior: Índice de ejemplos](README.md) · [Siguiente → DSA / live coding](../README.md)

