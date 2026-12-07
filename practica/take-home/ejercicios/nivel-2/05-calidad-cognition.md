[fde](../../../../README.md) › [Práctica](../../../README.md) › [Take-home](../../README.md) › [Nivel 2 — Intermedio](../../README.md#nivel-2) › **05. Calidad de código**

# Take-home corto: calidad de código + demo (formato Cognition)

Práctica a partir de un relato de Cognition (09/2026): take-home con la API de Devin y un video demo de 5 minutos, con muy poco plazo. El enunciado de las tareas no está.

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

**Fuente:** Cognition, relato propio, 09/2026, toptechtransition: [experiences.toptechtransition.com/e/cognition-ai-…](https://experiences.toptechtransition.com/e/cognition-ai-forward-deployed-engineer-interview-cece5b). El loop: «un take-home con la API de Devin más un video demo de 5 minutos, con muy poco plazo.» [`loops-por-empresa.md`](../../../../entrevistas/loops-por-empresa.md).

**Lo que reporta la fuente:** Take-home con la API de Devin y un video demo de 5 minutos, con muy poco plazo. No están las consignas de las tareas ni el plazo exacto en horas.

> [!IMPORTANT]
> El [banco de preguntas](../../../../entrevistas/preguntas-reales.md) aclara que las fuentes reportan **el tema o un resumen**, no el texto oficial de la entrevista, salvo cuando abajo se cita entre comillas lo que sí aparece. **El resto de esta página es una consigna reconstruida / un ejemplo parecido inventado** para practicar. No afirmamos que la empresa haya pedido estos detalles.

## 2. Contexto del cliente

*Inventado para práctica, sin exigir la API de Devin* (puede no estar disponible o no querer usarla). Un entregable corto de calidad: una feature pequeña, tests, README, y un video o un walkthrough de 5 min. Si practicás con otra API de un agente de código, documentalo: no es «lo que Cognition pidió».

## Para entender la consigna

> [!NOTE]
> Los videos son de un **problema parecido**, no el enunciado oficial de una empresa ni de este loop. Si hay diagrama, muestra el escenario como lo ve el cliente (o un ejemplo de entrada/salida), **no la solución**.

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

1. **[How to Prepare for a Product/Technical Take Home Interview](https://www.youtube.com/watch?v=YrrW-pVMDEU&t=185s)** (EN, ~4 min). Aced (formerly Exponent). Empieza en 03:05 (`t=185s`), capítulo «Expect to answer follow-up questions», verificado en los capítulos del video el 27/11/2026. Take-home corto + defensa / demo: este capítulo insiste en las preguntas de follow-up.
2. **[How to Prepare for a Product/Technical Take Home Interview](https://www.youtube.com/watch?v=YrrW-pVMDEU&t=60s)** (EN, ~4 min). Aced (formerly Exponent). Empieza en 01:00 (`t=60s`), capítulo «Understand your assignment», verificado en los capítulos del video el 27/11/2026. Recortar alcance y entregar algo que se pueda explicar.

## 3. El pedido

En un plazo corto, entregá algo que corra, se vea pulido, y se pueda explicar en 5 minutos. Privilegiá calidad (claridad, tests, bordes) sobre alcance. Grabá o ensayá el demo.

## 4. Requisitos

Un happy path que corre; al menos un borde testeado; README de 1 página; un guion de demo de 5 min. Sin keys en el repo.

## 5. Restricciones

Timebox de práctica: 4 h (el README de la ronda dice «~4 h, calidad de código»; el relato habla de «muy poco plazo» sin fijar 4 h). No hace falta la API de Devin para este simulacro.

## 6. Preguntas que deberías hacer

- ¿El video es obligatorio en tu simulacro?
- ¿Hay una rúbrica de calidad?
- ¿Puedo recortar features?

## 7. Qué suele evaluar el entrevistador

El relato destaca el demo corto y el poco plazo. Los criterios de [esta ronda](../../README.md) siguen: que corra, que se lea, que no se envíe roto. No invento rúbrica de Cognition.

## 8. Giros y repreguntas

- El plazo se acaba en 1 h: ¿qué entregás?
- En el demo te preguntan un fallo que no mostraste.

## 9. Tiempo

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

---

[← Anterior: Cliente de API](04-api-client-anthropic.md) · [Siguiente → Features en un repo](../nivel-3/02-features-repo-sierra.md)
