[fde](../../../../README.md) › [Práctica](../../../README.md) › [DSA / live coding](../../README.md) › [Nivel 3 — Avanzado](../../README.md#nivel-3) › **08. Canchas de tenis**

# Asignar canchas de tenis a reservas superpuestas, mínima cantidad de canchas

Práctica de scheduling de intervalos reportado en Atlassian FDE (18/11/2026). El enunciado de abajo es reconstruido; no es el texto de LeetCode ni el oficial de Atlassian.

**Nivel 3 — Avanzado** · [Ruta de la ronda](../../README.md#nivel-3)

## Contexto del cliente

Live coding de intervalos, ~30–40 min. Puede ser solo el número mínimo, o también la asignación de cada reserva a una cancha.

## Para entender la consigna

### Ejemplo de entrada y salida (no es la solución)

```mermaid
flowchart TB
  B["Reservas: 0-60, 30-90, 60-120"] --> N["La del medio se solapa con ambas"]
  N --> O["Mínimo 2 canchas\n(0-60 y 60-120 pueden compartir)"]

```

### Videos

1. **[Meeting Rooms II - Leetcode 253 - Python](https://www.youtube.com/watch?v=FdzJmTCVyJU&t=125s)** (EN, ~12 min). NeetCode. Empieza en 02:05 (`t=125s`), capítulo «Drawing Explanation». Meeting Rooms II: mínima cantidad de salas para intervalos que se solapan. Es el mismo tipo; el enunciado de LeetCode no es el de Atlassian.

## El pedido

**Enunciado reconstruido (inventado).**

Dada una lista de reservas `bookings`, cada una `[start, end)` en minutos desde las 00:00 (enteros, `start < end`), devolvé el mínimo número de canchas para que ninguna cancha tenga dos reservas que se solapen. Dos reservas se solapan si se intersectan en un intervalo de tiempo positivo; si una termina exactamente cuando empieza la otra, **no** se solapan (se puede reusar la cancha).

Variante (preguntá si la quieren): además, devolvé una asignación `court_id` por reserva.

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

## Requisitos

El número mínimo correcto en los ejemplos y en un caso de total overlap. Si pedís asignación, que sea consistente con ese número.

## Restricciones

**Constraints inventados:**

- `0 <= n <= 10^5` reservas
- `0 <= start < end <= 24*60` (o un rango mayor, preguntá)
- Timer: 30–40 min.

O(n log n) es el objetivo si n es grande.

## Preguntas que deberías hacer

- ¿El extremo es inclusivo?
- ¿Solo el número, o también qué reserva va a qué cancha?
- ¿Las reservas ya vienen ordenadas?

## Qué suele evaluar el entrevistador

Tema de intervalos, según el relato. Pesan el modelo (sweep line o sort + min-heap) y el caso «termina cuando empieza la otra». [Plantilla](../../README.md).

## Giros y repreguntas

- Asignar también el id de cancha.
- «¿Y si algunas canchas solo están disponibles a la mañana?»

## Tiempo

30–40 min.

<details>
<summary>Pistas (no es la solución)</summary>

- El mínimo es el máximo de overlaps concurrentes (sweep line).
- Para asignar: un heap de «cancha libre a partir de end».
- Sort por start; no reutilices si end > start de la nueva.

</details>

<details>
<summary>Esquema de respuesta posible (solo outline)</summary>

1. Ejemplo a mano (timeline).
2. Barrido o heap.
3. Complejidad O(n log n).
4. Variante de asignación.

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
