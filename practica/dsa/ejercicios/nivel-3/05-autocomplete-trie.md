[fde](../../../../README.md) › [Práctica](../../../README.md) › [DSA / live coding](../../README.md) › [Nivel 3 — Avanzado](../../README.md#nivel-3) › **05. Autocomplete con Trie**

# Autocomplete con Trie, orden lexicográfico, después escalabilidad

Práctica basada en un relato de segunda mano (contado por alguien que no hizo la entrevista) sobre una entrevista de FDE en Google, de julio de 2026. El enunciado de abajo es una reconstrucción.

## La situación

Es una entrevista de programación en vivo, seguida de una pregunta sobre cómo escalarlo. Como el relato es de segunda mano, no lo tomes como una consigna oficial de Google.

## Qué tenés que hacer

**Enunciado reconstruido (inventado).**

Programá un autocompletado con dos operaciones:

- `insert(word: str) -> None`: agrega una palabra.
- `complete(prefix: str, limit: int) -> list[str]`: devuelve hasta `limit` palabras que empiezan con `prefix`, en orden alfabético. En esta versión no hay un orden por popularidad.

**Ejemplos (inventados):**

```
insert("app"), insert("apple"), insert("apply"), insert("apt"), insert("bat")
complete("ap", 3)  → ["app", "apple", "apply"]
complete("ap", 10) → ["app", "apple", "apply", "apt"]
complete("c", 5)   → []
complete("", 2)    → ["app", "apple"]
```

**Pregunta de seguimiento (el tema sale del relato):** ¿cómo escala esto a millones de palabras y a muchas consultas por segundo?

### Un ejemplo (no es la solución)

```mermaid
flowchart TB
  W["insert app, apple, apply, apt, bat"] --> Q["complete ap, limit 3"]
  Q --> O["app, apple, apply\nen orden lexicográfico"]

```

**Tiempo:** 40 a 45 minutos.

## Qué tiene que incluir

- Un árbol de prefijos (*trie*: un árbol donde cada nivel es una letra y las palabras que empiezan igual comparten el mismo camino), u otra estructura que puedas justificar.
- Un `complete` que funcione bien.
- En la pregunta de escala, hablar en voz alta de memoria, prefijos muy consultados, repartir los datos entre varias máquinas, guardar en caché, un índice invertido, y las ventajas y desventajas de cada opción.

**Límites:**

**Restricciones inventadas:**

- Palabras solo con letras minúsculas sin acentos (`[a-z]+`), de 1 a 40 letras.
- Hasta 100.000 palabras en la parte en vivo; la pregunta de escala habla de millones.
- `limit` entre 1 y 20 en la parte en vivo.

Tomate 30 minutos para el código y 10 a 15 para la escala.

## Qué suelen evaluar

El relato menciona tres cosas: el árbol de prefijos, el orden alfabético y la escala. Pesan la estructura, el orden y que en la escala digas algo más que «le pongo una caché». Mirá la [plantilla](../../README.md).

## Para practicar más

### Preguntas que conviene hacer

- **Si el prefijo ya es una palabra completa, ¿la incluyo en el resultado?** En el ejemplo, `complete("ap", 3)` incluye `"app"`, pero conviene confirmarlo.
- **¿Distingue mayúsculas de minúsculas?** Si no, tenés que pasar todo a minúsculas al guardar y al buscar.
- **¿Hay palabras más populares que otras, o solo importa el orden alfabético?** La popularidad cambia la estructura: tenés que guardar un peso por palabra.

### Qué te pueden cambiar o repreguntar

- *Inventado:* ordenar por popularidad y, si dos palabras empatan, por orden alfabético.
- «¿Qué pasa si el usuario escribe con un error de tipeo?» (solo a nivel de diseño).

## Para profundizar

Videos que ayudan con esta consigna:

1. **[Implement Trie (Prefix Tree) - Leetcode 208](https://www.youtube.com/watch?v=oobqoCJlHA0&t=113s)** (EN, ~19 min). NeetCode. Empieza en 01:53 (`t=113s`), capítulo «Drawing Explanation». Implementar un Trie, base de un autocomplete. El follow-up de escala no está en este video.
2. **[Design Add and Search Words Data Structure - Leetcode 211 - Python](https://www.youtube.com/watch?v=BTf05gs_8iU&t=193s)** (EN, ~20 min). NeetCode. Empieza en 03:13 (`t=193s`), capítulo «Drawing Explanation». Otra estructura de Trie (agregar y buscar palabras), útil para ver variantes.

<details>
<summary>Pistas (no es la solución)</summary>

- En cada nodo, o guardás una marca de «acá termina una palabra», o guardás las palabras completas (que ocupa mucha más memoria).
- Para `complete`: bajás por el árbol hasta el nodo del prefijo y desde ahí recorrés las ramas en orden alfabético.
- Escala: comprimir nodos que tienen un solo hijo, repartir el árbol entre máquinas según la primera letra, guardar en caché los prefijos más buscados, y no copiar todas las palabras en cada nodo si hay millones.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Las dos operaciones y un ejemplo.
2. Árbol de prefijos y `complete` en orden alfabético.
3. Complejidad.
4. Escala: memoria, consultas por segundo, caché y reparto entre máquinas.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** Google, segunda mano, 07/2026, banco: «Autocomplete con Trie, ordenado lexicográficamente, y después escalabilidad.» Relato: [r/Karavine](https://www.reddit.com/r/Karavine/comments/1vznnrr/google_forward_deployed_engineer_fde_interview/), en el loop.

**Lo que reporta la fuente:** Autocomplete con Trie, orden lexicográfico, y después escalabilidad. No hay la API ni el corpus oficial.

> [!NOTE]
> El enunciado, los ejemplos y los constraints de esta página son **inventados para practicar**. No son el texto de Palantir, Karat, Google ni de ninguna plataforma oficial.

</details>

---

[← Anterior: Convertir identificadores](04-convertir-identificadores.md) · [Siguiente → Camino más corto en grilla](02-camino-mas-corto-grilla.md)
