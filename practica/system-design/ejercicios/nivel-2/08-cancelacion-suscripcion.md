[fde](../../../../README.md) › [Práctica](../../../README.md) › [System design](../../README.md) › [Nivel 2 — Intermedio](../../README.md#nivel-2) › **08. Cancelación de suscripción**

# Servicio agéntico para cancelar una suscripción

Práctica de diseño de sistemas (45 a 60 minutos) basada en un ejemplo que la guía de Aced asocia a Sierra: diseñar un servicio con agentes, por ejemplo uno que atienda la cancelación de una suscripción.

## La situación

*Inventado para practicar.*

Una aplicación con suscripción mensual (genérica) quiere un agente, por voz o por chat, que atienda a quien dice «quiero cancelar»: que entienda el motivo, que ofrezca una alternativa si corresponde (pausar la suscripción o pasar a un plan más barato) y que, si el usuario confirma, haga la baja. Hoy lo resuelve un centro de atención telefónica que sigue un guion. El área legal exige que cancelar no sea más difícil que suscribirse y que quede registro de lo que se dijo.

### Cómo lo ve el cliente

```mermaid
flowchart LR
  Cliente["Cliente"] -->|"quiero cancelar"| Ag["Servicio agéntico\n(a diseñar)"]
  Ag -->|"consulta estado"| Billing["Facturación / suscripción"]
  Ag -->|"pedido de cancelación"| Billing
  Ag -->|"confirmación o siguiente paso"| Cliente
  Humano["Humano de soporte"] -.->|"si hace falta"| Ag

```

## Qué tenés que hacer

Diseñá el servicio con agentes. Aclará por qué canales atiende (chat, voz), qué herramientas puede usar (consultar el plan, aplicar un descuento, cancelar, abrir un reclamo) y en qué momento interviene una persona. El ejemplo de la cancelación sí está en la guía de preparación; los detalles del flujo no.

**Tiempo:** 45 a 60 minutos. El proceso que describe la guía menciona una entrevista de 60 minutos que a veces es este diseño. Usá los primeros 8 a 10 minutos solo para preguntar.

## Qué tiene que incluir

*Inventado, alrededor de ese ejemplo.*

**Lo que el sistema hace (requisitos funcionales):** identificar al usuario; confirmar qué plan tiene; registrar por qué se va; ofrecer como máximo una alternativa para que se quede (si la política de la empresa lo permite); cancelar solo con una confirmación explícita; mandar un comprobante; y pasar a una persona si hay un cobro en disputa o el usuario está enojado.

**Cómo se tiene que comportar (requisitos no funcionales):** nunca cancelar sin confirmación; no esconder la opción de darse de baja; guardar un registro de la conversación y de cada acción que tomó el agente; responder en un tiempo razonable para una conversación; tener un plan si el sistema de facturación no responde (un horario de atención o derivar a una persona).

**Límites:**

*Inventados.*

- Datos: el sistema de facturación permite consultar datos, y la cancelación se hace con una llamada que, si se repite, no cancela dos veces (es *idempotente*). El registro de motivos en el sistema de clientes (CRM) es opcional en la prueba piloto.
- Tiempo de respuesta: cada respuesta del agente en un par de segundos; la acción de cancelar tiene un tiempo máximo de espera y se puede reintentar sin riesgo.
- Reglas: pedir consentimiento, dejar registro, no retener al usuario a la fuerza, y cuidar las grabaciones y los datos personales.
- Alcance: un solo canal (chat) en la primera versión; la voz, si entra, viene después.

## Qué suelen evaluar

En un diseño con agentes como este suele pesar cómo manejás una acción que no se puede deshacer, qué herramientas le das al agente, el tono de la conversación y el registro para auditar. Además, la fuente es un compilado de terceros: mostrá cómo trabajás, no lo presentes como «así entrevista Sierra». Mirá la [plantilla](../../README.md).

## Para practicar más

### Preguntas que conviene hacer

- **¿Hay una política para intentar retener al cliente, o hay que cancelar apenas lo pide claramente?** Define si el agente puede ofrecer algo y cuántas veces, y es donde más fácil se cruza el límite legal.
- **¿Cómo se verifica que quien escribe es el dueño de la cuenta?** Cancelar la suscripción de otra persona es un error grave, así que la identificación va antes que todo.
- **¿Qué pasa si el usuario escribe «cancelá» en el primer mensaje?** Te obliga a decidir si el agente pregunta el motivo o va directo a confirmar la baja.
- **¿Quién decide qué descuentos puede ofrecer el agente?** Si el agente inventa un descuento, la empresa queda comprometida; tiene que haber una lista cerrada y un responsable.
- **¿Hay casos que el agente nunca debería atender, como un fallecimiento, un fraude o un menor de edad?** Esos van directo a una persona, y conviene listarlos desde el principio.

### Qué te pueden cambiar o repreguntar

*Inventados.*

- El usuario confirma la baja y el sistema de facturación no responde. ¿Qué hacés para no dejarlo sin respuesta y para no cancelar dos veces cuando el sistema vuelva?
- El agente ofreció un descuento que no existía. ¿Cómo lo hubieras evitado y cómo lo corregís ahora?
- El área legal pide la conversación completa de una baja de hace 60 días.

## Para profundizar

Videos que ayudan con esta consigna:

1. **[Building more effective AI agents](https://www.youtube.com/watch?v=uhJJgc-0iTQ&t=510s)** (EN, ~19 min). Anthropic. Empieza en 08:30 (`t=510s`), capítulo «The value of simple agent architectures». Flujos agénticos simples (un job, tools, un humano), cercano a un cancel de suscripción.
2. **[How to Answer Any System Design Interview (The Delivery Framework)](https://www.youtube.com/watch?v=FkLAEAcQXcc&t=90s)** (EN, ~14 min). Hello Interview. Empieza en 01:30 (`t=90s`), capítulo «Functional requirements». Bajar el flujo a requisitos funcionales y no funcionales.
3. **[FDE Mock Interview: How Would You Tackle SF Homelessness?](https://www.youtube.com/watch?v=fOLS2Hoougo&t=122s)** (EN, ~32 min). Aced (formerly Exponent). Empieza en 02:02 (`t=122s`), capítulo «Clarifying the problem scope». Mock FDE de un problema vago: los primeros minutos son solo aclarar alcance.

<details>
<summary>Pistas (no es la solución)</summary>

- La acción de cancelar modifica datos, así que exige que el usuario lo confirme con una frase clara, no con un «ok» ambiguo.
- Para no cancelar dos veces: un identificador único por cada pedido de baja (un *cancel token* por suscripción), de modo que repetir la llamada no tenga efecto.
- Pasos bien definidos: identificado → motivo → oferta opcional → confirmación → baja hecha o derivada a una persona.
- Para evaluar, casos como: «quería cancelar y el agente insistió de más», «canceló sin confirmar», «no encontró la cuenta».

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Aclarar el canal, la política de retención y los casos que van a una persona.
2. Los pasos del flujo y las herramientas: consultar el plan, cancelar y registrar en el CRM.
3. Confirmación, protección contra cancelaciones repetidas y registro de auditoría.
4. Derivación a una persona y qué pasa si la facturación no responde.
5. Evaluación y prueba piloto en chat.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado. El banco marca esta pregunta como **compilado por Aced**: sirve para practicar, no es prueba de que se pregunte así en un loop puntual.

**Fuente:** Sierra, compilado por Aced, 2026. [aced.io/guides/sierra-agent-engineer-interview](https://www.aced.io/guides/sierra-agent-engineer-interview). El loop de este repo lo menciona en el screen técnico (60 min): detectar ciclos en una planilla, o diseñar un servicio agéntico, como un flujo de cancelación de suscripción. Ver [`por-empresa.md`](../../../../entrevistas/por-empresa.md) y el [banco](../../../../entrevistas/preguntas-reales.md).

**Lo que reporta la fuente:** diseñar un servicio agéntico para un caso de uso, por ejemplo un flujo de cancelación de suscripción.

> [!NOTE]
> Aced es un sitio de prep (compilado). No trates este ejemplo como un enunciado oficial de Sierra.

</details>

---

[← Anterior: Agente de historias](02-agente-historias.md) · [Siguiente → Búsqueda semántica](../nivel-3/06-busqueda-semantica-amazon.md)
