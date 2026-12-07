[fde](../../../../README.md) › [Práctica](../../../README.md) › [Decomposition interview](../../README.md) › [Nivel 2 — Intermedio](../../README.md#nivel-2) › **01. Hojasur RR.HH.**

# Licencias mal derivadas (Hojasur RR.HH.)

Una actuación de 25 minutos (*role-play*). El entrevistador primero hace de compañero de equipo y después de cliente. Tu trabajo es achicar el problema a algo que se pueda hacer y explicarles el mismo plan a los dos, con el lenguaje que entiende cada uno.

> [!IMPORTANT]
> **Consigna inventada, inspirada en una entrevista pública.** El formato (primero compañero de equipo, después cliente, y priorizar rápido) sale del artículo de Gregor Ojstersek [Inside OpenAI's Forward Deployed Engineer Role](https://newsletter.eng-leadership.com/p/inside-openais-forward-deployed-engineer) (15/8/2026), una entrevista a Colin Jarvis. La empresa Hojasur, el pedido y los números son inventados: no son un caso de OpenAI ni del artículo.

## La situación

*Inventado para practicar.* Hojasur RR.HH. es el área de personas de una empresa de 400 empleados. Tienen un asistente por chat para los empleados: cuando alguien pide una licencia, el asistente debería mandar el pedido a la bandeja correcta (vacaciones, enfermedad, trabajo desde casa). Hoy una parte de los pedidos termina en la bandeja general de «consultas», y alguien de RR.HH. los tiene que mover a mano.

La jefa de RR.HH. quiere que haya menos pedidos en la bandeja equivocada **esta semana**, antes de un fin de semana largo. Tu compañero de equipo (el entrevistador, al principio) propone «un agente que resuelva todo el proceso de licencias».

No uses un cliente real ni datos de un sistema tuyo como si fueran de Hojasur. Si querés, al final podés decir en una línea cómo aplicarías la misma idea a un sistema tuyo; no es obligatorio.

### Cómo lo ve el cliente

```mermaid
flowchart LR
  Emp["Un empleado pide<br/>una licencia por chat"] --> Bot["Asistente interno"]
  Bot --> Bien["La bandeja correcta<br/>(vacaciones, enfermedad)"]
  Bot --> Mal["Bandeja general<br/>de consultas"]
  Mal --> RRHH["RR.HH. lo mueve a mano"]
```

## Qué tenés que hacer

Tu compañero arranca diciendo: «We need an agent that handles the whole leave workflow» (necesitamos un agente que resuelva todo el proceso de licencias).

En 25 minutos: hacé preguntas, achicá el pedido a algo posible para esta semana, explicale el plan a tu compañero y después a la jefa de RR.HH. (es el mismo entrevistador, que cambia de papel).

**Tiempo:** 25 minutos, más o menos así: 8 con el compañero (preguntas y plan técnico), el cambio de papel, 12 con la jefa de RR.HH. y 5 para acordar el próximo paso.

## Qué tiene que incluir

- Decí en voz alta qué entra esta semana y qué no.
- Al compañero, explicale cómo sabrías que mejoró (una comprobación simple, no un estudio).
- A la jefa, el mismo plan, sin detalles técnicos internos y con un próximo paso.
- Si te cambian la prioridad, ajustá el plan; no empieces de cero.

**Límites:** 25 minutos. No prometas «todo el proceso de licencias» en una semana. No inventes cuántos pedidos hay ni proveedores. No hace falta dibujar los componentes internos.

## Qué suelen evaluar

Si achicás un pedido grande a algo que se pueda comprobar, si cambiás la forma de hablar cuando le explicás al cliente y si no te trabás cuando te piden un resultado para esta semana. Los criterios de práctica están en la [guía de la ronda](../../README.md#que-evalua); no son de ninguna empresa.

## Para practicar más

### Preguntas que conviene hacer

- **¿Quién se da cuenta hoy de que un pedido está en la bandeja equivocada, y cuánto tarda en moverlo?** Te dice cuánto cuesta el problema y quién lo sufre.
- **¿Qué es «mejor» esta semana: menos pedidos mal ubicados o que el asistente además apruebe la licencia?** Son dos trabajos muy distintos; conviene acordar uno.
- **¿El asistente hoy solo clasifica o también escribe en el sistema de RR.HH.?** Escribir en el sistema es más riesgoso y suele llevar más tiempo de aprobar.
- **Si no podemos tocar el sistema de RR.HH. esta semana, ¿qué sí podemos hacer?** Te obliga a buscar una solución que no dependa de permisos que no tenés.

### Qué te pueden cambiar o repreguntar

En medio de la conversación con la jefa, te dice: «Forget the full workflow. I just need fewer tickets in the general queue before the long weekend» (olvidate del proceso completo; solo necesito menos pedidos en la bandeja general antes del fin de semana largo).

## Para profundizar

Videos que ayudan con esta consigna:

1. **[How to Answer Any System Design Interview (The Delivery Framework)](https://www.youtube.com/watch?v=FkLAEAcQXcc&t=51s)** (EN, ~14 min). Hello Interview. Empieza en 00:51 (`t=51s`), capítulo «The Delivery Framework». De un pedido vago a un recorte que se puede discutir.

<details>
<summary>Pistas (no es la solución)</summary>

- «Todo el proceso» es lo que pidieron, pero no es el objetivo. El objetivo de esta semana es que haya menos pedidos en la bandeja equivocada.
- Una primera versión puede ser clasificar mejor, o avisar cuando el asistente no está seguro, y dejar la aprobación de la licencia en manos de una persona, como hoy.
- A la jefa no le expliques las instrucciones del modelo: contale qué va a ver el viernes.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Preguntar cómo funciona hoy, cuántos pedidos hay más o menos (si te lo dicen) y qué no se puede tocar.
2. Qué entra esta semana y qué queda para una segunda etapa.
3. Cómo lo medís (por ejemplo, cuántos pedidos tuvo que mover RR.HH. a mano).
4. El mismo plan contado a la jefa, con fecha y con quién lo va a comprobar.
5. El ajuste cuando te pide solo bajar la bandeja general antes del feriado.

</details>

## Guion del entrevistador (spoiler)

> [!WARNING]
> **Si vas a practicar como candidato, no leas esto.** Es para quien hace de entrevistador (o para vos, en otra ventana, si practicás solo).

**Antes de empezar.** Decí: «This is a decomposition-style role-play. I'll start as your teammate, then I'll switch and play the HR lead. You have 25 minutes.»

**Parte 1, como compañero de equipo (minutos 0 a 8).** Arrancá con: «We need an agent that handles the whole leave workflow — request, classification, approval, and writing it back to the HR system.» Si te preguntan, podés decir: hoy el asistente solo clasifica; no escribe en el sistema de RR.HH.; RR.HH. mueve pedidos a mano «varias veces al día» (no des un número exacto si no te lo piden); el fin de semana largo es en diez días. Si el candidato se pone a diseñar varios agentes, preguntá: «What would we actually ship this week?»

**Cambio de papel (minuto 8).** «I'm going to switch. I am now the Head of HR. Explain your plan to me.»

**Parte 2, como cliente (minutos 8 a 20).** Hablá como alguien que no quiere escuchar sobre modelos de IA. Preguntá: «So the bot will just… do the whole process?» En el medio de esta parte, el cambio: «Forget the full workflow. I just need fewer tickets in the general queue before the long weekend.» Si el candidato promete aprobación automática, preguntá: «What happens when it's wrong?»

**Cierre (minutos 20 a 25).** «What's the next step, and how will I know it worked?» Si el plan no tiene una comprobación que RR.HH. pueda ver, insistí una vez y terminá.

**Qué anotar.** ¿Dijo en voz alta qué entraba y qué no? ¿El plan de la semana fue el mismo en las dos partes? ¿Se adaptó al cambio sin tirar todo?

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Inspirado en entrevista pública, consigna inventada.

**Fuente del formato:** el artículo de Ojstersek / Jarvis, citado en el [README de la ronda](../../README.md). El escenario de abajo es de práctica.

</details>

---

[← Ronda](../../README.md) · [Siguiente → FaroLogística](../nivel-3/02-farologistica-demoras.md)
