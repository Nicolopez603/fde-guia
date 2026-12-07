[fde](../../../../README.md) › [Práctica](../../../README.md) › [Decomposition interview](../../README.md) › [Nivel 3 — Avanzado](../../README.md#ruta-nivel-2--4) › **02. FaroLogística**

# Avisos de demora (FaroLogística)

Una actuación de 45 minutos (*role-play*). El entrevistador hace primero de compañero de equipo y después de cliente. A mitad de camino te quitan un permiso que necesitabas. Tenés que priorizar sin tirar el plan.

> [!IMPORTANT]
> **Consigna inventada, inspirada en una entrevista pública.** El formato sale del artículo de Gregor Ojstersek [Inside OpenAI's Forward Deployed Engineer Role](https://newsletter.eng-leadership.com/p/inside-openais-forward-deployed-engineer) (15/8/2026), una entrevista a Colin Jarvis. La empresa FaroLogística, su sistema, el viernes de mucho trabajo y los números son inventados.

## La situación

*Inventado para practicar.* FaroLogística es una empresa regional de envíos, con unas 120 personas. Cuando un envío se atrasa, el cliente llama al centro de atención telefónica, enojado. Hoy un supervisor arma a mano una lista con los envíos atrasados, a partir de un archivo que exporta del sistema de transporte (el *TMS*) y de tres grupos de chat con los choferes.

La gerenta de operaciones es quien impulsa el proyecto: quiere **menos llamadas enojadas antes del viernes**, que es el día de más trabajo. Tu compañero de equipo quiere «un agente que le escriba al cliente y actualice el sistema de transporte». El área de sistemas todavía no autorizó que otro programa escriba en ese sistema.

No uses un cliente real. Si querés, al final podés decir en una línea cómo aplicarías la misma idea a un sistema tuyo; no es obligatorio.

### Cómo lo ve el cliente

```mermaid
flowchart LR
  Demora["El envío se atrasa"] --> Sup["Supervisor arma una lista\nexport del TMS + chats"]
  Sup --> Call["El cliente final llama\nal call center"]
  Champion["Gerenta de operaciones"] --> Pedido["Menos llamadas enojadas\nantes del viernes"]
  Comp["Compañero de equipo"] --> Agente["Un agente que escriba\nal cliente y al TMS"]
```

## Qué tenés que hacer

Tu compañero arranca con: «Let's ship an agent that messages the customer and updates the TMS whenever a shipment slips» (hagamos un agente que le escriba al cliente y actualice el sistema cada vez que se atrasa un envío).

En 45 minutos: achicá el pedido, explicáselo a tu compañero y después a la gerenta, y adaptate cuando te quiten un permiso.

**Tiempo:** 45 minutos, más o menos así: 15 a 18 con el compañero, el cambio de papel, unos 20 con la gerenta (incluido el cambio de requisitos) y un cierre con el próximo paso.

## Qué tiene que incluir

- Los primeros minutos, preguntas. Después, un plan acotado que diga qué queda afuera.
- A tu compañero: el paso a paso, dónde interviene una persona y cómo vas a medir si funciona (una prueba o una comprobación que operaciones pueda ver).
- A la gerenta: el mismo plan, en su idioma, con un próximo paso (quién hace qué y cuándo).
- Si te quitan el permiso para escribir en el sistema, no prometas escribir igual «aunque sea un poquito».

**Límites:** 45 minutos. El viernes no se mueve. No inventes cuántas llamadas hay ni cuánto cuesta el modelo de IA. No hace falta dibujar los componentes internos.

> [!WARNING]
> **Spoiler.** Si ya hiciste este ejercicio con reloj, hay un [ejemplo resuelto](../../ejemplos/01-farologistica-demoras.md). No lo uses como consigna oficial.

## Qué suelen evaluar

Si decís en voz alta qué es prioritario, si tu plan sigue en pie cuando sistemas dice que no, y si la gerenta se lleva un plan que puede repetir con sus palabras. Los criterios de práctica están en la [guía de la ronda](../../README.md#qué-evalúa); no son de ninguna empresa.

## Para practicar más

### Preguntas que conviene hacer

- **¿Quién se entera hoy de que un envío se atrasó y cuánto tarda en avisar?** Ahí está el retraso que genera las llamadas.
- **¿Qué es «mejor» para el viernes: menos llamadas o que el sistema se actualice solo?** Son objetivos distintos; conviene elegir uno.
- **¿Se puede leer el sistema de transporte? ¿Se puede escribir en él? ¿Hay un canal ya aprobado para escribirle al cliente?** Define qué podés construir antes del viernes.
- **Si el dato del atraso está mal, ¿quién lo corrige antes de que salga un mensaje?** Un mensaje equivocado genera más llamadas, no menos.

### Qué te pueden cambiar o repreguntar

Más o menos a los 20 minutos, el entrevistador pasa a hacer de gerenta. A los 30 minutos, la gerenta (porque le avisó sistemas) dice: «We can't write to the TMS this month. I still need fewer angry calls by Friday» (este mes no podemos escribir en el sistema; igual necesito menos llamadas enojadas para el viernes). Un rato después: «Also, can it just text every customer automatically?» (¿y no puede mandarle un mensaje automático a todos los clientes?).

## Para profundizar

Videos que ayudan con esta consigna:

1. **[Colin Jarvis: Trust. Product. Impact.](https://www.youtube.com/watch?v=cBD7_R-Cizg&t=540s)** (EN, ~40 min). Altimeter Capital, 26/11/2025. Empieza en 09:00 (`t=540s`), capítulo «FDE's Eval Driven Development». Cómo un FDE habla de medir si algo mejoró, no solo de construirlo.
2. **[How to Answer Any System Design Interview (The Delivery Framework)](https://www.youtube.com/watch?v=FkLAEAcQXcc&t=51s)** (EN, ~14 min). Hello Interview. Empieza en 00:51 (`t=51s`), capítulo «The Delivery Framework»,

<details>
<summary>Pistas (no es la solución)</summary>

- El objetivo de esta semana es que haya menos llamadas enojadas, no que «el agente escriba en el sistema».
- Si no se puede escribir, una prueba donde el sistema solo lee y una persona manda el aviso sigue siendo un buen plan.
- «Mandarle a todos» es arriesgado: un mensaje equivocado genera más enojo. Decí en qué casos el sistema se frena cuando no está seguro.
- Una prueba mínima: un grupo chico de atrasos reales (o inventados) y un criterio que operaciones pueda marcar: el aviso salió a tiempo, fue correcto y no se mandó nada innecesario.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. El objetivo, cómo se trabaja hoy (archivo exportado, grupos de chat, centro de atención) y qué permite sistemas.
2. Qué entra esta semana y qué queda para una segunda etapa (escribir en el sistema, si algún día lo aprueban).
3. Cómo se mide y dónde interviene una persona.
4. El mismo plan contado a la gerenta.
5. El ajuste cuando te quitan el permiso para escribir, y por qué no a «mandarle a todos» sin un freno.

</details>

## Guion del entrevistador (spoiler)

> [!WARNING]
> **Si vas a practicar como candidato, no leas esto.**

**Antes.** «This is a 45-minute decomposition role-play. I'll start as your teammate, then I'll play the Head of Operations.»

**Parte 1, como compañero (minutos 0 a 18).** Arrancá con: «Let's ship an agent that messages the customer and updates the TMS whenever a shipment slips.» Si te preguntan: el sistema de transporte se puede **leer** con un archivo diario y, a veces, con una consulta puntual; **escribir** no está aprobado (aunque el compañero insiste en incluirlo); los avisos hoy salen por teléfono o WhatsApp, cuando llega el supervisor; el día de más trabajo es el viernes. No des un número de llamadas: decí «enough that the call center complains every Friday». Si el candidato no prioriza, preguntá: «If we only get one thing done before Friday, what is it?» Si se pone a diseñar un agente que hace todo solo, preguntá: «How do we know the message is right?»

**Cambio de papel (minutos 18 a 20).** «I'm switching. I am the Head of Operations. I sponsored this. Tell me what we're doing.»

**Parte 2, como cliente (minutos 20 a 40).** Hablá como alguien de negocio, no de tecnología. Preguntá: «Will my customers just get a message when something is late?» **Minuto 30, primer cambio:** «IT just told me we can't write to the TMS this month. I still need fewer angry calls by Friday.» **Minuto 35, segundo cambio:** «Also, can it just text every customer automatically? I don't want my supervisors in the loop.» Si el candidato promete escribir igual, cortalo y preguntá: «IT said no. What's left?»

**Cierre (minutos 40 a 45).** «What happens Friday, and how will I know it worked?» Buscá que haya un responsable, una comprobación y algo que quede afuera dicho en voz alta.

**Qué anotar.** ¿El plan de la semana pasó de «escribir en el sistema» a «avisar bien, con una persona si hace falta»? ¿Le explicó el no de sistemas a la gerenta sin echarle la culpa al compañero? ¿Le dijo que no a «mandarle a todos» con una razón ligada a *su* objetivo (que los mensajes malos generan llamadas)?

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Inspirado en entrevista pública, consigna inventada.

**Fuente del formato:** el artículo de Ojstersek / Jarvis, citado en el [README de la ronda](../../README.md). El escenario es de práctica.

</details>

---

[← Anterior: Hojasur](../nivel-2/01-hojasur-licencias.md) · [Siguiente → Alba Energía](../nivel-4/03-alba-energia-reclamos.md)
