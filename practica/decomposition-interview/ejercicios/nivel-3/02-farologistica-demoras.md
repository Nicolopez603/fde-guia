[fde](../../../../README.md) › [Práctica](../../../README.md) › [Decomposition interview](../../README.md) › [Nivel 3 — Avanzado](../../README.md#ruta-nivel-2--4) › **02. FaroLogística**

# Avisos de demora (FaroLogística)

Role-play de 45 min. El entrevistador hace de compañero y después de cliente. A mitad de camino se cae un permiso. Tenés que priorizar y no tirar el plan.

**Nivel 3 — Avanzado** · [Ruta de la ronda](../../README.md#ruta-nivel-2--4)

> [!NOTE]
> **Nivel 3 — Avanzado.** Lo que entrena este nivel y el criterio para subir están en el [README de la ronda](../../README.md#ruta-nivel-2--4).

> [!IMPORTANT]
> **Inspirado en entrevista pública, consigna inventada.** El formato sale de Gregor Ojstersek, [Inside OpenAI's Forward Deployed Engineer Role](https://newsletter.eng-leadership.com/p/inside-openais-forward-deployed-engineer) (15/8/2026), entrevista a Colin Jarvis. FaroLogística, el TMS, el pico del viernes y los números de práctica no son un caso de OpenAI ni de ese artículo.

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

*Inventado para practicar.* FaroLogística es un operador regional de entrega (unas 120 personas). Cuando un envío se atrasa, el cliente final llama al call center. Hoy un supervisor arma a mano una lista a partir de un export del TMS (el sistema de transporte) y de tres chats con los choferes. El champion es la gerenta de operaciones: quiere **menos llamadas enojadas antes del pico del viernes**. Tu compañero de equipo quiere «un agente que le escriba al cliente y actualice el TMS». IT todavía no aprobó escritura en el TMS.

No uses un cliente real. Si al cierre querés, en una línea, aplicar el mismo recorte a un sistema tuyo, podés; no es obligatorio.

## Para entender la consigna

> [!NOTE]
> Los videos son de un **problema parecido**, no el enunciado oficial. El diagrama es el escenario como lo ve el cliente, **no la solución**.

### Escenario, como lo ve el cliente

```mermaid
flowchart LR
  Demora["El envío se atrasa"] --> Sup["Supervisor arma una lista\nexport del TMS + chats"]
  Sup --> Call["El cliente final llama\nal call center"]
  Champion["Gerenta de operaciones"] --> Pedido["Menos llamadas enojadas\nantes del viernes"]
  Comp["Compañero de equipo"] --> Agente["Un agente que escriba\nal cliente y al TMS"]
```

### Videos

1. **[Colin Jarvis: Trust. Product. Impact.](https://www.youtube.com/watch?v=cBD7_R-Cizg&t=540s)** (EN, ~40 min). Altimeter Capital, 26/11/2025. Empieza en 09:00 (`t=540s`), capítulo «FDE's Eval Driven Development», verificado en los capítulos del video el 5/12/2026. Cómo un FDE habla de medir si algo mejoró, no solo de construirlo.
2. **[How to Answer Any System Design Interview (The Delivery Framework)](https://www.youtube.com/watch?v=FkLAEAcQXcc&t=51s)** (EN, ~14 min). Hello Interview. Empieza en 00:51 (`t=51s`), capítulo «The Delivery Framework», verificado el 27/11/2026.

## 3. El pedido

El compañero abre con: «Let's ship an agent that messages the customer and updates the TMS whenever a shipment slips.» En 45 minutos, recortá, explicalo al compañero y después a la gerenta, y adaptate cuando un permiso se caiga.

## 4. Requisitos

- Los primeros minutos, preguntas. Después, un recorte con exclusiones.
- Al compañero: flujo, dónde entra un humano, cómo lo medís (un eval o un chequeo que operaciones pueda ver).
- Al cliente: el mismo recorte, en su idioma, con un next step (quién, cuándo).
- Si te sacan la escritura al TMS, no prometas esa escritura «igual, un ratito».

## 5. Restricciones

45 min. El pico del viernes no se mueve. No inventes un volumen de llamadas ni un costo de tokens. No hace falta el diagrama interno de módulos.

## 6. Preguntas que deberías hacer

- ¿Quién se entera hoy de una demora, y cuánto tarda en avisar?
- ¿Qué es «mejor» para el viernes: menos llamadas, o que el TMS quede actualizado solo?
- ¿Se puede leer el TMS? ¿Se puede escribir? ¿Hay un canal ya aprobado para hablarle al cliente?
- Si el dato de la demora está mal, ¿quién lo corrige antes de que salga un mensaje?

## 7. Qué suele evaluar

Si priorizás en voz alta, si el plan sobrevive un no de IT, y si el cliente se lleva un recorte que puede repetir. Rúbrica de práctica: [README de la ronda](../../README.md#qué-evalúa). No es una rúbrica de empresa.

## 8. Giros

A los ~20 min, el entrevistador pasa a cliente. A los ~30 min, la gerenta (avisada por IT) dice: «We can't write to the TMS this month. I still need fewer angry calls by Friday.» Un poco después: «Also, can it just text every customer automatically?»

## 9. Tiempo

**45 min.** Más o menos: 15–18 min con el compañero, cambio de registro, ~20 min con el cliente (giro incluido), cierre con next step.

<details>
<summary>Pistas (no es la solución)</summary>

- El destino de esta semana es menos llamadas enojadas, no «el agente escribe en el TMS».
- Si no hay escritura, un piloto de solo lectura + un humano que manda el aviso sigue siendo un recorte válido.
- «Mandarle a todos» es un riesgo de mensajes malos. Decí dónde el sistema se detiene cuando no está seguro.
- Un eval mínimo: un set chico de demoras reales (o de práctica) y un criterio que operaciones pueda marcar: aviso a tiempo, aviso correcto, no aviso basura.

</details>

<details>
<summary>Esquema de respuesta posible (solo outline)</summary>

1. Destino, flujo actual (export, chats, call center) y frontera de IT.
2. Recorte de esta semana vs. un segundo tramo (escritura al TMS, si alguna vez se aprueba).
3. Medición y un humano en el circuito.
4. La misma historia para la gerenta.
5. Ajuste cuando se cae la escritura; no a «text every customer» sin un freno.

</details>

> [!WARNING]
> **Spoiler.** Si ya cronometraste esta consigna, hay un [ejemplo resuelto](../../ejemplos/01-farologistica-demoras.md). No lo uses como enunciado oficial.

## Guion del entrevistador (spoiler)

> [!WARNING]
> **Si vas a practicar de candidato, no leas esto.**

**Antes.** «This is a 45-minute decomposition role-play. I'll start as your teammate, then I'll play the Head of Operations.»

**Fase 1 — compañero (min 0–18).** Abrí con: «Let's ship an agent that messages the customer and updates the TMS whenever a shipment slips.» Si preguntan: el TMS se puede **leer** con un export diario y, a veces, una consulta puntual; la **escritura** no está aprobada (el compañero igual presiona para incluirla); los avisos hoy salen por teléfono o WhatsApp, cuando el supervisor llega; el pico es el viernes; no des una cifra de llamadas, decí «enough that the call center complains every Friday». Si el candidato no prioriza, preguntá: «If we only get one thing done before Friday, what is it?» Si se van al diseño de un agente autónomo, preguntá: «How do we know the message is right?»

**Cambio (min 18–20).** «I'm switching. I am the Head of Operations. I sponsored this. Tell me what we're doing.»

**Fase 2 — cliente (min 20–40).** Registro de negocio, no de plataforma. Preguntá: «Will my customers just get a message when something is late?» **Min ~30, giro 1:** «IT just told me we can't write to the TMS this month. I still need fewer angry calls by Friday.» **Min ~35, giro 2:** «Also, can it just text every customer automatically? I don't want my supervisors in the loop.» Si prometen escritura igual, cortá y pedí: «IT said no. What's left?»

**Cierre (min 40–45).** «What happens Friday, and how will I know it worked?» Buscá un dueño, un chequeo y una exclusión dicha en voz alta.

**Qué anotar.** ¿El recorte de la semana cambió de «escribir en el TMS» a «avisar bien, con humano si hace falta»? ¿Le explicó el no de IT a la gerenta sin echarle la culpa al compañero? ¿Dijo que no a «text every customer» con una razón atada a *su* destino (llamadas por mensajes malos)?

---

[← Anterior: Hojasur](../nivel-2/01-hojasur-licencias.md) · [Siguiente → Alba Energía](../nivel-4/03-alba-energia-reclamos.md)
