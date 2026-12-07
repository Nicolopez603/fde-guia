[fde](../../../../README.md) › [Práctica](../../../README.md) › [Debugging](../../README.md) › [Nivel 2 — Intermedio](../../README.md#nivel-2) › **07. Code review**

# Code review de un PR con un bug sutil

Práctica de review, en el formato que un comentario asocia a OpenAI (code review) y que Se suelen describir en su guía de take-homes. No hay un PR oficial.

**Nivel 2 — Intermedio** · [Ruta de la ronda](../../README.md#nivel-2)

## Contexto del cliente

*Inventado.* Te pasan un PR corto (un tool de un agente que no valida el input, un off-by-one, o una race). Tenés que comentar como en un review, no reescribir todo.

## Para entender la consigna

### Escenario, como lo ve el cliente

```mermaid
flowchart LR
  Autor["Autor del PR"] --> PR["PR corto\n(tool o función)"]
  PR --> Reviewer["Vos, en review"]
  Tests["Tests existentes\no su ausencia"] --> Reviewer
  Reviewer -->|"comentarios por severidad"| Autor

```

### Videos

1. **[AI Coding Mock Interview (with Senior FAANG Engineer)](https://www.youtube.com/watch?v=ZE_YEn-okfk&t=1536s)** (EN, ~36 min). Aced (formerly Exponent). Empieza en 25:36 (`t=1536s`), capítulo «Interview debrief». Cómo se comenta un enfoque y qué se pide mejorar, cercano a un review (no es un PR formal).
2. **[AI Coding Mock Interview (with Senior FAANG Engineer)](https://www.youtube.com/watch?v=ZE_YEn-okfk&t=1261s)** (EN, ~36 min). Aced (formerly Exponent). Empieza en 21:01 (`t=1261s`), capítulo «Error handling». Hallazgos de error handling, un tipo de comentario de alto impacto en un review.

## El pedido

Hacé el review: qué está mal, qué riesgo hay, qué test falta, y qué cambiarías. Priorizá hallazgos. No es un nitpick de estilo por 20 minutos.

## Requisitos

Al menos un bug real o un riesgo; un comentario accionable; un test que propondrías. Sé explícito si algo te parece bien.

## Restricciones

20–40 min. Un PR de pocas decenas de líneas. Sin secretos.

## Preguntas que deberías hacer

- ¿El criterio es encontrar el bug, o también el diseño?
- ¿Puedo correr los tests?

## Qué suele evaluar el entrevistador

Un review en FDE mira si ves el fallo que llega a producción (validación, bordes, un tool sin guardrail). Ver [plantilla](../../README.md) y la guía.

## Giros y repreguntas

- El autor dice que «el modelo ya valida». ¿Qué respondés?
- Hay un problema de concurrencia además del off-by-one.

## Tiempo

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

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** OpenAI: comentario en Reddit, 12/04/2026, r/csMajors, code review y dos heaps: [reddit.com/r/csMajors/comments/1sjubsj/…](https://www.reddit.com/r/csMajors/comments/1sjubsj/openai_forward_deployed_engineer/). Code reviewing. El README de esta ronda mezcla ambos formatos.

**Lo que reporta la fuente:** Problemas estilo code review (comentario de OpenAI, 04/2026). Hay una guía pública de cómo se evalúa un review. No hay un enunciado de un PR de OpenAI.

</details>

---

[← Anterior: Notebook Python](03-notebook-anthropic.md) · [Siguiente → Issue propio](08-issue-propio.md)
