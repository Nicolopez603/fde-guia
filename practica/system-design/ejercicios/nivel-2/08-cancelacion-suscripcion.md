[fde](../../../../README.md) › [Práctica](../../../README.md) › [System design](../../README.md) › [Nivel 2 — Intermedio](../../README.md#nivel-2) › **08. Cancelación de suscripción**

# Servicio agéntico para cancelar una suscripción

Práctica de system design (45–60 min) a partir de un ejemplo que Aced asocia a Sierra: diseñar un servicio agéntico, por ejemplo un flujo de cancelación de suscripción.

**Nivel 2 — Intermedio** · [Ruta de la ronda](../../README.md#nivel-2)

## Contexto del cliente

*Inventado para practicar.*

Una app de suscripción mensual (genérica) quiere un agente de voz o chat que atienda «quiero cancelar», entienda el motivo, ofrezca una alternativa si aplica (pausa, downgrade) y, si el usuario confirma, ejecute la baja. Hoy vive en un call center con un script. Legal exige que cancelar no sea más difícil que suscribirse, y que quede constancia de lo que se dijo.

## Para entender la consigna

### Escenario, como lo ve el cliente

```mermaid
flowchart LR
  Cliente["Cliente"] -->|"quiero cancelar"| Ag["Servicio agéntico\n(a diseñar)"]
  Ag -->|"consulta estado"| Billing["Facturación / suscripción"]
  Ag -->|"pedido de cancelación"| Billing
  Ag -->|"confirmación o siguiente paso"| Cliente
  Humano["Humano de soporte"] -.->|"si hace falta"| Ag

```

### Videos

1. **[Building more effective AI agents](https://www.youtube.com/watch?v=uhJJgc-0iTQ&t=510s)** (EN, ~19 min). Anthropic. Empieza en 08:30 (`t=510s`), capítulo «The value of simple agent architectures». Flujos agénticos simples (un job, tools, un humano), cercano a un cancel de suscripción.
2. **[How to Answer Any System Design Interview (The Delivery Framework)](https://www.youtube.com/watch?v=FkLAEAcQXcc&t=90s)** (EN, ~14 min). Hello Interview. Empieza en 01:30 (`t=90s`), capítulo «Functional requirements». Bajar el flujo a requisitos funcionales y no funcionales.
3. **[FDE Mock Interview: How Would You Tackle SF Homelessness?](https://www.youtube.com/watch?v=fOLS2Hoougo&t=122s)** (EN, ~32 min). Aced (formerly Exponent). Empieza en 02:02 (`t=122s`), capítulo «Clarifying the problem scope». Mock FDE de un problema vago: los primeros minutos son solo aclarar alcance.

## El pedido

Diseñá el servicio agéntico. Aclará canales (chat, voz), qué tools tiene (consultar plan, aplicar un descuento, cancelar, abrir un ticket) y dónde entra un humano. El ejemplo de cancelación sí está en la fuente de prep; los detalles del flujo no.

## Requisitos

*Inventados, sobre ese ejemplo.*

Funcionales: identificar al usuario; confirmar el plan; registrar el motivo; ofrecer como máximo un camino de retención (si la política lo permite); cancelar con confirmación explícita; mandar un comprobante; esescalar a un humano si hay cobro disputado o el usuario está enojado.

No funcionales: no cancelar sin confirmación; no «esconder» el botón o la tool de baja; audit trail de la conversación y de las tools; latencia de conversación aceptable; horario o fallback si el billing está caído.

## Restricciones

*Inventadas.*

- Datos: el billing tiene API de lectura; la cancelación es un endpoint idempotente. El CRM de motivos es opcional en el piloto.
- Latencia: cada turno del agente en un par de segundos; la tool de cancelar, con timeout y reintento seguro (idempotencia).
- Compliance: consentimiento, registro, no retener a la fuerza; cuidado con grabaciones y PII.
- Presupuesto: un canal (chat) en el MVP; la voz, si entra, después.

## Preguntas que deberías hacer

- ¿Hay política de retención o hay que cancelar en el primer pedido claro?
- ¿La identidad cómo se verifica?
- ¿Qué pasa si el usuario dice «cancelá» en el primer mensaje?
- ¿Quién es dueño de la política de descuentos que el agente puede ofrecer?
- ¿Hay casos que nunca maneja el agente (fallecimiento, fraude, menor)?

## Qué suele evaluar el entrevistador

En un diseño agéntico de este tipo suele pesar el manejo de un flujo irreversible, las tools, el tono y el rastro de auditoría. Acá, además, la fuente es un compilado: demostrá el oficio, no «así entrevista Sierra». Ver la [plantilla](../../README.md).

## Giros y repreguntas

*Inventados.*

- El usuario confirma la baja y el billing está caído. ¿Qué hacés para no dejarlo colgado ni cancelar dos veces después?
- El agente ofreció un descuento que no existía. ¿Cómo lo evités y cómo lo corregís?
- Legal pide la transcripción de una baja de hace 60 días.

## Tiempo

45–60 min (el loop menciona un screen de 60 min que a veces es este diseño). Los primeros 8–10 min, solo para preguntar.

<details>
<summary>Pistas (no es la solución)</summary>

- La tool de cancelar es write y pide confirmación explícita en una frase del usuario, no un «ok» ambiguo.
- Idempotencia: un cancel_token por suscripción.
- Estados claros: identificado → motivo → oferta opcional → confirmación → ejecutado o escalado.
- Evals: «dijo que quería cancelar y el agente lo retuvo de más», «canceló sin confirmar», «no encontró la cuenta».

</details>

<details>
<summary>Esquema de respuesta posible (solo outline)</summary>

1. Aclarar canal, política de retención y casos de escalamiento.
2. Flujo de estados y tools (read plan, write cancel, write CRM).
3. Confirmación, idempotencia, audit trail.
4. Fallback humano y billing caído.
5. Evals y piloto en chat.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado. El banco marca esta pregunta como **compilado por Aced**: sirve para practicar, no es prueba de que se pregunte así en un loop puntual.

**Fuente:** Sierra, compilado por Aced, 2026. [aced.io/guides/sierra-agent-engineer-interview](https://www.aced.io/guides/sierra-agent-engineer-interview). El loop de este repo lo menciona en el screen técnico (60 min): detectar ciclos en una planilla, o diseñar un servicio agéntico, como un flujo de cancelación de suscripción. Ver [`loops-por-empresa.md`](../../../../entrevistas/loops-por-empresa.md) y el [banco](../../../../entrevistas/preguntas-reales.md).

**Lo que reporta la fuente:** diseñar un servicio agéntico para un caso de uso, por ejemplo un flujo de cancelación de suscripción.

> [!NOTE]
> Aced es un sitio de prep (compilado). No trates este ejemplo como un enunciado oficial de Sierra.

</details>

---

[← Anterior: Agente de historias](02-agente-historias.md) · [Siguiente → Búsqueda semántica](../nivel-3/06-busqueda-semantica-amazon.md)
