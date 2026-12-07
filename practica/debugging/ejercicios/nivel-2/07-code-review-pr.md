[fde](../../../../README.md) › [Práctica](../../../README.md) › [Debugging](../../README.md) › [Nivel 2 — Intermedio](../../README.md#nivel-2) › **07. Code review**

# Code review de un PR con un bug sutil

Práctica de review, en el formato que un comentario asocia a OpenAI (code review) y que Silver describe en su guía de take-homes. No hay un PR oficial.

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

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** OpenAI: comentario en Reddit, 12/04/2026, r/csMajors, code review y dos heaps: [reddit.com/r/csMajors/comments/1sjubsj/…](https://www.reddit.com/r/csMajors/comments/1sjubsj/openai_forward_deployed_engineer/). Silver: [Code reviewing](https://docs.silver.dev/interview-ready/takehomes/code-reviewing). El README de esta ronda mezcla ambos formatos.

**Lo que reporta la fuente:** Problemas estilo code review (comentario de OpenAI, 04/2026). Silver publica una guía de cómo se evalúa un review. No hay un enunciado de un PR de OpenAI.

> [!IMPORTANT]
> El [banco de preguntas](../../../../entrevistas/preguntas-reales.md) aclara que las fuentes reportan **el tema o un resumen**, no el texto oficial de la entrevista, salvo cuando abajo se cita entre comillas lo que sí aparece. **El resto de esta página es una consigna reconstruida / un ejemplo parecido inventado** para practicar. No afirmamos que la empresa haya pedido estos detalles.

## 2. Contexto del cliente

*Inventado.* Te pasan un PR corto (un tool de un agente que no valida el input, un off-by-one, o una race). Tenés que comentar como en un review, no reescribir todo.

## Para entender la consigna

> [!NOTE]
> Los videos son de un **problema parecido**, no el enunciado oficial de una empresa ni de este loop. Si hay diagrama, muestra el escenario como lo ve el cliente (o un ejemplo de entrada/salida), **no la solución**.

### Escenario, como lo ve el cliente

```mermaid
flowchart LR
  Autor["Autor del PR"] --> PR["PR corto\n(tool o función)"]
  PR --> Reviewer["Vos, en review"]
  Tests["Tests existentes\no su ausencia"] --> Reviewer
  Reviewer -->|"comentarios por severidad"| Autor

```

### Videos

1. **[AI Coding Mock Interview (with Senior FAANG Engineer)](https://www.youtube.com/watch?v=ZE_YEn-okfk&t=1536s)** (EN, ~36 min). Aced (formerly Exponent). Empieza en 25:36 (`t=1536s`), capítulo «Interview debrief», verificado en los capítulos del video el 27/11/2026. Cómo se comenta un enfoque y qué se pide mejorar, cercano a un review (no es un PR formal).
2. **[AI Coding Mock Interview (with Senior FAANG Engineer)](https://www.youtube.com/watch?v=ZE_YEn-okfk&t=1261s)** (EN, ~36 min). Aced (formerly Exponent). Empieza en 21:01 (`t=1261s`), capítulo «Error handling», verificado en los capítulos del video el 27/11/2026. Hallazgos de error handling, un tipo de comentario de alto impacto en un review.

## 3. El pedido

Hacé el review: qué está mal, qué riesgo hay, qué test falta, y qué cambiarías. Priorizá hallazgos. No es un nitpick de estilo por 20 minutos.

## 4. Requisitos

Al menos un bug real o un riesgo; un comentario accionable; un test que propondrías. Sé explícito si algo te parece bien.

## 5. Restricciones

20–40 min. Un PR de pocas decenas de líneas. Sin secretos.

## 6. Preguntas que deberías hacer

- ¿El criterio es encontrar el bug, o también el diseño?
- ¿Puedo correr los tests?

## 7. Qué suele evaluar el entrevistador

Un review en FDE mira si ves el fallo que llega a producción (validación, bordes, un tool sin guardrail). Ver [plantilla](../../README.md) y la guía de Silver.

## 8. Giros y repreguntas

- El autor dice que «el modelo ya valida». ¿Qué respondés?
- Hay un problema de concurrencia además del off-by-one.

## 9. Tiempo

20–40 min.

<details>
<summary>Pistas (no es la solución)</summary>

- Leé primero el test (o su ausencia) y la firma pública.
- Un tool de agente que no valida input es un hallazgo de alto impacto.
- Ordená los comentarios por severidad.

</details>

<details>
<summary>Esquema de respuesta posible (solo outline)</summary>

1. Qué hace el PR en una frase.
2. Hallazgos por severidad.
3. Test que falta.
4. Qué aprobarías con cambios.

</details>

---

[← Anterior: Notebook Python](03-notebook-anthropic.md) · [Siguiente → Issue propio](08-issue-propio.md)
