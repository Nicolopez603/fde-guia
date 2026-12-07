[fde](../../../../README.md) › [Práctica](../../../README.md) › [DSA / live coding](../../README.md) › [Nivel 2 — Intermedio](../../README.md#nivel-2) › **03. Balancear requests**

# Distribuir requests entre servidores según IDs, cantidad balanceada

Práctica basada en un relato de una entrevista de FDE en Palantir Londres, publicado en Glassdoor en agosto de 2026. El enunciado de abajo es una reconstrucción.

## La situación

Es una entrevista de programación en vivo o en HackerRank (una plataforma de pruebas de programación), de unos 25 a 30 minutos. Antes de programar, preguntá si los pedidos con el mismo número de identificación tienen que ir siempre al mismo servidor.

## Qué tenés que hacer

**Enunciado reconstruido (inventado).**

Tenés `k` servidores, numerados del `0` al `k-1`, y una lista `ids` de pedidos (*requests*), cada uno identificado con un número entero; puede haber números repetidos. Asigná cada pedido a un servidor y devolvé una lista `assign` del mismo largo, donde `assign[i]` es el servidor del pedido `i`.

Reglas (inventadas; acordalas con el entrevistador):

1. La cantidad de pedidos de cada servidor puede diferir, como mucho, en 1.
2. Si el mismo `id` aparece más de una vez, **todas** sus apariciones van al mismo servidor (a esto se le dice asignación *sticky*, «pegajosa»), salvo que eso haga imposible cumplir la regla 1. En ese caso, decilo y proponé un criterio.

**Ejemplo (inventado):**

```
ids = [10, 20, 10, 30, 40], k = 2

Una asignación válida (sticky para 10):
  10 → servidor 0, 20 → 1, 30 → 0, 40 → 1
  assign = [0, 1, 0, 0, 1]
  cargas: servidor 0 tiene 3, servidor 1 tiene 2 (difieren en 1).
```

### Un ejemplo (no es la solución)

```mermaid
flowchart TB
  I["ids = [10, 20, 10, 30, 40], k = 2"] --> R["El 10 aparece dos veces:\nsi es sticky, va al mismo servidor"]
  R --> O["Un assign válido: [0, 1, 0, 0, 1]\ncargas 3 y 2"]

```

**Tiempo:** 25 a 35 minutos.

## Qué tiene que incluir

- Que cumpla el equilibrio entre servidores.
- Que dejes clara la regla de qué pasa con los ids repetidos.
- Que pruebes mentalmente los casos límite: un solo servidor (`k=1`), más servidores que pedidos, y todos los ids iguales.

**Límites:**

**Restricciones inventadas:**

- Entre 1 y 10.000 servidores (`1 <= k <= 10^4`).
- Entre 1 y 100.000 pedidos (`1 <= len(ids) <= 10^5`).
- Los ids son enteros de 32 bits.

Tomate 25 a 35 minutos con reloj.

## Qué suelen evaluar

El relato solo nombra el tema. Pesan que aclares la regla de los ids repetidos, que elijas un criterio correcto y que cubras los casos límite. Mirá la [plantilla](../../README.md).

## Para practicar más

### Preguntas que conviene hacer

- **¿El mismo id tiene que ir siempre al mismo servidor?** Es la pregunta que define el problema: sin esa regla alcanza con repartir en ronda; con ella, tenés que agrupar.
- **¿La lista que devuelvo tiene que respetar el orden de los pedidos?** Normalmente sí, y te obliga a guardar la posición de cada pedido.
- **¿Cada servidor tiene una capacidad máxima?** Si la tiene, aparece otra restricción que puede chocar con las demás.

### Qué te pueden cambiar o repreguntar

- *Inventado:* los pedidos ya no llegan en una lista completa sino de a uno, como un flujo continuo (*stream*), y tenés que ir asignando a medida que llegan.
- «¿Cómo lo harías con *consistent hashing*?» Es una técnica para repartir datos entre servidores de forma que, si se agrega o se saca un servidor, se muevan pocos datos. Solo a nivel de diseño, si sobra tiempo.

## Para profundizar

Videos que ayudan con esta consigna:

1. **[Two Sum - Leetcode 1 - HashMap - Python](https://www.youtube.com/watch?v=KLlXCFG5TnA&t=110s)** (EN, ~8 min). NeetCode. Empieza en 01:50 (`t=110s`), capítulo «One Pass (Conceptual)». Hashing y conteos, un ingrediente típico de un balanceo por IDs. No es este enunciado.
2. **[System Design Interview: A Step-By-Step Guide](https://www.youtube.com/watch?v=i7twT3x5yv8&t=166s)** (EN, ~10 min). ByteByteGo. Empieza en 02:46 (`t=166s`), capítulo «Step 2 Clarify». Cómo aclarar constraints antes de codear, útil cuando el «sticky» no está definido.

<details>
<summary>Pistas (no es la solución)</summary>

- Sin la regla de ids repetidos, alcanza con repartir en ronda (el pedido `i` va al servidor `i % k`).
- Con la regla, agrupá los pedidos por id, ordená los grupos de mayor a menor y andá poniendo cada grupo en el servidor más vacío (una estrategia *greedy*, que toma la mejor decisión en cada paso).
- Si todos los ids son iguales y hay más de un servidor, no se pueden cumplir las dos reglas a la vez: decilo.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Aclarar si los ids repetidos van juntos o no.
2. Resolver el caso sin esa regla.
3. Resolver el caso con esa regla (por grupos).
4. Casos límite.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** Palantir FDE Londres, Glassdoor, 08/2026, banco: «Distribuir requests entre servidores según sus IDs, para que cada servidor tenga una cantidad balanceada.» Loop: [Glassdoor Londres](https://www.glassdoor.es/Entrevista/Palantir-Technologies-Forward-Deployed-Engineer-Preguntas-de-entrevista-EI_IE236375.0,21_KO22,47.htm) (relatos 23/08, 30/10 y 19/11/2026).

**Lo que reporta la fuente:** Distribuir requests entre servidores según IDs, cantidad balanceada. No hay firma, ni si el mismo ID tiene que ser sticky.

> [!NOTE]
> El enunciado, los ejemplos y los constraints de esta página son **inventados para practicar**. No son el texto de Palantir, Karat, Google ni de ninguna plataforma oficial.

</details>

---

[← Anterior: Cliente de API](06-cliente-api-paginacion.md) · [Siguiente → Canchas de tenis](../nivel-3/08-canchas-de-tenis.md)
