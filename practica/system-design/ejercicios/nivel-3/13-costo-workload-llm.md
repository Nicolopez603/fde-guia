[fde](../../../../README.md) › [Práctica](../../../README.md) › [System design](../../README.md) › [Nivel 3 — Avanzado](../../README.md#nivel-3) › **13. Costo de un workload de LLM**

# Optimizar el costo de un workload de LLM cuando la factura no está a tu nombre

System design de 45 min. El invoice subió. El lead de ingeniería quiere bajar de modelo en todo el pipeline. Vos no pagás la factura, pero tus decisiones la fijan.

**Nivel 3 — Avanzado** · [Ruta de la ronda](../../README.md#nivel-3)

> [!NOTE]
> **Nivel 3 — Avanzado.** Lo que entrena este nivel y el criterio para subir están en el [README de la ronda](../../README.md#niveles).

> [!IMPORTANT]
> **Inspirado en el libro, consigna inventada.** Sale de ideas de Paden Gayle, *The Forward Deployed Engineer* (O'Reilly, early release, cap. 2: optimizar cuando la factura no está a tu nombre). MesaClara, los volúmenes y la cifra del piloto son de práctica; no son el caso de estudio del libro ni un enunciado oficial de una empresa.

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

**Etiqueta:** Inspirado en el libro, consigna inventada.

**Fuente de la idea:** Paden Gayle, *The Forward Deployed Engineer*, O'Reilly, early release, capítulo 2. Notas de estudio: [`../../../../material/libro-fde-oreilly/02-el-deployment-stack.md`](../../../../material/libro-fde-oreilly/02-el-deployment-stack.md). El escenario de abajo es de práctica, no una transcripción del caso del libro.

## 2. Contexto del cliente

*Inventado para practicar.* MesaClara es un helpdesk B2B. Hay dos rutas en producción, las dos contra el mismo modelo de frontera:

- **Interactiva:** un agente de soporte pide un borrador de respuesta (humano en el circuito; no se envía solo). Unas 400 consultas/día laborable. El agente espera en pantalla.
- **Nocturna:** un worker recorre tickets abiertos y les adjunta «tickets parecidos» del histórico, para el turno de la mañana. Empezó como un piloto de unas 2.000 piezas/noche y hoy corre más cerca de 15.000, porque el worker reenvía al modelo, en cada paso, la transcripción acumulada del lote.

El piloto, hace dos meses, se presupuestó «del orden de unos cientos de dólares al mes» (cifra de práctica, no real). La última factura la notó finanzas: es varias veces eso, y nadie les había dejado una previsión. El lead de plataforma quiere un modelo más barato en las dos rutas, esta semana.

No uses un cliente real ni cifras de un empleador. Si mencionás un monto, que sea de práctica y que lo digas.

## Para entender la consigna

> [!NOTE]
> Los videos son de un **problema parecido**, no el enunciado oficial de una empresa ni de este loop. Si hay diagrama, muestra el escenario como lo ve el cliente, **no la solución**.

### Escenario, como lo ve el cliente

```mermaid
flowchart LR
  Agente["Agente de soporte\n(espera el borrador)"] --> Modelo["Mismo modelo\nde frontera"]
  Worker["Worker nocturno\n(tickets parecidos)"] --> Modelo
  Modelo --> Factura["Factura del cliente"]
  Finanzas["Finanzas / lead de plataforma"] --> Pedido["Bajar de modelo\nen todo el pipeline"]
  Factura --> Finanzas
```

### Videos

1. **[How We Build Effective Agents: Barry Zhang, Anthropic](https://www.youtube.com/watch?v=D7_ipDqhtwk&t=151s)** (EN, ~15 min). AI Engineer. Empieza en 02:31 (`t=151s`), capítulo «When to build an agent», verificado en los capítulos del video el 27/11/2026. Cuándo un workflow fijo alcanza, y qué se paga cuando subís autonomía.
2. **[How to Answer Any System Design Interview (The Delivery Framework)](https://www.youtube.com/watch?v=FkLAEAcQXcc&t=51s)** (EN, ~14 min). Hello Interview. Empieza en 00:51 (`t=51s`), capítulo «The Delivery Framework», verificado en los capítulos del video el 27/11/2026. Cómo estructurar un diseño de 45 min cuando el giro es una restricción (acá, el costo).

## 3. El pedido

El lead te dice: «Swap the model everywhere and get the bill back to the pilot number.» En 45 minutos, proponé un plan: qué medirías primero, qué palanca tocarías (qué harías para bajar el costo, y qué no), cómo le explicarías la previsión a quien paga, y qué dejarías escrito para el equipo que hereda el sistema.

## 4. Requisitos

- Medís antes de elegir palanca: qué paso domina la factura, y de quién es el número que duele (finanzas vs. el agente que espera).
- Distinguís ruta interactiva y ruta batch. La latencia no es un solo número.
- Publicás un modelo de costo simple: costo por cada trabajo de verdad (un ticket, un registro), orden de magnitud a su volumen, y qué decisiones lo mueven. No hace falta una planilla perfecta.
- El sistema tiene que poder operarlo el cliente cuando te vas (nada que solo vos sepas reiniciar).

## 5. Restricciones

45 min. La factura no está a tu nombre, ni la cuenta del proveedor. No podés «pedir más presupuesto» como cierre. No inventes un precio por token como si fuera un dato del proveedor. No uses cifras de un cliente real.

## 6. Preguntas que deberías hacer

- ¿La factura se rompe por las calls interactivas, por las nocturnas, o por las dos?
- ¿Cuánto contexto lleva hoy cada call del worker? ¿Crece noche a noche?
- ¿Qué parte del volumen podría resolverse con una regla o un match exacto, sin modelo?
- Si la ruta interactiva se pone más lenta, ¿qué le pasa a la cola de soporte?
- ¿Hay una lista de modelos aprobados, o el swap también entra a review?

## 7. Qué suele evaluar el entrevistador

En system design FDE, si podés hablar de costo, latencia y falla del modelo como decisiones de diseño, no como un afterthought. Acá se mira si resistís el atajo de «más barato en todos lados» y si publicás números que el cliente puede usar. No invento una rúbrica de empresa.

## 8. Giros y repreguntas

- El lead insiste: «Just downgrade both paths; we'll look at quality later.»
- A los 25 min: te muestran que el worker nocturno ya manda, por cada ticket, el lote entero de la noche.
- «What if finance wants a number by Friday?»

## 9. Tiempo

**45 min.** Los primeros minutos, preguntas y un recorte de qué vas a medir. El cierre es una previsión y dos o tres decisiones, no un rediseño completo de la plataforma.

<details>
<summary>Pistas (no es la solución)</summary>

- No empieces por el modelo. Las cuatro palancas del capítulo 2 van de menor a mayor complejidad: filtrar, reusar contexto fijo, gastar menos tokens, y recién después right-size.
- Si el worker reenvía una transcripción que nadie lee, eso es contexto, no «el modelo es caro».
- Bajar el modelo de la ruta interactiva puede ahorrar en la factura y costar más en tickets abandonados. Decí ese trade-off en voz alta.
- Dejá escrito por qué existe cada palanca: el cliente hereda esa complejidad.

</details>

<details>
<summary>Esquema de respuesta posible (solo outline)</summary>

1. Preguntar de quién es el número y qué ruta lo mueve.
2. Medir: tokens y calls por ruta; si el contexto del worker crece.
3. Elegir palancas (y nombrar las que no vas a tocar en la ruta que espera un humano).
4. Previsión: costo por ticket o por pieza, a su volumen, con supuestos.
5. Cómo se lo presentás al lead (una sesión, trade-offs incluidos) y qué queda documentado.

</details>

> [!WARNING]
> **Spoiler.** Si ya cronometraste esta consigna, las notas del [capítulo 2](../../../../material/libro-fde-oreilly/02-el-deployment-stack.md) (palancas y el caso de la factura de enrichment) van en la misma línea que este ejercicio. El caso del libro no es MesaClara: no lo copies como si fuera la respuesta oficial.

---

[← Anterior: Ship X con nuestros modelos](09-ship-x-con-nuestros-modelos.md) · [Siguiente → Agente de fraude](../nivel-4/03-agente-fraude-auditoria.md)
