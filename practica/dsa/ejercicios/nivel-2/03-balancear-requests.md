[fde](../../../../README.md) › [Práctica](../../../README.md) › [DSA / live coding](../../README.md) › [Nivel 2 — Intermedio](../../README.md#nivel-2) › **03. Balancear requests**

# Distribuir requests entre servidores según IDs, cantidad balanceada

Práctica a partir de un relato de Palantir FDE Londres, Glassdoor, 08/2026. El enunciado de abajo es reconstruido.

**Nivel 2 — Intermedio** · [Ruta de la ronda](../../README.md#nivel-2)

> [!NOTE]
> **Nivel 2 — Intermedio.** Lo que entrena este nivel y el criterio para subir están en el [README de la ronda](../../README.md#niveles).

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

**Fuente:** Palantir FDE Londres, Glassdoor, 08/2026, banco: «Distribuir requests entre servidores según sus IDs, para que cada servidor tenga una cantidad balanceada.» Loop: [Glassdoor Londres](https://www.glassdoor.es/Entrevista/Palantir-Technologies-Forward-Deployed-Engineer-Preguntas-de-entrevista-EI_IE236375.0,21_KO22,47.htm) (relatos 23/08, 30/10 y 19/11/2026).

**Lo que reporta la fuente:** Distribuir requests entre servidores según IDs, cantidad balanceada. No hay firma, ni si el mismo ID tiene que ser sticky.

> [!IMPORTANT]
> El [banco de preguntas](../../../../entrevistas/preguntas-reales.md) aclara que las fuentes reportan **el tema o un resumen**, no el texto oficial de la entrevista, salvo cuando abajo se cita entre comillas lo que sí aparece. **El resto de esta página es una consigna reconstruida / un ejemplo parecido inventado** para practicar. No afirmamos que la empresa haya pedido estos detalles.

> [!NOTE]
> El enunciado, los ejemplos y los constraints de esta página son **inventados para practicar**. No son el texto de Palantir, Karat, Google ni de ninguna plataforma oficial.

## 2. Contexto del cliente

Live coding o HackerRank, ~25–30 min. Aclará con preguntas si el ID se pega a un servidor.

## Para entender la consigna

> [!NOTE]
> Los videos son de un **problema parecido**, no el enunciado oficial de una empresa ni de este loop. Si hay diagrama, muestra el escenario como lo ve el cliente (o un ejemplo de entrada/salida), **no la solución**.

### Ejemplo de entrada y salida (no es la solución)

```mermaid
flowchart TB
  I["ids = [10, 20, 10, 30, 40], k = 2"] --> R["El 10 aparece dos veces:\nsi es sticky, va al mismo servidor"]
  R --> O["Un assign válido: [0, 1, 0, 0, 1]\ncargas 3 y 2"]

```

### Videos

1. **[Two Sum - Leetcode 1 - HashMap - Python](https://www.youtube.com/watch?v=KLlXCFG5TnA&t=110s)** (EN, ~8 min). NeetCode. Empieza en 01:50 (`t=110s`), capítulo «One Pass (Conceptual)», verificado en los capítulos del video el 27/11/2026. Hashing y conteos, un ingrediente típico de un balanceo por IDs. No es este enunciado.
2. **[System Design Interview: A Step-By-Step Guide](https://www.youtube.com/watch?v=i7twT3x5yv8&t=166s)** (EN, ~10 min). ByteByteGo. Empieza en 02:46 (`t=166s`), capítulo «Step 2 Clarify», verificado en los capítulos del video el 27/11/2026. Cómo aclarar constraints antes de codear, útil cuando el «sticky» no está definido.

## 3. El pedido

**Enunciado reconstruido (inventado).**

Tenés `k` servidores numerados `0..k-1` y una lista `ids` de requests (enteros, puede haber repetidos). Asigná cada request a un servidor y devolvé un arreglo `assign` del mismo largo: `assign[i]` es el servidor del request `i`.

Reglas (inventadas, fijalas con el entrevistador):

1. Las cantidades de requests por servidor difieren en a lo sumo 1.
2. Si el mismo `id` aparece más de una vez, **todas** esas apariciones van al mismo servidor (sticky), salvo que no se pueda cumplir (1); en ese caso, decilo y proponé un criterio.

**Ejemplo (inventado):**

```
ids = [10, 20, 10, 30, 40], k = 2

Una asignación válida (sticky para 10):
  10 → servidor 0, 20 → 1, 30 → 0, 40 → 1
  assign = [0, 1, 0, 0, 1]
  cargas: servidor 0 tiene 3, servidor 1 tiene 2 (difieren en 1).
```

## 4. Requisitos

Cumplir el balance; definir sticky; tests mentales de k=1, k > n, todos los ids iguales.

## 5. Restricciones

**Constraints inventados:**

- `1 <= k <= 10^4`
- `1 <= len(ids) <= 10^5`
- ids en un rango de 32-bit.

Timer: 25–35 min.

## 6. Preguntas que deberías hacer

- ¿El mismo ID tiene que ir siempre al mismo servidor?
- ¿El orden de `assign` tiene que seguir el de `ids`?
- ¿Hay capacidad máxima por servidor?

## 7. Qué suele evaluar el entrevistador

El relato solo nombra el tema. Pesan aclarar el sticky, un criterio correcto y los bordes. [Plantilla](../../README.md).

## 8. Giros y repreguntas

- *Inventado:* llega un stream (no una lista) y tenés que ir asignando online.
- «¿Cómo lo harías con consistent hashing?» (solo diseño, si hay tiempo).

## 9. Tiempo

25–35 min.

<details>
<summary>Pistas (no es la solución)</summary>

- Si no hay sticky, alcanza un round-robin o un `i % k` y después ajustar.
- Con sticky, agrupá por id, ordená grupos por tamaño, y andá llenando el servidor más vacío (o un greedy).
- Todos los ids iguales y k>1: no podés sticky + balance; aclaralo.

</details>

<details>
<summary>Esquema de respuesta posible (solo outline)</summary>

1. Aclarar sticky vs. no.
2. Caso sin sticky.
3. Caso con sticky (grupos).
4. Bordes.

</details>

---

[← Anterior: Cliente de API](06-cliente-api-paginacion.md) · [Siguiente → Canchas de tenis](../nivel-3/08-canchas-de-tenis.md)
