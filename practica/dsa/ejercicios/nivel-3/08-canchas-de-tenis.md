[fde](../../../../README.md) › [Práctica](../../../README.md) › [DSA / live coding](../../README.md) › [Nivel 3 — Avanzado](../../README.md#nivel-3) › **08. Canchas de tenis**

# Asignar canchas de tenis a reservas superpuestas, mínima cantidad de canchas

Práctica de un problema de reservas con horarios superpuestos (*scheduling de intervalos*), reportado en una entrevista de FDE en Atlassian el 18 de noviembre de 2026. El enunciado de abajo es una reconstrucción: no es el texto de LeetCode ni el oficial de Atlassian.

## La situación

Es una entrevista de programación en vivo sobre intervalos de tiempo, de unos 30 a 40 minutos. Te pueden pedir solo la cantidad mínima de canchas, o también a qué cancha va cada reserva.

## Qué tenés que hacer

**Enunciado reconstruido (inventado).**

Recibís una lista de reservas `bookings`. Cada reserva es un par `[start, end)`: el minuto en que empieza y el minuto en que termina, contados desde las 00:00 (números enteros, con `start < end`). Devolvé la cantidad mínima de canchas necesarias para que ninguna cancha tenga dos reservas al mismo tiempo. Dos reservas se superponen si comparten algún rato; si una termina justo cuando empieza la otra, **no** se superponen y pueden usar la misma cancha.

Variante (preguntá si la quieren): además, devolvé a qué cancha (`court_id`) va cada reserva.

**Ejemplos (inventados):**

```
bookings = [[0, 60], [30, 90], [60, 120]]
Output: 2
(la primera y la tercera pueden compartir cancha; la del medio se solapa con ambas)

bookings = [[0, 30], [30, 60], [60, 90]]
Output: 1

bookings = []
Output: 0
```

### Un ejemplo (no es la solución)

```mermaid
flowchart TB
  B["Reservas: 0-60, 30-90, 60-120"] --> N["La del medio se solapa con ambas"]
  N --> O["Mínimo 2 canchas\n(0-60 y 60-120 pueden compartir)"]

```

**Tiempo:** 30 a 40 minutos.

## Qué tiene que incluir

- La cantidad mínima correcta en los ejemplos y en un caso donde todas las reservas se superponen.
- Si te piden la variante, que la asignación de canchas sea coherente con esa cantidad.

**Límites:**

**Restricciones inventadas:**

- Entre 0 y 100.000 reservas.
- Los horarios van de 0 a 1.440 minutos (un día), o un rango mayor: preguntalo.
- Tomate 30 a 40 minutos con reloj.

Si hay muchas reservas, el objetivo es O(n log n): ordenar y recorrer una vez.

## Qué suelen evaluar

Según el relato, el tema son los intervalos. Pesan cómo lo modelás (recorrer la línea de tiempo marcando inicios y finales, o ordenar y usar una cola de prioridad) y que resuelvas bien el caso «una termina justo cuando empieza la otra». Mirá la [plantilla](../../README.md).

## Para practicar más

### Preguntas que conviene hacer

- **Si una reserva termina a las 10:00 y otra empieza a las 10:00, ¿se superponen?** Es el caso límite que más errores produce, y la respuesta cambia el resultado.
- **¿Querés solo la cantidad de canchas, o también qué reserva va a qué cancha?** La segunda pide guardar más información mientras recorrés.
- **¿Las reservas vienen ordenadas por horario?** Si ya vienen ordenadas, te ahorrás ordenar y la solución es más rápida.

### Qué te pueden cambiar o repreguntar

- Asignar también el número de cancha a cada reserva.
- «¿Y si algunas canchas solo están disponibles a la mañana?»

## Para profundizar

Videos que ayudan con esta consigna:

1. **[Meeting Rooms II - Leetcode 253 - Python](https://www.youtube.com/watch?v=FdzJmTCVyJU&t=125s)** (EN, ~12 min). NeetCode. Empieza en 02:05 (`t=125s`), capítulo «Drawing Explanation». Meeting Rooms II: mínima cantidad de salas para intervalos que se solapan. Es el mismo tipo; el enunciado de LeetCode no es el de Atlassian.

<details>
<summary>Pistas (no es la solución)</summary>

- La cantidad mínima de canchas es la mayor cantidad de reservas que coinciden en un mismo momento. Se calcula recorriendo la línea de tiempo y sumando uno en cada inicio y restando uno en cada final.
- Para asignar canchas: una cola de prioridad (*heap*) con las canchas ordenadas por el horario en que se liberan.
- Ordená por horario de inicio, y reusá una cancha solo si se liberó antes o justo cuando empieza la reserva nueva.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Un ejemplo a mano, dibujando la línea de tiempo.
2. Recorrido de la línea de tiempo o cola de prioridad.
3. Complejidad: O(n log n).
4. La variante con asignación de canchas.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** Atlassian, relato propio, 18/11/2026, LeetCode Discuss: [leetcode.com/discuss/post/8617166/…](https://leetcode.com/discuss/post/8617166/atlassian-fde-forward-deployed-engineer-a5xa6/). Banco: «Asignar canchas de tenis a reservas superpuestas usando la menor cantidad de canchas.» El loop: DSA, scheduling de intervalos. Se *parece* a «Minimum Number of Meeting Rooms»; **no uses el enunciado de LeetCode como si fuera el de Atlassian**.

**Lo que reporta la fuente:** Asignar canchas a reservas superpuestas, mínima cantidad de canchas. No hay la firma ni los ejemplos oficiales.

> [!NOTE]
> El enunciado, los ejemplos y los constraints de esta página son **inventados para practicar**. No son el texto de Palantir, Karat, Google ni de ninguna plataforma oficial.

</details>

---

[← Anterior: Balancear requests](../nivel-2/03-balancear-requests.md) · [Siguiente → Referencias circulares](07-referencias-circulares.md)
