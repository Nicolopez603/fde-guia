[fde](../../../../README.md) › [Práctica](../../../README.md) › [Debugging](../../README.md) › [Nivel 2 — Intermedio](../../README.md#nivel-2) › **08. Issue propio**

# Diagnosticar un issue tuyo como si fuera una ronda

Práctica general, **no reportada como pregunta FDE**: tomá un issue de un repo tuyo y loguealo como una ronda de 30–45 min.

## La situación

Un issue abierto (o uno que recuerdes) de un repo tuyo. **Sin commitear secretos, datos de pacientes ni credenciales.** Si el issue tiene datos de un cliente, anonimizá o no lo subas al log.

### Cómo lo ve el cliente

```mermaid
flowchart LR
  Repo["Repo tuyo\n(anonimizado)"] --> Issue["Issue / síntoma"]
  Issue --> Vos["Vos, 30-45 min\ncomo si fuera una ronda"]
  Vos --> Log["Log de la ronda\nsin secretos ni datos personales"]

```

## Qué tenés que hacer

En 30–45 min, reproducí, aislá, arreglá o proponé un plan, y llená el [log de intentos](../../../log-de-intentos.md) como si hubiera un entrevistador.

**Tiempo:** 30–45 min.

## Qué tiene que incluir

Un repro; una causa raíz en una frase; un fix o un plan; nada de datos personales en el log.

**Límites:** 30–45 min. Este repo no es el lugar para código sensible. Si aparecen métricas, que sean reales: no las inventes.

## Qué suelen evaluar

Es un simulacro: aplicá la [plantilla](../../README.md). No es una ronda de una empresa.

## Para practicar más

### Preguntas que conviene hacer

- ¿Puedo reproducirlo en local sin datos reales?
- ¿Cuál es el síntoma vs. la causa?

### Qué te pueden cambiar o repreguntar

Si no llega el fix, el entregable es el diagnóstico y el próximo paso, no un rewrite.

## Para profundizar

Videos que ayudan con esta consigna:

1. **[AI Coding Mock Interview (with Senior FAANG Engineer)](https://www.youtube.com/watch?v=ZE_YEn-okfk&t=264s)** (EN, ~36 min). Aced (formerly Exponent). Empieza en 04:24 (`t=264s`), capítulo «Analyzing current flow». Plantilla de entrar a código que ya existe (aunque el issue sea tuyo, tratalo como ajeno).
2. **[AI Coding Mock Interview (with Senior FAANG Engineer)](https://www.youtube.com/watch?v=ZE_YEn-okfk&t=1536s)** (EN, ~36 min). Aced (formerly Exponent). Empieza en 25:36 (`t=1536s`), capítulo «Interview debrief». Cómo contar la causa raíz después del fix.

<details>
<summary>Pistas (no es la solución)</summary>

- Tratalo como código ajeno: no asumas que recordás el módulo.
- El log importa más que «ya lo arreglé una vez».

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Sintoma y repro (anonimizado).
2. Hipótesis.
3. Fix o plan.
4. Log de la ronda.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado (práctica general, no sale de una entrevista real de FDE).

**Fuente:** Lista de ejercicios de esta ronda en [`../README.md`](../../README.md). No hay empresa atrás.

**Lo que reporta la fuente:** No aplica: no es un relato de entrevista. Es práctica general de este repo.

> [!NOTE]
> Práctica general, no una pregunta reportada en una entrevista de FDE.

> [!WARNING]
> Sin secretos, sin datos de pacientes, sin contactos de terceros.

</details>

---

[← Anterior: Code review](07-code-review-pr.md) · [Siguiente → Debug con IA](../nivel-3/02-debug-con-ia-google.md)
