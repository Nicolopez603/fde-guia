[fde](../../../../README.md) › [Práctica](../../../README.md) › [Cliente en inglés](../../README.md) › [Nivel 4 — Nivel entrevista FDE real](../../README.md#nivel-4) › **02. Hospital con giro**

# Role-play en inglés: hospital Palantir, y te interrumpen con un requisito nuevo

El caso de habitaciones de Palantir, en formato cliente en inglés. El cambio de requisitos a mitad de caso **sí está en la fuente**; el giro concreto de esta página es inventado y está marcado.

**Nivel 4 — Nivel entrevista FDE real** · [Ruta de la ronda](../../README.md#nivel-4)

## Contexto del cliente

*Inventado.* Llamada de 20–25 min en inglés con un «operations lead» de un hospital (ficticio). Quiere asignar habitaciones mejor. A los ~20 min te interrumpe con un requisito nuevo. Grabate.

## Para entender la consigna

### Escenario, como lo ve el cliente

```mermaid
sequenceDiagram
  participant O as Operations lead
  participant V as Vos
  O->>V: We need to assign rooms better
  V->>O: Discovery + modelo mínimo
  Note over O,V: giro alrededor del minuto 20
  O->>V: Nuevo requisito / restricción
  V->>O: Restate del cambio + ajuste + próximo paso

```

### Videos

1. **[How to Answer Any System Design Interview (The Delivery Framework)](https://www.youtube.com/watch?v=FkLAEAcQXcc&t=706s)** (EN, ~14 min). Hello Interview. Empieza en 11:46 (`t=706s`), capítulo «FAQ: interruptions, staff level, the whiteboard». FAQ explícito sobre interrupciones en una ronda de diseño.
2. **[FDE Mock Interview: How Would You Tackle SF Homelessness?](https://www.youtube.com/watch?v=fOLS2Hoougo&t=815s)** (EN, ~32 min). Aced (formerly Exponent). Empieza en 13:35 (`t=815s`), capítulo «Refining strategy and challenges». Cómo ajustar la propuesta cuando hay pushback o un giro.

## El pedido

En inglés: discovery, un modelo simple (entidades, restricciones), y cuando llegue el giro, incorporarlo sin empezar de cero. Plantilla: listen → restate → options → próximo paso.

## Requisitos

Antes del giro: aclarar objetivo, urgencia vs. departamento, qué datos hay. Después del giro: reformular el cambio, decir qué se mantiene y qué no, proponer un ajuste y un próximo paso. Sin inventar un HIS real.

## Restricciones

20–25 min. Inglés. Sin datos de un hospital o clínica real. Sin métricas inventadas.

## Preguntas que deberías hacer

- What does a good assignment mean (empty beds, wait, clinical fit)?
- Who can override the system?
- What data do you already have, and who owns it?
- After the change: what is now non-negotiable?

## Qué suele evaluar el entrevistador

La fuente: decomposición + cambio de requisitos. En esta ronda, además, si te recuperás de la interrupción en inglés sin ponerte a la defensiva.

## Giros y repreguntas

- *De la fuente:* te cambian un requisito en el medio. *Inventado para el role-play:* «IT will not let a new system write to the bed board; you can only recommend.» o un piso de cobertura por especialidad. No lo presentes como el giro oficial de Palantir.

## Tiempo

20–25 min. El giro, alrededor del minuto 20.

<details>
<summary>Pistas (no es la solución)</summary>

- Anotá entidades en voz alta (bed, patient, department, doctor, constraint).
- Cuando interrumpan: «Let me restate the new constraint…»
- No tires el modelo: marcá qué se vuelve recomendación vs. escritura.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Discovery y restate.
2. Modelo mínimo.
3. Giro: restate + impacto.
4. Opciones y próximo paso.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** Palantir, relato propio, 12/02/2026, r/InterviewCoderHQ: [reddit.com/r/InterviewCoderHQ/comments/1r2iu0o/…](https://www.reddit.com/r/InterviewCoderHQ/comments/1r2iu0o/palantir_new_grad_software_engineer_interview/). El banco: un hospital quiere optimizar habitaciones según departamento, urgencia y disponibilidad de médicos; te cambian los requisitos en el medio. El case study (45 min) es [`../../case-study/ejercicios/01-hospital-habitaciones.md`](../../../case-study/ejercicios/nivel-3/01-hospital-habitaciones.md).

**Lo que reporta la fuente:** Tema del hospital + cambio de requisitos en el medio. No está el texto oficial ni el giro concreto, ni que la ronda haya sido un role-play en inglés.

</details>

---

[← Anterior: Banco VIP](../nivel-3/01-banco-vip.md) · [Siguiente → Cliente en inglés](../../README.md)
