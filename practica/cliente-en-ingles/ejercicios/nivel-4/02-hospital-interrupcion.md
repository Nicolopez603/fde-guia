[fde](../../../../README.md) › [Práctica](../../../README.md) › [Cliente en inglés](../../README.md) › [Nivel 4 — Nivel entrevista FDE real](../../README.md#nivel-4) › **02. Hospital con giro**

# Role-play en inglés: hospital Palantir, y te interrumpen con un requisito nuevo

El caso de habitaciones de Palantir, en formato cliente en inglés. El cambio de requisitos a mitad de caso **sí está en la fuente**; el giro concreto de esta página es inventado y está marcado.

**Nivel 4 — Nivel entrevista FDE real** · [Ruta de la ronda](../../README.md#nivel-4)

> [!NOTE]
> **Nivel 4 — Nivel entrevista FDE real.** Lo que entrena este nivel y el criterio para subir están en el [README de la ronda](../../README.md#niveles).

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

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** Palantir, relato propio, 12/02/2026, r/InterviewCoderHQ: [reddit.com/r/InterviewCoderHQ/comments/1r2iu0o/…](https://www.reddit.com/r/InterviewCoderHQ/comments/1r2iu0o/palantir_new_grad_software_engineer_interview/). El banco: un hospital quiere optimizar habitaciones según departamento, urgencia y disponibilidad de médicos; te cambian los requisitos en el medio. El case study (45 min) es [`../../case-study/ejercicios/01-hospital-habitaciones.md`](../../../case-study/ejercicios/nivel-3/01-hospital-habitaciones.md).

**Lo que reporta la fuente:** Tema del hospital + cambio de requisitos en el medio. No está el texto oficial ni el giro concreto, ni que la ronda haya sido un role-play en inglés.

> [!IMPORTANT]
> El [banco de preguntas](../../../../entrevistas/preguntas-reales.md) aclara que las fuentes reportan **el tema o un resumen**, no el texto oficial de la entrevista, salvo cuando abajo se cita entre comillas lo que sí aparece. **El resto de esta página es una consigna reconstruida / un ejemplo parecido inventado** para practicar. No afirmamos que la empresa haya pedido estos detalles.

## 2. Contexto del cliente

*Inventado.* Llamada de 20–25 min en inglés con un «operations lead» de un hospital (ficticio). Quiere asignar habitaciones mejor. A los ~20 min te interrumpe con un requisito nuevo. Grabate.

## Para entender la consigna

> [!NOTE]
> Los videos son de un **problema parecido**, no el enunciado oficial de una empresa ni de este loop. Si hay diagrama, muestra el escenario como lo ve el cliente (o un ejemplo de entrada/salida), **no la solución**.

### Escenario, como lo ve el cliente

```mermaid
sequenceDiagram
  participant O as Operations lead
  participant V as Vos
  O->>V: We need to assign rooms better
  V->>O: Discovery + modelo mínimo
  Note over O,V: giro alrededor del minuto 20
  O->>V: Nuevo requisito / restricción
  V->>O: Restate del cambio + ajuste + next step

```

### Videos

1. **[How to Answer Any System Design Interview (The Delivery Framework)](https://www.youtube.com/watch?v=FkLAEAcQXcc&t=706s)** (EN, ~14 min). Hello Interview. Empieza en 11:46 (`t=706s`), capítulo «FAQ: interruptions, staff level, the whiteboard», verificado en los capítulos del video el 27/11/2026. FAQ explícito sobre interrupciones en una ronda de diseño.
2. **[FDE Mock Interview: How Would You Tackle SF Homelessness?](https://www.youtube.com/watch?v=fOLS2Hoougo&t=815s)** (EN, ~32 min). Aced (formerly Exponent). Empieza en 13:35 (`t=815s`), capítulo «Refining strategy and challenges», verificado en los capítulos del video el 27/11/2026. Cómo ajustar la propuesta cuando hay pushback o un giro.

## 3. El pedido

En inglés: discovery, un modelo simple (entidades, restricciones), y cuando llegue el giro, incorporarlo sin empezar de cero. Plantilla: listen → restate → options → next step.

## 4. Requisitos

Antes del giro: aclarar objetivo, urgencia vs. departamento, qué datos hay. Después del giro: reformular el cambio, decir qué se mantiene y qué no, proponer un ajuste y un next step. Sin inventar un HIS real.

## 5. Restricciones

20–25 min. Inglés. Sin datos de un hospital o clínica real. Sin métricas inventadas.

## 6. Preguntas que deberías hacer

- What does a good assignment mean (empty beds, wait, clinical fit)?
- Who can override the system?
- What data do you already have, and who owns it?
- After the change: what is now non-negotiable?

## 7. Qué suele evaluar el entrevistador

La fuente: decomposición + cambio de requisitos. En esta ronda, además, si te recuperás de la interrupción en inglés sin ponerte a la defensiva.

## 8. Giros y repreguntas

- *De la fuente:* te cambian un requisito en el medio. *Inventado para el role-play:* «IT will not let a new system write to the bed board; you can only recommend.» o un piso de cobertura por especialidad. No lo presentes como el giro oficial de Palantir.

## 9. Tiempo

20–25 min. El giro, alrededor del minuto 20.

<details>
<summary>Pistas (no es la solución)</summary>

- Anotá entidades en voz alta (bed, patient, department, doctor, constraint).
- Cuando interrumpan: «Let me restate the new constraint…»
- No tires el modelo: marcá qué se vuelve recomendación vs. escritura.

</details>

<details>
<summary>Esquema de respuesta posible (solo outline)</summary>

1. Discovery y restate.
2. Modelo mínimo.
3. Giro: restate + impacto.
4. Opciones y next step.

</details>

---

[← Anterior: Banco VIP](../nivel-3/01-banco-vip.md) · [Siguiente → Cliente en inglés](../../README.md)
