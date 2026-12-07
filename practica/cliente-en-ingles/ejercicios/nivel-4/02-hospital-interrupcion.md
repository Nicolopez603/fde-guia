[fde](../../../../README.md) › [Práctica](../../../README.md) › [Cliente en inglés](../../README.md) › [Nivel 4 — Nivel entrevista FDE real](../../README.md#nivel-4) › **02. Hospital con giro**

# Role-play en inglés: hospital Palantir, y te interrumpen con un requisito nuevo

El caso de asignación de habitaciones de Palantir, practicado como conversación con un cliente en inglés. Que el cliente cambie los requisitos a mitad del caso **sí está en la fuente**; el cambio concreto de esta página es inventado y está marcado.

## La situación

*Inventado.* Es una llamada de 20 a 25 minutos, en inglés, con la persona a cargo de operaciones (*operations lead*) de un hospital ficticio. Quiere asignar mejor las habitaciones. Alrededor del minuto 20 te interrumpe con un requisito nuevo. Grabate.

### Cómo lo ve el cliente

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

## Qué tenés que hacer

En inglés: hacé preguntas para entender el problema, armá un modelo simple (las piezas principales y las reglas que no se pueden romper) y, cuando llegue el cambio, sumalo sin empezar de cero. Seguí la plantilla: escuchar → reformular → opciones → siguiente paso.

**Tiempo:** 20 a 25 minutos. El cambio llega alrededor del minuto 20.

## Qué tiene que incluir

**Antes del cambio:** aclarar el objetivo, si importa más la urgencia del paciente o el departamento que le corresponde, y qué datos tienen.

**Después del cambio:** repetir con tus palabras el cambio, decir qué se mantiene y qué no, proponer un ajuste y un siguiente paso. No inventes el sistema de información del hospital (su *HIS*) como si fuera real.

**Límites:** 20 a 25 minutos, en inglés. Sin datos de un hospital o clínica real, y sin números inventados.

## Qué suelen evaluar

Según la fuente: partir el problema en partes y manejar un cambio de requisitos. En esta ronda se suma si te recuperás de la interrupción en inglés sin ponerte a la defensiva.

## Para practicar más

### Preguntas que conviene hacer

Las preguntas van en inglés, porque la conversación es en inglés.

- **«What does a good assignment mean: empty beds, wait time, clinical fit?»** (¿Qué es una buena asignación: menos camas vacías, menos espera, o que el paciente quede en el área médica que le corresponde?) Son objetivos que a veces chocan, y tenés que saber cuál manda.
- **«Who can override the system?»** (¿Quién puede pasar por encima de lo que diga el sistema?) En un hospital siempre hay alguien que decide en última instancia, y tu modelo tiene que dejarle ese lugar.
- **«What data do you already have, and who owns it?»** (¿Qué datos tienen hoy, y quién es responsable de ellos?) Te dice qué podés usar desde el primer día y a quién le tenés que pedir permiso.
- **«After the change: what is now non-negotiable?»** (Después del cambio, ¿qué es ahora lo que no se puede negociar?) Te ayuda a reorganizar el modelo alrededor de la regla nueva, sin tirarlo.

### Qué te pueden cambiar o repreguntar

- *De la fuente:* te cambian un requisito en el medio del caso.
- *Inventado para esta práctica:* «IT will not let a new system write to the bed board; you can only recommend» (sistemas no va a dejar que un sistema nuevo modifique el tablero de camas; solo podés recomendar), o un mínimo de camas reservadas por especialidad. No lo presentes como el cambio oficial de Palantir.

## Para profundizar

Videos que ayudan con esta consigna:

1. **[How to Answer Any System Design Interview (The Delivery Framework)](https://www.youtube.com/watch?v=FkLAEAcQXcc&t=706s)** (EN, ~14 min). Hello Interview. Empieza en 11:46 (`t=706s`), capítulo «FAQ: interruptions, staff level, the whiteboard». FAQ explícito sobre interrupciones en una ronda de diseño.
2. **[FDE Mock Interview: How Would You Tackle SF Homelessness?](https://www.youtube.com/watch?v=fOLS2Hoougo&t=815s)** (EN, ~32 min). Aced (formerly Exponent). Empieza en 13:35 (`t=815s`), capítulo «Refining strategy and challenges». Cómo ajustar la propuesta cuando hay pushback o un giro.

<details>
<summary>Pistas (no es la solución)</summary>

- Nombrá las piezas en voz alta: cama (*bed*), paciente (*patient*), departamento (*department*), médico (*doctor*) y restricción (*constraint*).
- Cuando te interrumpan: «Let me restate the new constraint…» (déjeme repetir la restricción nueva…).
- No tires el modelo: marcá qué pasa a ser una recomendación y qué sigue siendo una modificación directa.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Preguntas para entender y repetir lo que entendiste.
2. Un modelo mínimo.
3. El cambio: repetirlo con tus palabras y decir qué impacto tiene.
4. Opciones y siguiente paso.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** Palantir, relato propio, 12/02/2026, r/InterviewCoderHQ: [reddit.com/r/InterviewCoderHQ/comments/1r2iu0o/…](https://www.reddit.com/r/InterviewCoderHQ/comments/1r2iu0o/palantir_new_grad_software_engineer_interview/). El banco: un hospital quiere optimizar habitaciones según departamento, urgencia y disponibilidad de médicos; te cambian los requisitos en el medio. El case study (45 min) es [`../../case-study/ejercicios/01-hospital-habitaciones.md`](../../../case-study/ejercicios/nivel-3/01-hospital-habitaciones.md).

**Lo que reporta la fuente:** Tema del hospital + cambio de requisitos en el medio. No está el texto oficial ni el giro concreto, ni que la ronda haya sido un role-play en inglés.

</details>

---

[← Anterior: Banco VIP](../nivel-3/01-banco-vip.md) · [Siguiente → Cliente en inglés](../../README.md)
