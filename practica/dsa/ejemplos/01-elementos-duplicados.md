[fde](../../../README.md) › [Práctica](../../README.md) › [DSA / live coding](../README.md) › [Ejemplos](README.md) › **Elementos duplicados**

# Ejemplo resuelto: ¿hay elementos duplicados?

Es el calentamiento de la [consigna de nivel 1](../ejercicios/nivel-1/11-elementos-duplicados.md). El enunciado es inventado: te dan una lista `nums` de números enteros y tenés que devolver `True` si algún valor aparece dos veces o más, y `False` si no. Se parece a un problema muy conocido de LeetCode, «Contains Duplicate», pero no lo presentes como una pregunta que hace alguna empresa.

> [!NOTE]
> **El problema es inventado.** Sirve para practicar el formato de la ronda (ejemplos, solución lenta, solución mejor, casos raros y costo), no para decir que una entrevista real de FDE lo pregunta así.

> [!WARNING]
> **La solución está abajo.** Intentá resolverlo vos primero, en 15 a 20 minutos, en un editor simple o en un documento, antes de seguir leyendo.

## Ejemplos

Estos son los de la consigna (inventados):

```
nums = [1, 2, 3, 1]  → True
nums = [1, 2, 3, 4]  → False
nums = []            → False
nums = [7]           → False
```

## Cómo contarlo en la entrevista

Antes de escribir código, en voz alta: repetí el pedido con tus palabras, resolvé a mano el primer ejemplo y preguntá dos cosas: si la lista puede venir vacía y si hay un límite de memoria (porque la solución buena guarda valores aparte). Después contá, en este orden, la solución lenta, la solución mejor, los casos raros y cuánto cuesta cada una. Recién ahí escribí el código.

## La solución lenta: comparar todos contra todos

Para cada posición `i`, recorrés todas las posiciones que vienen después (`j > i`) y te fijás si `nums[i] == nums[j]`. En `[1, 2, 3, 1]` encontrás que la posición 0 y la 3 tienen el mismo valor, así que devolvés `True`. Si llegás al final sin encontrar nada, devolvés `False`.

```python
def has_duplicate(nums):
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            if nums[i] == nums[j]:
                return True
    return False
```

**Cuánto cuesta.** En tiempo es O(n²): si la lista tiene `n` elementos, hacés del orden de `n × n` comparaciones. En memoria es O(1): no guardás nada aparte, sin importar el tamaño de la lista. Está bien mencionarla, pero no te quedes acá: la consigna (inventada) dice que la lista puede tener hasta 100.000 elementos, y eso daría unas 5.000 millones de comparaciones.

## La solución mejor: anotar lo que ya viste

Usás un `set` de Python, que es una colección sin repetidos donde preguntar «¿está este valor?» es casi instantáneo. Recorrés la lista una sola vez. Para cada valor, si ya está en el `set`, encontraste un duplicado y devolvés `True`. Si no está, lo agregás y seguís. Si terminás la lista, devolvés `False`.

Con `[1, 2, 3, 1]`, el `set` va creciendo así: `{1}`, `{1, 2}`, `{1, 2, 3}`. Cuando llega el segundo `1`, ya está anotado, y devolvés `True`. Con `[1, 2, 3, 4]` el `set` crece hasta el final sin coincidencias, y devolvés `False`.

```python
def has_duplicate(nums):
    seen = set()
    for x in nums:
        if x in seen:
            return True
        seen.add(x)
    return False
```

Hay una versión de una sola línea que hace lo mismo: `return len(set(nums)) != len(nums)`. Si al sacar los repetidos la lista se achica, es que había repetidos. Es más corta, pero la del bucle te deja explicar una ventaja: corta apenas encuentra el primer duplicado, sin recorrer el resto. Cualquiera de las dos está bien si explicás cuánto cuesta.

## Cuánto cuesta cada una y qué casos raros cuidar

| Solución | Tiempo | Memoria extra |
| --- | --- | --- |
| Comparar todos contra todos | O(n²) | O(1) |
| Anotar en un `set` (o comparar largos) | O(n) en promedio | O(n) |

O(n) quiere decir que el tiempo crece en proporción al tamaño de la lista: el doble de elementos, el doble de tiempo. La memoria extra también es O(n) porque, en el peor caso, el `set` termina guardando todos los valores.

**Casos raros que conviene nombrar:**

- Una lista vacía o con un solo elemento devuelve `False`: no hay con qué comparar.
- Si todos los valores son iguales, la versión con bucle devuelve `True` al mirar el segundo elemento.
- Si la lista es enorme y el entrevistador te limita la memoria, el `set` deja de servir. Decilo y proponé otra opción: ordenar la lista y después mirar si dos vecinos son iguales. Eso cuesta O(n log n) en tiempo, un poco más que el `set`, y casi nada de memoria extra si te dejan modificar la lista original. Si no te dejan, aclarás que hacer una copia cuesta O(n) de memoria.

Acá no hace falta un diagrama de la solución: el de la consigna ya muestra qué entra y qué sale, y el algoritmo se entiende con los dos ejemplos.

---

[← Anterior: Índice de ejemplos](README.md) · [Siguiente → DSA / live coding](../README.md)

