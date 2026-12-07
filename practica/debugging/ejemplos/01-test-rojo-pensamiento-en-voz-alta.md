[fde](../../../README.md) › [Práctica](../../README.md) › [Debugging](../README.md) › [Ejemplos](README.md) › **Test rojo, en voz alta**

# Ejemplo resuelto: una prueba que falla, pensada en voz alta

Es el calentamiento de 15 a 20 minutos de la [consigna](../ejercicios/nivel-1/09-test-rojo-minimo.md). Hay una función, `slice_first(n, items)`, que debería devolver los primeros `n` elementos de una lista, y una prueba automática (un *test*) que falla. El error es de los que en inglés se llaman *off-by-one*: el código se pasa o se queda corto por exactamente uno. La consigna pide resolverlo primero sin ayuda de IA y con el arreglo más chico posible, sin reescribir la función.

> [!NOTE]
> **El código es inventado.** No viene del repositorio de ninguna empresa; lo armamos para que el ejemplo se pueda seguir. La consigna solo describía el síntoma (el error por uno), no el código.

> [!WARNING]
> **La solución está abajo.** Hacé el ejercicio antes de leer el arreglo.

## El código de partida (inventado)

```python
def slice_first(n, items):
    """Devuelve los primeros n elementos de items."""
    return items[: n + 1]

def test_slice_first_three():
    assert slice_first(3, [10, 20, 30, 40]) == [10, 20, 30]
```

La prueba falla (en la jerga, «está en rojo»): esperaba `[10, 20, 30]` y la función devuelve `[10, 20, 30, 40]`.

## Cómo se escucha en voz alta

Así suena, más o menos, una resolución de 10 a 15 minutos. No es un texto para memorizar: lo que importa es el orden de los pasos.

1. **Reproducir el error antes de tocar nada.** «Voy a correr la prueba tal como está. Falla: esperaba `[10, 20, 30]` y obtuve `[10, 20, 30, 40]`. La prueba describe lo que me pidieron, los primeros `n` elementos, así que el problema no es la prueba y no la voy a cambiar.»
2. **Decir qué sospechás.** «Parece un error por uno. En Python, `items[:n]` ya devuelve los primeros `n` elementos, porque el número de la derecha no se incluye. Acá dice `items[:n+1]`, que pide uno de más. También quiero revisar los casos raros: `n` igual a 0, `n` igual al largo de la lista, una lista vacía, un `n` más grande que la lista y un `n` negativo. Si no está definido qué pasa con un `n` negativo, lo pregunto.»
3. **Confirmar la sospecha.** «Con `n=3` y cuatro elementos, `[:3]` da justo lo que la prueba espera, y `[:n+1]` explica exactamente el elemento de más. En este archivo nadie más llama a esta función, así que el cambio no rompe otra cosa.»
4. **Hacer el arreglo mínimo.** «Lo cambio por `return items[:n]` y vuelvo a correr la prueba: pasa. No le cambio el nombre a la función, no la reescribo con un bucle y no le agrego anotaciones de tipos en este paso.»
5. **Probar los casos raros.** «Si me queda tiempo, agrego una prueba con `n=0`, que debería devolver una lista vacía, y otra con `n` igual al largo, que debería devolver la lista entera. Lo del `n` negativo, si no está definido, lo dejo como pregunta en vez de adivinar.»
6. **Decir la causa en una frase.** Al final, en voz alta, para que no quede escondida en el cambio de código.

## El arreglo y la causa

```python
def slice_first(n, items):
    """Devuelve los primeros n elementos de items."""
    return items[:n]
```

**La causa, en una frase:** el código sumaba uno al final del recorte (`[:n+1]`), pero en Python ese final ya queda afuera, así que devolvía un elemento de más.

Una segunda prueba, si hay tiempo:

```python
def test_slice_first_edges():
    assert slice_first(0, [1, 2]) == []
    assert slice_first(2, [1, 2]) == [1, 2]
```

## Qué no hacer

- Reescribir toda la función con un bucle «para que se vea más trabajo».
- Cambiar la prueba para que acepte `[10, 20, 30, 40]`: eso esconde el error en vez de arreglarlo.
- Pedirle el arreglo a una IA de entrada, si la consigna dice que primero va sin IA.
- Arreglarlo en silencio. El entrevistador quiere escuchar el orden en que pensaste (reproducir, sospechar, confirmar, arreglar), no solo ver que la prueba pasa.

---

[← Anterior: Índice de ejemplos](README.md) · [Siguiente → Debugging](../README.md)

