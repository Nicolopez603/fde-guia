[fde](../../../../README.md) › [Práctica](../../../README.md) › [DSA / live coding](../../README.md) › [Nivel 3 — Avanzado](../../README.md#nivel-3) › **05. Autocomplete con Trie**

# Autocomplete con Trie, orden lexicográfico, después escalabilidad

Práctica a partir de un relato de segunda mano de Google FDE (07/2026). El enunciado de abajo es reconstruido.

**Nivel 3 — Avanzado** · [Ruta de la ronda](../../README.md#nivel-3)

> [!NOTE]
> **Nivel 3 — Avanzado.** Lo que entrena este nivel y el criterio para subir están en el [README de la ronda](../../README.md#niveles).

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

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** Google, segunda mano, 07/2026, banco: «Autocomplete con Trie, ordenado lexicográficamente, y después escalabilidad.» Relato: [r/Karavine](https://www.reddit.com/r/Karavine/comments/1vznnrr/google_forward_deployed_engineer_fde_interview/), en el loop.

**Lo que reporta la fuente:** Autocomplete con Trie, orden lexicográfico, y después escalabilidad. No hay la API ni el corpus oficial.

> [!IMPORTANT]
> El [banco de preguntas](../../../../entrevistas/preguntas-reales.md) aclara que las fuentes reportan **el tema o un resumen**, no el texto oficial de la entrevista, salvo cuando abajo se cita entre comillas lo que sí aparece. **El resto de esta página es una consigna reconstruida / un ejemplo parecido inventado** para practicar. No afirmamos que la empresa haya pedido estos detalles.

> [!NOTE]
> El enunciado, los ejemplos y los constraints de esta página son **inventados para practicar**. No son el texto de Palantir, Karat, Google ni de ninguna plataforma oficial.

## 2. Contexto del cliente

Live coding + follow-up de escala. El relato es de segunda mano: no lo trates como un enunciado oficial de Google.

## Para entender la consigna

> [!NOTE]
> Los videos son de un **problema parecido**, no el enunciado oficial de una empresa ni de este loop. Si hay diagrama, muestra el escenario como lo ve el cliente (o un ejemplo de entrada/salida), **no la solución**.

### Ejemplo de entrada y salida (no es la solución)

```mermaid
flowchart TB
  W["insert app, apple, apply, apt, bat"] --> Q["complete ap, limit 3"]
  Q --> O["app, apple, apply\nen orden lexicográfico"]

```

### Videos

1. **[Implement Trie (Prefix Tree) - Leetcode 208](https://www.youtube.com/watch?v=oobqoCJlHA0&t=113s)** (EN, ~19 min). NeetCode. Empieza en 01:53 (`t=113s`), capítulo «Drawing Explanation», verificado en los capítulos del video el 27/11/2026. Implementar un Trie, base de un autocomplete. El follow-up de escala no está en este video.
2. **[Design Add and Search Words Data Structure - Leetcode 211 - Python](https://www.youtube.com/watch?v=BTf05gs_8iU&t=193s)** (EN, ~20 min). NeetCode. Empieza en 03:13 (`t=193s`), capítulo «Drawing Explanation», verificado en los capítulos del video el 27/11/2026. Otra estructura de Trie (agregar y buscar palabras), útil para ver variantes.

## 3. El pedido

**Enunciado reconstruido (inventado).**

Implementá un autocomplete:

- `insert(word: str) -> None`
- `complete(prefix: str, limit: int) -> list[str]`: hasta `limit` palabras que empiezan con `prefix`, en orden lexicográfico ascendente. Si hay empate de orden, ese es el orden (no hay ranking de popularidad en esta versión).

**Ejemplos (inventados):**

```
insert("app"), insert("apple"), insert("apply"), insert("apt"), insert("bat")
complete("ap", 3)  → ["app", "apple", "apply"]
complete("ap", 10) → ["app", "apple", "apply", "apt"]
complete("c", 5)   → []
complete("", 2)    → ["app", "apple"]
```

**Seguimiento (de la fuente, a nivel tema):** ¿cómo escala esto a millones de palabras y a muchas queries por segundo?

## 4. Requisitos

Trie (o una estructura que justifiques) + complete correcto. Follow-up de escala en voz alta: memoria, prefix comunes, shard, cache, un índice invertido, trade-offs.

## 5. Restricciones

**Constraints inventados:**

- Palabras `[a-z]+`, `1 <= len(word) <= 40`
- Hasta `10^5` inserts en el live; el follow-up habla de millones.
- `1 <= limit <= 20` en el live.

Timer: 30 min de código + 10–15 min de escala.

## 6. Preguntas que deberías hacer

- ¿Hay que devolver la palabra exacta si el prefix es una palabra?
- ¿Case-sensitive?
- ¿Hay pesos / popularidad, o solo lex?

## 7. Qué suele evaluar el entrevistador

El relato: Trie + lex + escalabilidad. Pesan la estructura, el orden, y si el follow-up no se queda en «le pongo un cache». [Plantilla](../../README.md).

## 8. Giros y repreguntas

- *Inventado:* devolver por popularidad y, a empate, lex.
- «¿Qué pasa con un typo?» (solo diseño).

## 9. Tiempo

40–45 min.

<details>
<summary>Pistas (no es la solución)</summary>

- En cada nodo, o bien un flag de fin de palabra, o bien guardás las palabras (caro en memoria).
- El complete: bajar al nodo del prefix y DFS/BFS en orden de caracteres.
- Escala: compactar nodos, shard por primer carácter, cache de prefixes calientes, no copiar todas las palabras en cada nodo si hay millones.

</details>

<details>
<summary>Esquema de respuesta posible (solo outline)</summary>

1. API + ejemplo.
2. Trie + complete lex.
3. Complejidad.
4. Escalabilidad (memoria, QPS, cache, shard).

</details>

---

[← Anterior: Convertir identificadores](04-convertir-identificadores.md) · [Siguiente → Camino más corto en grilla](02-camino-mas-corto-grilla.md)
