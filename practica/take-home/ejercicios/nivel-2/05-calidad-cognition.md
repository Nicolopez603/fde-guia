[fde](../../../../README.md) › [Práctica](../../../README.md) › [Take-home](../../README.md) › [Nivel 2 — Intermedio](../../README.md#nivel-2) › **05. Calidad de código**

# Take-home corto: calidad de código + demo (formato Cognition)

Práctica a partir de un relato de Cognition (09/2026): take-home con la API de Devin y un video demo de 5 minutos, con muy poco plazo. El enunciado de las tareas no está.

**Nivel 2 — Intermedio** · [Ruta de la ronda](../../README.md#nivel-2)

## Contexto del cliente

*Inventado para práctica, sin exigir la API de Devin* (puede no estar disponible o no querer usarla). Un entregable corto de calidad: una feature pequeña, tests, README, y un video o un walkthrough de 5 min. Si practicás con otra API de un agente de código, documentalo: no es «lo que Cognition pidió».

## Para entender la consigna

### Escenario, como lo ve el cliente

```mermaid
flowchart LR
  Brief["Take-home corto\n+ poco plazo"] --> Vos["Vos"]
  Vos --> Repo["Repo que corre\n+ tests + README"]
  Vos --> Demo["Demo / video de 5 min"]
  Repo --> Review["Quien lo evalúa"]
  Demo --> Review

```

### Videos

1. **[How to Prepare for a Product/Technical Take Home Interview](https://www.youtube.com/watch?v=YrrW-pVMDEU&t=185s)** (EN, ~4 min). Aced (formerly Exponent). Empieza en 03:05 (`t=185s`), capítulo «Expect to answer follow-up questions». Take-home corto + defensa / demo: este capítulo insiste en las preguntas de follow-up.
2. **[How to Prepare for a Product/Technical Take Home Interview](https://www.youtube.com/watch?v=YrrW-pVMDEU&t=60s)** (EN, ~4 min). Aced (formerly Exponent). Empieza en 01:00 (`t=60s`), capítulo «Understand your assignment». Recortar alcance y entregar algo que se pueda explicar.

## El pedido

En un plazo corto, entregá algo que corra, se vea pulido, y se pueda explicar en 5 minutos. Privilegiá calidad (claridad, tests, bordes) sobre alcance. Grabá o ensayá el demo.

## Requisitos

Un happy path que corre; al menos un borde testeado; README de 1 página; un guion de demo de 5 min. Sin keys en el repo.

## Restricciones

Timebox de práctica: 4 h (el README de la ronda dice «~4 h, calidad de código»; el relato habla de «muy poco plazo» sin fijar 4 h). No hace falta la API de Devin para este simulacro.

## Preguntas que deberías hacer

- ¿El video es obligatorio en tu simulacro?
- ¿Hay una rúbrica de calidad?
- ¿Puedo recortar features?

## Qué suele evaluar el entrevistador

El relato destaca el demo corto y el poco plazo. Los criterios de [esta ronda](../../README.md) siguen: que corra, que se lea, que no se envíe roto. No invento rúbrica de Cognition.

## Giros y repreguntas

- El plazo se acaba en 1 h: ¿qué entregás?
- En el demo te preguntan un fallo que no mostraste.

## Tiempo

~4 h + un demo de 5 min.

<details>
<summary>Pistas (no es la solución)</summary>

- Recortá alcance el día uno.
- El demo: problema, lo que corre, un borde, qué falta.
- Un test que falle a propósito y después pase queda bien en el video.

</details>

<details>
<summary>Esquema de respuesta posible (solo outline)</summary>

1. Alcance mínimo.
2. Implementar + tests.
3. Guion de 5 min.
4. Self-review: qué no llegó.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** Cognition, relato propio, 09/2026, toptechtransition: [experiences.toptechtransition.com/e/cognition-ai-…](https://experiences.toptechtransition.com/e/cognition-ai-forward-deployed-engineer-interview-cece5b). El loop: «un take-home con la API de Devin más un video demo de 5 minutos, con muy poco plazo.» [`loops-por-empresa.md`](../../../../entrevistas/loops-por-empresa.md).

**Lo que reporta la fuente:** Take-home con la API de Devin y un video demo de 5 minutos, con muy poco plazo. No están las consignas de las tareas ni el plazo exacto en horas.

</details>

---

[← Anterior: Cliente de API](04-api-client-anthropic.md) · [Siguiente → Features en un repo](../nivel-3/02-features-repo-sierra.md)
