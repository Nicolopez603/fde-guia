[fde](../../../../README.md) › [Práctica](../../../README.md) › [Decomposition interview](../../README.md) › [Nivel 2 — Intermedio](../../README.md#ruta-nivel-2--4) › **01. Hojasur RR.HH.**

# Licencias mal derivadas (Hojasur RR.HH.)

Role-play de 25 min. El entrevistador hace de compañero de equipo y después de cliente. Tu trabajo es recortar el problema y explicarle el mismo plan a los dos.

**Nivel 2 — Intermedio** · [Ruta de la ronda](../../README.md#ruta-nivel-2--4)

> [!NOTE]
> **Nivel 2 — Intermedio.** Lo que entrena este nivel y el criterio para subir están en el [README de la ronda](../../README.md#ruta-nivel-2--4).

> [!IMPORTANT]
> **Inspirado en entrevista pública, consigna inventada.** El formato (compañero de equipo → cliente, priorizar rápido) sale de Gregor Ojstersek, [Inside OpenAI's Forward Deployed Engineer Role](https://newsletter.eng-leadership.com/p/inside-openais-forward-deployed-engineer) (15/8/2026), entrevista a Colin Jarvis. Hojasur RR.HH., el pedido y los números de práctica no son un caso de OpenAI ni de ese artículo.

## En esta página

- [1. Fuente y etiqueta](#1-fuente-y-etiqueta)
- [2. Contexto](#2-contexto)
- [Para entender la consigna](#para-entender-la-consigna)
- [3. El pedido](#3-el-pedido)
- [4. Requisitos](#4-requisitos)
- [5. Restricciones](#5-restricciones)
- [6. Preguntas que deberías hacer](#6-preguntas-que-deberías-hacer)
- [7. Qué suele evaluar](#7-qué-suele-evaluar)
- [8. Giros](#8-giros)
- [9. Tiempo](#9-tiempo)
- [Pistas](#pistas-no-es-la-solución)
- [Esquema de respuesta posible](#esquema-de-respuesta-posible-solo-outline)
- [Guion del entrevistador](#guion-del-entrevistador-spoiler)

## 1. Fuente y etiqueta

**Etiqueta:** Inspirado en entrevista pública, consigna inventada.

**Fuente del formato:** el artículo de Ojstersek / Jarvis, citado en el [README de la ronda](../../README.md). El escenario de abajo es de práctica.

## 2. Contexto

*Inventado para practicar.* Hojasur RR.HH. es el equipo de personas de una empresa de 400 empleados. Tienen un asistente interno por chat: el empleado pide una licencia y el bot debería dejar el pedido en la cola correcta (vacaciones, enfermedad, home office). Hoy una parte termina en la cola general de «consultas», y RR.HH. las reubica a mano. La jefa de RR.HH. quiere menos tickets mal derivados **esta semana**, antes de un feriado largo. Tu compañero de equipo (el entrevistador, al principio) sugiere «un agente que resuelva todo el circuito de licencias».

No uses un cliente real ni métricas de un sistema propio como si fueran de Hojasur. Si querés, al final, en una línea, podés decir cómo aplicarías el mismo recorte a un sistema tuyo; no es obligatorio.

## Para entender la consigna

> [!NOTE]
> Los videos son de un **problema parecido**, no el enunciado oficial de una empresa ni de este loop. Si hay diagrama, muestra el escenario como lo ve el cliente, **no la solución**.

### Escenario, como lo ve el cliente

```mermaid
flowchart LR
  Emp["Empleado pide una licencia\nen el chat"] --> Bot["Asistente interno"]
  Bot --> Bien["Cola correcta\nvacaciones, enfermedad, HO"]
  Bot --> Mal["Cola general de consultas"]
  Mal --> RRHH["RR.HH. lo mueve a mano"]
```

### Videos

1. **[How to Answer Any System Design Interview (The Delivery Framework)](https://www.youtube.com/watch?v=FkLAEAcQXcc&t=51s)** (EN, ~14 min). Hello Interview. Empieza en 00:51 (`t=51s`), capítulo «The Delivery Framework», verificado en los capítulos del video el 27/11/2026. De un pedido vago a un recorte que se puede discutir.

## 3. El pedido

El compañero abre con: «We need an agent that handles the whole leave workflow.» En 25 minutos, aclará, recortá y explicale el plan primero a tu compañero y después a la jefa de RR.HH. (el mismo entrevistador, en otro registro).

## 4. Requisitos

- Priorizá en voz alta: qué entra esta semana, qué no.
- El plan para el compañero incluye cómo sabrías que mejoró (un chequeo simple, no un laboratorio).
- El plan para el cliente es el mismo, dicho sin despiece interno, con un next step.
- Cuando cambie la prioridad, ajustá el recorte; no empieces de cero.

## 5. Restricciones

25 min. No prometas «todo el circuito de licencias» en una semana. No inventes una cifra de tickets ni un vendor. No hace falta un diagrama de módulos.

## 6. Preguntas que deberías hacer

- ¿Quién se entera hoy de que un ticket está en la cola incorrecta, y cuánto le lleva moverlo?
- ¿Qué es «mejor» esta semana: menos tickets mal derivados, o que el bot además apruebe la licencia?
- ¿El bot hoy solo clasifica, o también escribe en el sistema de RR.HH.?
- Si no podemos tocar el sistema core esta semana, ¿qué sí podemos hacer?

## 7. Qué suele evaluar

Si recortás un pedido grande a algo verificable, si cambias el registro al hablarle al cliente, y si no te trabás cuando te piden un resultado para esta semana. La rúbrica de práctica está en el [README de la ronda](../../README.md#qué-evalúa). No es una rúbrica de empresa.

## 8. Giros

A mitad de la fase cliente, la jefa dice: «Forget the full workflow. I just need fewer tickets in the general queue before the long weekend.»

## 9. Tiempo

**25 min.** Más o menos: 8 min con el compañero (preguntas + recorte técnico), cambio de registro, 12 min con el cliente, 5 min para cerrar el next step.

<details>
<summary>Pistas (no es la solución)</summary>

- «Todo el circuito» es el pedido literal, no el destino. El destino de esta semana es menos tickets en la cola incorrecta.
- Una primera versión puede ser: clasificar mejor, o avisar cuando el bot no está seguro, y dejar la aprobación humana como está.
- Al cliente no le expliques el prompt: explicale qué va a ver el viernes.

</details>

<details>
<summary>Esquema de respuesta posible (solo outline)</summary>

1. Preguntar flujo actual, volumen aproximado (si te lo dan) y qué está prohibido tocar.
2. Recorte de esta semana vs. un segundo tramo.
3. Cómo lo medís (por ejemplo, tickets que RR.HH. tuvo que mover).
4. Misma historia para la jefa, con fecha y dueño del chequeo.
5. Ajuste cuando pida solo la cola general antes del feriado.

</details>

## Guion del entrevistador (spoiler)

> [!WARNING]
> **Si vas a practicar de candidato, no leas esto.** Es para quien hace de entrevistador (o para vos, en otra ventana, si practicás solo).

**Antes de empezar.** Decí: «This is a decomposition-style role-play. I'll start as your teammate, then I'll switch and play the HR lead. You have 25 minutes.»

**Fase 1 — compañero de equipo (min 0–8).** Abrí con: «We need an agent that handles the whole leave workflow — request, classification, approval, and writing it back to the HR system.» Si preguntan, podés decir: el bot hoy solo clasifica; no escribe en el sistema core; RR.HH. mueve a mano «varias veces al día» (no des una cifra exacta si no te la piden); el feriado largo es en diez días. Si se van a una arquitectura de varios agentes, preguntá: «What would we actually ship this week?»

**Cambio (min 8).** «I'm going to switch. I am now the Head of HR. Explain your plan to me.»

**Fase 2 — cliente (min 8–20).** Hablá como alguien que no quiere oír de modelos. Preguntá: «So the bot will just… do the whole process?» A mitad de esta fase, el giro: «Forget the full workflow. I just need fewer tickets in the general queue before the long weekend.» Si el candidato promete aprobación automática, pedí: «What happens when it's wrong?»

**Cierre (min 20–25).** «What's the next step, and how will I know it worked?» Si el plan no tiene un chequeo que RR.HH. pueda ver, insistí una vez y cortá.

**Qué anotar.** ¿Priorizó en voz alta? ¿El recorte de la semana es el mismo en las dos fases? ¿Ajustó al giro sin tirar todo?

---

[← Ronda](../../README.md) · [Siguiente → FaroLogística](../nivel-3/02-farologistica-demoras.md)
