[fde](../../../../README.md) › [Práctica](../../../README.md) › [Debugging](../../README.md) › [Nivel 1 — Básico](../../README.md#nivel-1) › **09. Test rojo mínimo**

# Calentamiento: un test unitario rojo (off-by-one)

15–20 min para aplicar la plantilla en un fallo obvio: reproducir, fix mínimo, el test pasa, causa raíz en una frase. Inventado.

**Nivel 1 — Básico** · [Ruta de la ronda](../../README.md#nivel-1)

## Contexto del cliente

Te pasan (o armás) una función `slice_first(n, items)` que debería devolver los primeros `n` elementos, y un test que falla por un off-by-one. Sin IA primero, si podés.

## Para entender la consigna

### Escenario, como lo ve el cliente

```mermaid
flowchart LR
  Fn["Función slice_first"] --> Test["Test unitario"]
  Test -->|"hoy: rojo\n(off-by-one)"| Dev["Vos"]
  Dev -->|"repro, fix mínimo, test verde"| Test

```

### Videos

1. **[AI Coding Mock Interview (with Senior FAANG Engineer)](https://www.youtube.com/watch?v=ZE_YEn-okfk&t=1261s)** (EN, ~36 min). Aced (formerly Exponent). Empieza en 21:01 (`t=1261s`), capítulo «Error handling». Mock de coding con manejo de errores y un debrief; no es un off-by-one, pero muestra cómo aislar un fallo.
2. **[AI Coding Mock Interview (with Senior FAANG Engineer)](https://www.youtube.com/watch?v=ZE_YEn-okfk&t=1536s)** (EN, ~36 min). Aced (formerly Exponent). Empieza en 25:36 (`t=1536s`), capítulo «Interview debrief». Qué se evalúa después del arreglo.

## El pedido

Reproducí el rojo, arreglá el mínimo, dejá el test verde y escribí la causa raíz en una frase. No refactors de más.

## Requisitos

Un test que fallaba y ahora pasa; el fix en el código, no en el test (salvo que el test esté mal, y entonces lo decís).

## Restricciones

15–20 min. Un archivo o dos. Sin secretos.

## Preguntas que deberías hacer

- ¿El test expresa la regla correcta?
- ¿Hay otros callers?

## Qué suele evaluar el entrevistador

Si seguís la plantilla y no reescribís todo.

## Giros y repreguntas

Si terminás antes, agregá un caso borde o un follow-up chico. No hace falta un giro de entrevista real.

## Tiempo

15–20 min.

<details>
<summary>Pistas (no es la solución)</summary>

- Corré el test antes de tocar nada.
- Off-by-one típico: `<= n` vs. `< n`, o slices inclusivos.
- Un segundo test del borde `n=0` y `n=len`.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Repro. 2. Hipótesis. 3. Fix mínimo. 4. Causa raíz.

</details>

> [!WARNING]
> **Spoiler.** Si ya intentaste esta consigna, hay una [narración en voz alta y el fix](../../ejemplos/01-test-rojo-pensamiento-en-voz-alta.md). Reproducí el rojo antes.

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado (calentamiento, no sale de una entrevista real de FDE).

**Fuente:** Calentamiento inventado. La [plantilla](../../README.md) de esta ronda (reproducir, aislar, arreglar, testear, explicar) es el objetivo. No es una entrevista real de FDE.

**Lo que reporta la fuente:** No aplica: no es un relato de entrevista. Es un calentamiento de esta ronda.

> [!NOTE]
> **Calentamiento inventado.** No es una consigna que alguien haya reportado en una entrevista real de FDE. Sirve para subir de a poco, no para afirmar que una empresa lo pregunta así.

</details>

---

[← Anterior: Debugging](../../README.md) · [Siguiente → Leer un stack trace](10-leer-un-stack-trace.md)
