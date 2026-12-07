[fde](../../../../README.md) › [Práctica](../../../README.md) › [Debugging](../../README.md) › [Nivel 2 — Intermedio](../../README.md#nivel-2) › **07. Code review**

# Code review de un PR con un bug sutil

Práctica de revisión de código (*code review*), en el formato que un comentario de Reddit asocia a OpenAI. Para cómo se evalúa una revisión, hay una guía pública citada abajo. No existe un pedido de cambios (*PR*) oficial de OpenAI.

## La situación

*Inventado.* Te pasan un pedido de cambios corto (un *pull request*, o *PR*): por ejemplo, una herramienta de un agente que no revisa los datos que recibe, un error de «me pasé por uno», o dos procesos que se pisan al usar el mismo dato al mismo tiempo (una *condición de carrera*). Tenés que comentar como en una revisión real, no reescribirlo.

### Cómo lo ve el cliente

```mermaid
flowchart LR
  Autor["Autor del PR"] --> PR["PR corto\n(tool o función)"]
  PR --> Reviewer["Vos, en review"]
  Tests["Tests existentes\no su ausencia"] --> Reviewer
  Reviewer -->|"comentarios por severidad"| Autor

```

## Qué tenés que hacer

Hacé la revisión: qué está mal, qué riesgo trae, qué prueba falta y qué cambiarías. Empezá por lo más grave. No es pasarte 20 minutos marcando detalles de estilo.

**Tiempo:** 20 a 40 minutos.

## Qué tiene que incluir

- Al menos un error real o un riesgo.
- Un comentario que el autor pueda resolver con una acción concreta.
- Una prueba que propondrías.
- Si algo te parece bien, decilo también.

**Límites:** 20 a 40 minutos, un pedido de cambios de unas pocas decenas de líneas y nada de contraseñas o claves.

## Qué suelen evaluar

En FDE, una revisión sirve para ver si detectás el error que llegaría a producción: datos sin validar, casos límite, una herramienta de un agente sin controles. Mirá la [plantilla](../../README.md) y la guía.

## Para practicar más

### Preguntas que conviene hacer

- **¿Me piden encontrar el error, o también opinar sobre el diseño?** Cambia en qué ponés el tiempo y qué tan profundo comentás.
- **¿Puedo correr las pruebas?** Si podés, confirmás tus sospechas en vez de suponerlas.

### Qué te pueden cambiar o repreguntar

- El autor dice que «el modelo ya valida los datos». ¿Qué le respondés?
- Además del «me pasé por uno», hay un problema de procesos que se pisan.

## Para profundizar

Videos que ayudan con esta consigna:

1. **[AI Coding Mock Interview (with Senior FAANG Engineer)](https://www.youtube.com/watch?v=ZE_YEn-okfk&t=1536s)** (EN, ~36 min). Aced (formerly Exponent). Empieza en 25:36 (`t=1536s`), capítulo «Interview debrief». Cómo se comenta un enfoque y qué se pide mejorar, cercano a un review (no es un PR formal).
2. **[AI Coding Mock Interview (with Senior FAANG Engineer)](https://www.youtube.com/watch?v=ZE_YEn-okfk&t=1261s)** (EN, ~36 min). Aced (formerly Exponent). Empieza en 21:01 (`t=1261s`), capítulo «Error handling». Hallazgos de error handling, un tipo de comentario de alto impacto en un review.

<details>
<summary>Pistas (no es la solución)</summary>

- Leé primero la prueba (o fijate si no hay) y la definición de la función que usan otros.
- Una herramienta de un agente que no valida lo que recibe es un hallazgo grave.
- Ordená los comentarios de más grave a menos grave.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Qué hace el pedido de cambios, en una frase.
2. Los hallazgos, de más grave a menos grave.
3. La prueba que falta.
4. Qué cambios pedirías para aprobarlo.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** OpenAI: comentario en Reddit, 12/04/2026, r/csMajors, code review y dos heaps: [reddit.com/r/csMajors/comments/1sjubsj/…](https://www.reddit.com/r/csMajors/comments/1sjubsj/openai_forward_deployed_engineer/). Code reviewing. El README de esta ronda mezcla ambos formatos.

**Lo que reporta la fuente:** Problemas estilo code review (comentario de OpenAI, 04/2026). Hay una guía pública de cómo se evalúa un review. No hay un enunciado de un PR de OpenAI.

</details>

---

[← Anterior: Notebook Python](03-notebook-anthropic.md) · [Siguiente → Issue propio](08-issue-propio.md)
