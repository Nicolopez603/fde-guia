[fde](../../../../README.md) › [Práctica](../../../README.md) › [Case study](../../README.md) › [Nivel 3 — Avanzado](../../README.md#nivel-3) › **01. Hospital y habitaciones**

# Hospital: asignación de habitaciones

Case / decomposition de 45 min a partir de un relato de Palantir: un hospital quiere optimizar la asignación de habitaciones; te cambian los requisitos en el medio.

**Nivel 3 — Avanzado** · [Ruta de la ronda](../../README.md#nivel-3)

## Contexto del cliente

*Inventado para practicar.* Un hospital general (genérico, no un cliente de Palantir) asigna camas a mano. Hay departamentos (clínica, cirugía, UTI), urgencia (electivo vs. guardia) y médicos que solo atienden en ciertos pisos o turnos. La dirección quiere menos espera en guardia y menos «camas bloqueadas» que no se usan.

## Para entender la consigna

### Escenario, como lo ve el cliente

```mermaid
flowchart LR
  Paciente["Paciente\n(urgencia, depto)"] --> Asig["Asignación de habitaciones"]
  Medicos["Médicos y guardia"] --> Asig
  Camas["Habitaciones / camas"] --> Asig
  Ops["Operations lead"] -->|"pide optimizar"| Asig
  Ops -.->|"más tarde: un requisito nuevo"| Asig

```

### Videos

1. **[FDE Mock Interview: How Would You Tackle SF Homelessness?](https://www.youtube.com/watch?v=fOLS2Hoougo&t=815s)** (EN, ~32 min). Aced (formerly Exponent). Empieza en 13:35 (`t=815s`), capítulo «Refining strategy and challenges». Cómo ajustar la propuesta cuando aparece un giro o un pushback.
2. **[How to Answer Any System Design Interview (The Delivery Framework)](https://www.youtube.com/watch?v=FkLAEAcQXcc&t=706s)** (EN, ~14 min). Hello Interview. Empieza en 11:46 (`t=706s`), capítulo «FAQ: interruptions, staff level, the whiteboard». FAQ de Hello Interview sobre interrupciones en una ronda de diseño.
3. **[How to Answer Any System Design Interview (The Delivery Framework)](https://www.youtube.com/watch?v=FkLAEAcQXcc&t=51s)** (EN, ~14 min). Hello Interview. Empieza en 00:51 (`t=51s`), capítulo «The Delivery Framework». Estructura para no tirar el modelo cuando cambia un requisito.

## El pedido

Hacé la decomposition: aclará el problema, entidades, APIs o flujos, restricciones y un MVP. Casi sin código. Dejá tiempo para cuando te cambien un requisito (eso sí está en la fuente).

## Requisitos

*Los ejes departamento / urgencia / médicos sí están en la fuente; el detalle es inventado.*

Funcionales: asignar una habitación o cama a un paciente entrante; respetar departamento y, si aplica, el médico tratante; ver ocupación.

No funcionales: no dejar a un paciente de UTI en una cama inadecuada; poder reasignar si cambia la urgencia; un humano de admisión confirma en el piloto (el hospital viejo no da escritura automática).

## Restricciones

*Inventadas.* Datos: un export o un sistema de camas con lag; no hay API de escritura al inicio. Latencia: una sugerencia en el momento de la admisión (segundos, no un batch de la noche). Compliance: datos de salud, solo a alto nivel, sin historiales reales. Presupuesto: un servicio o un piso en el piloto.

## Preguntas que deberías hacer

- ¿Qué es una «asignación óptima» para ellos (espera, ocupación, no mover a alguien dos veces)?
- ¿Quién asigna hoy y qué no se puede violar (aislamiento, sexo, UTI)?
- ¿El sistema sugiere o escribe en el HIS?
- ¿Qué pasa con las altas del mismo día y con las camas «sucias»?
- ¿Hay traslados entre pisos?

## Qué suele evaluar el entrevistador

En Palantir, los relatos de decomp (45–60 min) piden modelar datos, APIs, restricciones y trade-offs, casi sin código, y adaptarse cuando cambian requisitos. Un candidato de Londres atribuye un rechazo, entre otras cosas, a aclarar poco. Ver [plantilla de case study](../../README.md): 10 min solo para preguntar.

## Giros y repreguntas

- **Giro que sí está en la fuente:** te cambian los requisitos a mitad de camino. Ejemplo de práctica (*el cambio concreto no está en la fuente*): ahora también hay que respetar aislamiento por infección, o IT no da escritura.
- ¿Qué pasa si se llena la UTI?
- Un médico cambia de piso a mitad del día.

## Tiempo

**45 min.** Los primeros **10 solo para preguntar.** Grabate si podés.

<details>
<summary>Pistas (no es la solución)</summary>

- Entidades: paciente, cama/habitación, departamento, médico, turno, estado de la cama.
- El MVP puede ser una sugerencia de 2–3 camas con razones, no un asignador automático.
- Cuando cambie el requisito, repetí el alcance en voz alta y qué se cae del MVP.
- No saltes a una arquitectura de microservicios en el minuto 5.

</details>

<details>
<summary>Esquema de respuesta posible (solo outline)</summary>

1. Preguntas y métrica.
2. Entidades y qué no se toca.
3. Flujo de admisión y casos borde (UTI, aislamiento, alta).
4. MVP sin escritura en el HIS.
5. Adaptar al giro; next step.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** Palantir, relato propio, 12/02/2026. Reddit r/InterviewCoderHQ (new grad): [reddit.com/r/InterviewCoderHQ/comments/1r2iu0o/…](https://www.reddit.com/r/InterviewCoderHQ/comments/1r2iu0o/palantir_new_grad_software_engineer_interview/). El banco data el prompt en 02/2026. El loop de este repo: decomposition 45–60 min, problema vago (habitaciones de hospital o cadena de suministro), te cambian los requisitos a mitad de camino. Ver [banco](../../../../entrevistas/preguntas-reales.md) y [`loops-por-empresa.md`](../../../../entrevistas/loops-por-empresa.md).

**Lo que reporta la fuente:** Un hospital quiere optimizar la asignación de habitaciones según departamento, urgencia y disponibilidad de médicos. Te cambian los requisitos en el medio. No está el enunciado oficial ni los números del hospital.

</details>

---

[← Anterior: Discovery enterprise](07-discovery-enterprise.md) · [Siguiente → Red de depósitos](02-red-depositos.md)
