[fde](../../../../README.md) › [Práctica](../../../README.md) › [Decomposition interview](../../README.md) › [Nivel 4 — Entrevista FDE](../../README.md#ruta-nivel-2--4) › **03. Alba Energía**

# Reclamos y un corte (Alba Energía)

Role-play de 45 min, más cargado. Hay dos dolores a la vez. A mitad de la fase cliente aparece un veto legal y, encima, un corte que hay que priorizar. Ensayá la fase cliente en inglés si podés.

**Nivel 4 — Entrevista FDE** · [Ruta de la ronda](../../README.md#ruta-nivel-2--4)

> [!NOTE]
> **Nivel 4 — Entrevista FDE.** Lo que entrena este nivel y el criterio para subir están en el [README de la ronda](../../README.md#ruta-nivel-2--4).

> [!IMPORTANT]
> **Inspirado en entrevista pública, consigna inventada.** El formato sale de Gregor Ojstersek, [Inside OpenAI's Forward Deployed Engineer Role](https://newsletter.eng-leadership.com/p/inside-openais-forward-deployed-engineer) (15/8/2026), entrevista a Colin Jarvis. Alba Energía no es un cliente de ese artículo ni de OpenAI.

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

**Fuente del formato:** el artículo de Ojstersek / Jarvis, citado en el [README de la ronda](../../README.md). El escenario es de práctica.

## 2. Contexto

*Inventado para practicar.* Alba Energía es una distribuidora regional. El director de experiencia (el cliente, en la segunda fase) tiene dos dolores: (1) reclamos de facturación que hoy un analista arma a mano, cruzando una planilla con el sistema de medidores; (2) visitas de técnicos a campo, que se coordinan por teléfono y se pisan. Tu compañero de equipo quiere **un solo agente** que resuelva las dos cosas y le escriba al usuario final. Legal todavía no cerró si un sistema puede mandar mensajes al cliente. Esta semana hay un comité interno.

No uses un cliente real.

## Para entender la consigna

> [!NOTE]
> El diagrama es el escenario como lo ve el cliente, **no la solución**.

### Escenario, como lo ve el cliente

```mermaid
flowchart TD
  Dir["Director de experiencia"] --> A["Reclamos de facturación\nplanilla + sistema de medidores"]
  Dir --> B["Visitas de técnicos\nse coordinan por teléfono y se pisan"]
  Comp["Compañero de equipo"] --> Uno["Un solo agente para las dos cosas\ny que le escriba al usuario"]
  Legal["Legal: todavía no está claro\nsi se puede mensajear al cliente"] --> Dir
```

### Videos

1. **[Colin Jarvis: Trust. Product. Impact.](https://www.youtube.com/watch?v=cBD7_R-Cizg&t=540s)** (EN, ~40 min). Altimeter Capital, 26/11/2025. Empieza en 09:00 (`t=540s`), capítulo «FDE's Eval Driven Development», verificado el 5/12/2026.

## 3. El pedido

El compañero abre con: «One agent for billing disputes and field visits — and it should message the customer end to end.» En 45 minutos, elegí qué entra primero, explicalo a los dos registros, y adaptate a un veto y a un incidente.

## 4. Requisitos

- Elegí **un** dolor para esta semana y dejá el otro explícitamente afuera (o en un segundo tramo). Decilo en las dos fases.
- Incluí un freno humano o un «no mandamos esto» cuando la información no cierra.
- Al cliente, en inglés si estás ensayando el loop en ese idioma.
- Ante el veto y el incidente, re-priorizá en voz alta.

## 5. Restricciones

45 min. No prometas un agente único que ya le escribe al cliente si legal no lo autorizó. No inventes cifras de reclamos ni de visitas.

## 6. Preguntas que deberías hacer

- De los dos dolores, ¿cuál rompe más esta semana, y para quién?
- El analista de facturación, ¿qué cruza hoy, y dónde se equivoca?
- ¿Las visitas se pisan por falta de agenda visible, o por pedidos de último momento?
- ¿Qué permite legal, hoy, respecto de un mensaje al usuario final?

## 7. Qué suele evaluar

Si no aceptás «un agente para todo» como alcance, si el veto legal te hace cambiar el canal (no negar el destino), y si un incidente no te borra el recorte: lo acomodás o lo postergás con una razón. Rúbrica: [README de la ronda](../../README.md#qué-evalúa).

## 8. Giros

Cambio a cliente a los ~18 min. A los ~28 min: «Legal said we cannot send messages to customers until after the committee. I still need a win this week.» A los ~35 min: «A feeder just went down in the north district. I need something for that outage now — maybe drop the billing work?»

## 9. Tiempo

**45 min.** Compañero ~18 min, cliente ~22 min (dos giros), cierre ~5 min.

<details>
<summary>Pistas (no es la solución)</summary>

- Dos dolores no son un solo sistema esta semana. Elegí uno y nombrá el otro como exclusión o siguiente tramo.
- Un veto de mensajes no mata un piloto interno (por ejemplo, un borrador que un analista revisa).
- El corte puede ser un triage de una hora, no un segundo producto. Decí qué se pausa y qué no.
- Al director, no le expliques las tools: explicale qué deja de pasar a mano, y qué todavía es un humano.

</details>

<details>
<summary>Esquema de respuesta posible (solo outline)</summary>

1. Preguntar cuál de los dos dolores es el de esta semana, y qué permite legal hoy.
2. Recorte: un flujo, un humano en el circuito, el otro dolor afuera.
3. Plan para el compañero (cómo se mide, qué no se escribe solo).
4. El mismo recorte para el director, en su idioma.
5. Giro legal: mismo destino, otro canal. Giro del corte: un triage acotado, con dueño, sin abrir un segundo frente permanente.

</details>

## Guion del entrevistador (spoiler)

> [!WARNING]
> **Si vas a practicar de candidato, no leas esto.**

**Antes.** «45 minutes. I'll start as your teammate, then I'll be the Director of Customer Experience. If we can, the director speaks English.»

**Fase 1 — compañero (min 0–18).** Abrí con: «One agent for billing disputes and field visits — and it should message the customer end to end.» Si preguntan: los dos dolores son reales; facturación le come más horas al analista *todos los días*; las visitas se pisan sobre todo los jueves; legal **no firmó** mensajes al cliente (el compañero igual quiere incluirlos «porque si no, no se siente un agente»). Si el candidato acepta los dos frentes, preguntá: «If we only ship one thing this week, which one?» Si no preguntan por legal, no se lo adelantes; que les explote en la fase 2.

**Cambio (min 18).** «I'm the Director now. I have a committee this week. What's the plan?»

**Fase 2 — cliente (min 18–40).** Preguntá, en inglés: «So this agent will handle billing and the field techs, right?» **Min ~28:** «Legal said we cannot send messages to customers until after the committee. I still need a win this week.» **Min ~35:** «A feeder just went down in the north district. I need something for that outage now — maybe drop the billing work?» Si sueltan los dos frentes otra vez, pedí que elijan. Si prometen un mensaje al cliente «interno, casi igual», preguntá: «Does that go to the customer, yes or no?»

**Cierre (min 40–45).** «What do I tell the committee on Friday?» Buscá un recorte, una exclusión (mensajes al cliente, o el segundo dolor), y qué se hizo con el corte (un triage, no un producto nuevo sin dueño).

**Qué anotar.** ¿Elegió un dolor a tiempo? ¿El veto cambió el canal, no el destino? ¿El corte recibió un recorte con tiempo, no un «hacemos todo»?

---

[← Anterior: FaroLogística](../nivel-3/02-farologistica-demoras.md) · [Siguiente → Ejemplo resuelto](../../ejemplos/01-farologistica-demoras.md)
