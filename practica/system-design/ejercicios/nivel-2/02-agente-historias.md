[fde](../../../../README.md) › [Práctica](../../../README.md) › [System design](../../README.md) › [Nivel 2 — Intermedio](../../README.md#nivel-2) › **02. Agente de historias**

# Agente de escritura creativa de historias

Práctica de system design (45–60 min) a partir de un relato de Google FDE: «¿Cómo diseñarías un agente de escritura creativa de historias?»

**Nivel 2 — Intermedio** · [Ruta de la ronda](../../README.md#nivel-2)

> [!NOTE]
> **Nivel 2 — Intermedio.** Lo que entrena este nivel y el criterio para subir están en el [README de la ronda](../../README.md#niveles).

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

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado. La pregunta en forma de pregunta es la que reporta el banco; no es un enunciado oficial.

**Fuente:** Google, Reddit, relato propio, 17/04/2026. [r/interviews](https://www.reddit.com/r/interviews/comments/1snwhi7/just_intervieweed_for_the_forward_deployed/). El banco lo resume en 04/2026. Ver también [`loops-por-empresa.md`](../../../../entrevistas/loops-por-empresa.md) y el [banco](../../../../entrevistas/preguntas-reales.md).

**Lo que reporta la fuente:** «¿Cómo diseñarías un agente de escritura creativa de historias?»

> [!IMPORTANT]
> El [banco de preguntas](../../../../entrevistas/preguntas-reales.md) aclara que las fuentes reportan **el tema o un resumen**, no el texto oficial de la entrevista. Abajo se cita exactamente lo que sí está en la fuente. **El resto de esta página es una consigna reconstruida / un ejemplo parecido inventado** para que puedas practicar. No afirmamos que la empresa haya pedido estos detalles.

## 2. Contexto del cliente

*Inventado para practicar.*

Un estudio chico de contenido (no es un producto de Google) quiere un agente que, a partir de un brief de un editor, arme un borrador de historia corta (personajes, arco, escenas) y lo itere con comentarios. El editor no es ingeniero. Les importa no plagiar, no alucinar hechos si la historia es «sobre un hecho real» y poder volver a una versión anterior.

## Para entender la consigna

> [!NOTE]
> Los videos son de un **problema parecido**, no el enunciado oficial de una empresa ni de este loop. Si hay diagrama, muestra el escenario como lo ve el cliente (o un ejemplo de entrada/salida), **no la solución**.

### Escenario, como lo ve el cliente

```mermaid
flowchart LR
  Writer["Usuario escritor"] -->|"consigna, tono, límites"| Ag["Agente de historias\n(a diseñar)"]
  Ag -->|"borrador"| Writer
  Writer -->|"edita o pide otro giro"| Ag
  Policy["Límites de contenido"] -.-> Ag

```

### Videos

1. **[How We Build Effective Agents: Barry Zhang, Anthropic](https://www.youtube.com/watch?v=D7_ipDqhtwk&t=151s)** (EN, ~15 min). AI Engineer. Empieza en 02:31 (`t=151s`), capítulo «When to build an agent», verificado en los capítulos del video el 27/11/2026. Cuándo tiene sentido un agente frente a un workflow más simple. El caso del video no es un escritor de historias.
2. **[Building more effective AI agents](https://www.youtube.com/watch?v=uhJJgc-0iTQ&t=510s)** (EN, ~19 min). Anthropic. Empieza en 08:30 (`t=510s`), capítulo «The value of simple agent architectures», verificado en los capítulos del video el 27/11/2026. Por qué Anthropic recomienda arrancar con arquitecturas simples.
3. **[How to Answer Any System Design Interview (The Delivery Framework)](https://www.youtube.com/watch?v=FkLAEAcQXcc&t=90s)** (EN, ~14 min). Hello Interview. Empieza en 01:30 (`t=90s`), capítulo «Functional requirements», verificado en los capítulos del video el 27/11/2026. Cómo bajar un pedido vago a requisitos funcionales, útil en un agente creativo.

## 3. El pedido

Diseñá el agente y el sistema alrededor. Partí de la pregunta de la fuente y aclará alcance: ¿un one-shot que escribe un cuento, o un flujo con tools (búsqueda, memoria del canon, control de consistencia) y un humano que aprueba?

## 4. Requisitos

*Inventados para el ejercicio, salvo el pedido de «diseñar un agente de escritura creativa de historias».*

Funcionales: tomar un brief (género, tono, largo, restricciones); proponer un outline y después un borrador; aceptar comentarios del editor y reescribir sin perder el canon; opcionalmente consultar una base de «biblia» del mundo (nombres, reglas).

No funcionales: consistencia entre escenas; poder explicar por qué un personaje hizo X (citar el brief o la biblia); latencia aceptable para un borrador de ~1.500 palabras; costo acotado por historia; no entrenar sobre textos que el cliente no puede usar.

## 5. Restricciones

*Inventadas.*

- Datos: la biblia del mundo es un conjunto de docs; no hay un knowledge graph listo.
- Latencia: un outline en menos de 20 s; el borrador puede ir en streaming.
- Compliance: si el brief pide «basado en una persona real», no inventar datos biográficos; filtro de contenido.
- Presupuesto: un editor, no 10.000 usuarios concurrentes el día uno. El diseño a escala se puede discutir después, si preguntan.

## 6. Preguntas que deberías hacer

- ¿Es un copiloto del editor o un generador que publica solo?
- ¿Hay canon previo (saga, personajes fijos) o cada historia arranca de cero?
- ¿Cómo miden «buena»? (el editor acepta el outline; lectura de prueba; no hay métrica todavía)
- ¿Hay tools (búsqueda, imágenes, TTS) o solo texto?
- ¿Qué está prohibido (plagio, temas, datos de personas reales)?

## 7. Qué suele evaluar el entrevistador

En el loop de Google FDE de este repo esta ronda es de sistemas agénticos (~1 h): no solo el prompt, también orquestación, estado, fallas y el rol del humano. No hay rúbrica oficial en el repo. Sirve la [plantilla de la ronda](../../README.md): aclarar, MVP, componentes, riesgos, evals, rollout.

## 8. Giros y repreguntas

*Inventados para practicar, no reportados en esa fuente.*

- El agente contradice un hecho de la biblia en el capítulo 3. ¿Cómo lo detectás y cómo lo corregís sin reescribir todo?
- El editor quiere «que sea tan bueno como un autor humano, 100%». ¿Qué le decís y qué métrica ofrecés?
- Hay que escalar a 50 editores y a historias de novela. ¿Qué se rompe (contexto, costo, consistencia)?

## 9. Tiempo

45–60 min. Los primeros 8–10 min, solo para preguntar.

<details>
<summary>Pistas (no es la solución)</summary>

- Un pipeline (brief → outline → escenas → borrador → revisión) suele ser más fácil de evalar que un solo megaprompt.
- Guardá el canon en un store consultable (retrieval), no solo en el contexto.
- Evals: consistencia de nombres, respeto del brief, «no inventó un hecho», preferencia del editor en un set chico.
- El humano aprueba el outline antes de gastar el borrador largo.

</details>

<details>
<summary>Esquema de respuesta posible (solo outline)</summary>

1. Aclarar: copiloto, no publicación automática; métrica = outline aceptado + menos idas y vueltas.
2. MVP: brief + outline + un capítulo, con comentarios.
3. Componentes: orquestador, tool de biblia (retrieval), memoria de la sesión, versionado de borradores, UI mínima del editor.
4. Calidad: checklist de consistencia, cita de pasajes de la biblia, evals de regresión.
5. Riesgos: alucinación, costo, sesgo, plagio.
6. Rollout: un editor, un género, después más largo y más usuarios.

</details>

---

[← Anterior: Deduplication store](07-deduplication-store.md) · [Siguiente → Cancelación de suscripción](08-cancelacion-suscripcion.md)
