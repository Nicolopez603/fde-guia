[fde](../../../../README.md) › [Práctica](../../../README.md) › [Case study](../../README.md) › [Nivel 3 — Avanzado](../../README.md#nivel-3) › **01. Hospital y habitaciones**

# Hospital: asignación de habitaciones

Un caso de 45 minutos a partir de un relato de Palantir: un hospital quiere organizar mejor qué paciente va a qué habitación, y en medio de la entrevista te cambian los requisitos.

## La situación

*Inventado para practicar.* Un hospital general (genérico, no un cliente de Palantir) asigna las camas a mano. Hay distintos servicios (clínica, cirugía, terapia intensiva), pacientes con distinta urgencia (operaciones programadas y guardia) y médicos que solo atienden en ciertos pisos o turnos. La dirección quiere que la gente espere menos en la guardia y que haya menos camas reservadas que nadie usa.

### Cómo lo ve el cliente

```mermaid
flowchart LR
  Paciente["Paciente\n(urgencia, depto)"] --> Asig["Asignación de habitaciones"]
  Medicos["Médicos y guardia"] --> Asig
  Camas["Habitaciones / camas"] --> Asig
  Ops["Operations lead"] -->|"pide optimizar"| Asig
  Ops -.->|"más tarde: un requisito nuevo"| Asig

```

## Qué tenés que hacer

Partí el problema en piezas (la *decomposition*): aclará cuál es el problema, qué datos hay, qué operaciones o pasos necesita el sistema, qué reglas no se pueden romper y cuál sería una primera versión. Casi sin escribir código.

Guardá tiempo para el momento en que te cambien un requisito: eso sí aparece en el relato.

**Tiempo:** 45 minutos. Los primeros 10, solo para preguntar. Si podés, grabate.

## Qué tiene que incluir

*Que influyan el servicio, la urgencia y los médicos sí sale del relato; el resto del detalle es inventado.*

**Lo que el sistema tiene que hacer:**

- Asignar una cama a cada paciente que entra.
- Respetar el servicio y, si corresponde, al médico que lo atiende.
- Mostrar qué camas están ocupadas.

**Condiciones que tiene que cumplir:**

- Un paciente de terapia intensiva nunca puede quedar en una cama que no corresponde.
- Si cambia la urgencia, se tiene que poder reasignar.
- En la prueba, una persona de admisión confirma cada asignación, porque el sistema viejo del hospital no permite que otro programa escriba en él.

**Límites** (*inventados*): los datos salen de un archivo exportado o de un sistema de camas que se actualiza con retraso, y al principio no se puede escribir en él. La sugerencia tiene que aparecer en el momento de la admisión (en segundos, no en un proceso de la noche). Son datos de salud: trabajá solo a alto nivel, sin historias clínicas reales. Para la prueba, un servicio o un piso.

## Qué suelen evaluar

En los relatos de Palantir, esta ronda (45 a 60 minutos) pide modelar datos, operaciones, reglas y decisiones con sus costos y beneficios, casi sin código, y adaptarse cuando cambian los requisitos. Un candidato de Londres cree que lo rechazaron, entre otras cosas, por aclarar poco el problema. Ver la [guía de la ronda](../../README.md): los primeros 10 minutos, solo preguntas.

## Para practicar más

### Preguntas que conviene hacer

- **¿Qué es una «buena asignación» para ellos?** Puede ser menos espera, más camas usadas o no mover a un paciente dos veces. Sin saber esto no podés decidir nada.
- **¿Quién asigna hoy y qué reglas no se pueden romper?** Por ejemplo, aislamiento por infecciones, separar por sexo o reservar camas de terapia intensiva.
- **¿El sistema solo sugiere o también escribe en el sistema del hospital?** Escribir directo es mucho más riesgoso y suele requerir permisos que al principio no hay.
- **¿Qué pasa con los pacientes que se van ese mismo día y con las camas que todavía no se limpiaron?** Son camas que parecen libres y no lo están.
- **¿Hay traslados entre pisos?** Cambian cuántas camas tenés disponibles en cada momento.

### Qué te pueden cambiar o repreguntar

- **El cambio que sí aparece en el relato:** te cambian los requisitos a mitad de camino. Un ejemplo para practicar (*el cambio concreto no está en el relato*): ahora también hay que respetar el aislamiento por infección, o sistemas dice que no te va a dejar escribir en su sistema.
- ¿Qué pasa si se llena terapia intensiva?
- Un médico cambia de piso a mitad del día.

## Para profundizar

Videos que ayudan con esta consigna:

1. **[FDE Mock Interview: How Would You Tackle SF Homelessness?](https://www.youtube.com/watch?v=fOLS2Hoougo&t=815s)** (EN, ~32 min). Aced (formerly Exponent). Empieza en 13:35 (`t=815s`), capítulo «Refining strategy and challenges». Cómo ajustar la propuesta cuando aparece un giro o un pushback.
2. **[How to Answer Any System Design Interview (The Delivery Framework)](https://www.youtube.com/watch?v=FkLAEAcQXcc&t=706s)** (EN, ~14 min). Hello Interview. Empieza en 11:46 (`t=706s`), capítulo «FAQ: interruptions, staff level, the whiteboard». FAQ de Hello Interview sobre interrupciones en una ronda de diseño.
3. **[How to Answer Any System Design Interview (The Delivery Framework)](https://www.youtube.com/watch?v=FkLAEAcQXcc&t=51s)** (EN, ~14 min). Hello Interview. Empieza en 00:51 (`t=51s`), capítulo «The Delivery Framework». Estructura para no tirar el modelo cuando cambia un requisito.

<details>
<summary>Pistas (no es la solución)</summary>

- Piezas del modelo: paciente, cama o habitación, servicio, médico, turno, estado de la cama.
- La primera versión puede sugerir 2 o 3 camas con el motivo de cada una, sin asignar sola.
- Cuando te cambien el requisito, repetí en voz alta qué vas a resolver y qué deja de entrar en la primera versión.
- No te pongas a dibujar una arquitectura compleja en el minuto 5.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Preguntas y cómo se va a medir el éxito.
2. Piezas del modelo y qué no se puede tocar.
3. El paso a paso de una admisión y los casos difíciles (terapia intensiva, aislamiento, altas).
4. Primera versión, sin escribir en el sistema del hospital.
5. Cómo adaptás todo al cambio de requisito, y el próximo paso.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** Palantir, relato propio, 12/02/2026. Reddit r/InterviewCoderHQ (new grad): [reddit.com/r/InterviewCoderHQ/comments/1r2iu0o/…](https://www.reddit.com/r/InterviewCoderHQ/comments/1r2iu0o/palantir_new_grad_software_engineer_interview/). El banco data el prompt en 02/2026. El loop de este repo: decomposition 45–60 min, problema vago (habitaciones de hospital o cadena de suministro), te cambian los requisitos a mitad de camino. Ver [banco](../../../../entrevistas/preguntas-reales.md) y [`por-empresa.md`](../../../../entrevistas/por-empresa.md).

**Lo que reporta la fuente:** Un hospital quiere optimizar la asignación de habitaciones según departamento, urgencia y disponibilidad de médicos. Te cambian los requisitos en el medio. No está el enunciado oficial ni los números del hospital.

</details>

---

[← Anterior: Discovery enterprise](07-discovery-enterprise.md) · [Siguiente → Red de depósitos](02-red-depositos.md)
