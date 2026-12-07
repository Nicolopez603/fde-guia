[fde](../../../README.md) › [Práctica](../../README.md) › [Debugging](../README.md) › [Ejemplos](README.md) › **Test rojo, en voz alta**

# Ejemplo resuelto: un test rojo, pensado en voz alta

Calentamiento de 15–20 min, el de la [consigna](../ejercicios/nivel-1/09-test-rojo-minimo.md): una función `slice_first(n, items)` que debería devolver los primeros `n` elementos, y un test que falla por un off-by-one. Sin IA primero. Fix mínimo, no un refactor.

## En esta página

- [1. El código de partida (inventado)](#1-el-código-de-partida-inventado)
- [2. Narración en voz alta](#2-narración-en-voz-alta)
- [3. El fix mínimo y la causa raíz](#3-el-fix-mínimo-y-la-causa-raíz)
- [4. Qué no hacer](#4-qué-no-hacer)

> [!NOTE]
> **Calentamiento inventado.** El snippet de abajo no viene de un repo de empresa; está armado para que el walkthrough se pueda seguir. La consigna no fijaba el código, solo el síntoma (off-by-one).

> [!WARNING]
> **Spoiler.** Corré el ejercicio antes de leer el fix.

## 1. El código de partida (inventado)

```python
def slice_first(n, items):
    """Devuelve los primeros n elementos de items."""
    return items[: n + 1]

def test_slice_first_three():
    assert slice_first(3, [10, 20, 30, 40]) == [10, 20, 30]
```

El test está rojo: el slice devuelve `[10, 20, 30, 40]`.

## 2. Narración en voz alta

Así se oye, más o menos, una pasada de 10–15 min (no un monólogo memorizado):

1. **Repro, antes de tocar nada.** «Voy a correr el test tal como está. Rojo: esperaba `[10, 20, 30]` y obtuve `[10, 20, 30, 40]`. El test expresa la regla que me pidieron —los primeros `n`—, así que no lo voy a «arreglar» cambiando el assert.»
2. **Hipótesis.** «Es un off-by-one típico. En Python `items[:n]` son los primeros `n` (el fin es exclusivo). Acá está `items[:n+1]`, que pide uno de más. También voy a mirar los bordes: `n=0`, `n=len(items)`, una lista vacía, un `n` mayor que la lista, un `n` negativo —si no está definido, lo pregunto.»
3. **Chequeo.** «Si `n=3` y hay 4 elementos, `[:3]` es lo que el test quiere. `[:n+1]` explica el rojo exactamente. No veo otro caller en este archivo.»
4. **Fix mínimo.** «Cambio a `return items[:n]`. Corro el test: verde. No refactorizo el nombre, no paso a un `for`, no agrego typing en este paso.»
5. **Bordes.** «Si llego, sumo un test de `n=0` (lista vacía) y de `n=len(items)` (la lista entera). Si `n` negativo no está en el contrato, lo dejo preguntado, no lo adivino.»
6. **Causa raíz, en una frase.** La digo al final, no la escondo en el diff.

## 3. El fix mínimo y la causa raíz

```python
def slice_first(n, items):
    """Devuelve los primeros n elementos de items."""
    return items[:n]
```

**Causa raíz, en una frase:** el slice usaba un fin inclusivo de más (`[:n+1]`), y en Python el fin de un slice ya es exclusivo, así que devolvía un elemento extra.

Un segundo test, si hay tiempo:

```python
def test_slice_first_edges():
    assert slice_first(0, [1, 2]) == []
    assert slice_first(2, [1, 2]) == [1, 2]
```

## 4. Qué no hacer

- Reescribir la función con un `for` y un `append` «para que se vea».
- Cambiar el test para que acepte `[10, 20, 30, 40]`.
- Arrancar pidiendo a una IA el fix, si la consigna dice sin IA primero.
- No verbalizar el repro: el entrevistador quiere oír el orden, no solo el diff verde.

---

[← Anterior: Índice de ejemplos](README.md) · [Siguiente → Debugging](../README.md)

