[fde](../../../../README.md) › [Práctica](../../../README.md) › [Decomposition interview](../../README.md) › [Nivel 4 — Entrevista FDE](../../README.md#ruta-nivel-2--4) › **03. Alba Energía**

# Reclamos y un corte (Alba Energía)

Una actuación de 45 minutos (*role-play*), más difícil. Hay dos problemas al mismo tiempo. En medio de la charla con el cliente aparece una prohibición del área legal y, encima, un corte de luz que hay que atender. Si podés, practicá la parte con el cliente en inglés.

> [!IMPORTANT]
> **Consigna inventada, inspirada en una entrevista pública.** El formato sale del artículo de Gregor Ojstersek [Inside OpenAI's Forward Deployed Engineer Role](https://newsletter.eng-leadership.com/p/inside-openais-forward-deployed-engineer) (15/8/2026), una entrevista a Colin Jarvis. La empresa Alba Energía es inventada.

## La situación

*Inventado para practicar.* Alba Energía es una distribuidora de electricidad regional. El director de experiencia del cliente (que es el cliente en la segunda parte) tiene dos problemas:

1. Los reclamos por facturación: hoy un analista los arma a mano, cruzando una planilla con el sistema de medidores.
2. Las visitas de los técnicos a domicilio: se coordinan por teléfono y se superponen.

Tu compañero de equipo quiere **un solo agente** que resuelva las dos cosas y que además le escriba al cliente. El área legal todavía no decidió si un sistema automático puede mandarle mensajes a los clientes. Esta semana hay una reunión de directorio interna.

No uses un cliente real.

### Cómo lo ve el cliente

```mermaid
flowchart TD
  Dir["Director de experiencia"] --> A["Reclamos de facturación\nplanilla + sistema de medidores"]
  Dir --> B["Visitas de técnicos\nse coordinan por teléfono y se pisan"]
  Comp["Compañero de equipo"] --> Uno["Un solo agente para las dos cosas\ny que le escriba al usuario"]
  Legal["Legal: todavía no está claro\nsi se puede mensajear al cliente"] --> Dir
```

## Qué tenés que hacer

Tu compañero arranca con: «One agent for billing disputes and field visits — and it should message the customer end to end» (un solo agente para los reclamos de facturación y las visitas, que además le escriba al cliente de punta a punta).

En 45 minutos: elegí qué se resuelve primero, explicalo a tu compañero y al director, y adaptate a la prohibición de legal y al corte de luz.

**Tiempo:** 45 minutos: unos 18 con el compañero, unos 22 con el director (con dos cambios en el medio) y unos 5 para cerrar.

## Qué tiene que incluir

- Elegí **un** problema para esta semana y dejá el otro afuera de forma explícita (o para una segunda etapa). Decilo en las dos partes de la charla.
- Incluí un freno: una persona que revisa, o un «esto no se manda» cuando la información no cierra.
- Con el director, hablá en inglés si estás practicando la entrevista en ese idioma.
- Cuando aparezcan la prohibición y el corte, volvé a priorizar en voz alta.

**Límites:** 45 minutos. No prometas un agente que le escriba al cliente si legal no lo autorizó. No inventes cuántos reclamos o visitas hay.

## Qué suelen evaluar

Si no aceptás «un agente para todo» como plan, si ante la prohibición de legal cambiás el canal pero no el objetivo, y si el corte de luz no te hace tirar el plan: lo acomodás o lo dejás para después, explicando por qué. Los criterios están en la [guía de la ronda](../../README.md#qué-evalúa).

## Para practicar más

### Preguntas que conviene hacer

- **De los dos problemas, ¿cuál hace más daño esta semana y a quién?** Así elegís por dónde empezar con un argumento.
- **¿Qué cruza hoy el analista de facturación y dónde se equivoca?** Ahí está la parte que conviene automatizar.
- **¿Las visitas se superponen porque nadie ve la agenda completa o por pedidos de último momento?** Cada causa tiene una solución distinta.
- **¿Qué permite hoy legal sobre los mensajes a los clientes?** Si no lo preguntás, el plan se te puede caer en el medio.

### Qué te pueden cambiar o repreguntar

A los 18 minutos, el entrevistador pasa a hacer de director. A los 28 minutos: «Legal said we cannot send messages to customers until after the committee. I still need a win this week» (legal dice que no podemos mandar mensajes a los clientes hasta después de la reunión; igual necesito un logro esta semana). A los 35 minutos: «A feeder just went down in the north district. I need something for that outage now — maybe drop the billing work?» (se cayó una línea de distribución en la zona norte; necesito algo para ese corte ya, ¿dejamos lo de facturación?).

## Para profundizar

Videos que ayudan con esta consigna:

1. **[Colin Jarvis: Trust. Product. Impact.](https://www.youtube.com/watch?v=cBD7_R-Cizg&t=540s)** (EN, ~40 min). Altimeter Capital, 26/11/2025. Empieza en 09:00 (`t=540s`), capítulo «FDE's Eval Driven Development»,

<details>
<summary>Pistas (no es la solución)</summary>

- Dos problemas no se resuelven con un solo sistema en una semana. Elegí uno y nombrá el otro como algo que queda afuera o para después.
- Que no se puedan mandar mensajes no mata una prueba interna: por ejemplo, un borrador que revisa un analista.
- El corte de luz puede atenderse con una hora de ayuda para ordenar la urgencia, no con un segundo producto. Decí qué se pausa y qué no.
- Al director no le expliques las herramientas técnicas: contale qué deja de hacerse a mano y qué sigue haciendo una persona.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Preguntar cuál de los dos problemas es el de esta semana y qué permite legal hoy.
2. El plan: un proceso, una persona que revisa, el otro problema afuera.
3. El plan contado al compañero (cómo se mide, qué no se escribe solo).
4. El mismo plan contado al director, en su idioma.
5. Ante la prohibición: mismo objetivo, otro canal. Ante el corte: una ayuda acotada, con un responsable, sin abrir un segundo proyecto permanente.

</details>

## Guion del entrevistador (spoiler)

> [!WARNING]
> **Si vas a practicar como candidato, no leas esto.**

**Antes.** «45 minutes. I'll start as your teammate, then I'll be the Director of Customer Experience. If we can, the director speaks English.»

**Parte 1, como compañero (minutos 0 a 18).** Arrancá con: «One agent for billing disputes and field visits — and it should message the customer end to end.» Si te preguntan: los dos problemas son reales; facturación le come más horas al analista *todos los días*; las visitas se superponen sobre todo los jueves; legal **no autorizó** los mensajes a clientes (aunque el compañero igual los quiere incluir «porque si no, no parece un agente»). Si el candidato acepta resolver los dos, preguntá: «If we only ship one thing this week, which one?» Si no pregunta por legal, no se lo adelantes: que le aparezca en la parte 2.

**Cambio de papel (minuto 18).** «I'm the Director now. I have a committee this week. What's the plan?»

**Parte 2, como cliente (minutos 18 a 40).** Preguntá, en inglés: «So this agent will handle billing and the field techs, right?» **Minuto 28:** «Legal said we cannot send messages to customers until after the committee. I still need a win this week.» **Minuto 35:** «A feeder just went down in the north district. I need something for that outage now — maybe drop the billing work?» Si vuelve a querer resolver los dos problemas, pedile que elija. Si promete un mensaje al cliente «interno, casi igual», preguntá: «Does that go to the customer, yes or no?»

**Cierre (minutos 40 a 45).** «What do I tell the committee on Friday?» Buscá un plan acotado, algo que quede afuera (los mensajes al cliente o el segundo problema) y qué hizo con el corte (una ayuda acotada, no un producto nuevo sin responsable).

**Qué anotar.** ¿Eligió un problema a tiempo? ¿La prohibición le cambió el canal y no el objetivo? ¿Al corte le dio una respuesta acotada en el tiempo, en lugar de un «hacemos todo»?

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Inspirado en entrevista pública, consigna inventada.

**Fuente del formato:** el artículo de Ojstersek / Jarvis, citado en el [README de la ronda](../../README.md). El escenario es de práctica.

</details>

---

[← Anterior: FaroLogística](../nivel-3/02-farologistica-demoras.md) · [Siguiente → Ejemplo resuelto](../../ejemplos/01-farologistica-demoras.md)
