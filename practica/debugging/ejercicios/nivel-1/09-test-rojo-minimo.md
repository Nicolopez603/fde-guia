[fde](../../../../README.md) › [Práctica](../../../README.md) › [Debugging](../../README.md) › [Nivel 1 — Básico](../../README.md#nivel-1) › **09. Test rojo mínimo**

# Calentamiento: un test unitario rojo (off-by-one)

15–20 min para aplicar la plantilla en un fallo obvio: reproducir, fix mínimo, el test pasa, causa raíz en una frase. Inventado.

**Nivel 1 — Básico** · [Ruta de la ronda](../../README.md#nivel-1)

> [!NOTE]
> **Nivel 1 — Básico.** Lo que entrena este nivel y el criterio para subir están en el [README de la ronda](../../README.md#niveles).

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

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado (calentamiento, no es un loop FDE).

**Fuente:** Calentamiento inventado. La [plantilla](../../README.md) de esta ronda (reproducir, aislar, arreglar, testear, explicar) es el objetivo. No es un loop FDE.

**Lo que reporta la fuente:** No aplica: no es un relato de entrevista. Es un calentamiento de esta ronda.

> [!NOTE]
> **Calentamiento inventado.** No es un enunciado reportado en un loop FDE. Sirve para subir de a poco, no para afirmar que una empresa lo pregunta así.

> [!IMPORTANT]
> El [banco de preguntas](../../../../entrevistas/preguntas-reales.md) aclara que las fuentes reportan **el tema o un resumen**, no el texto oficial, salvo citas. **Esta página es un calentamiento inventado** para practicar.

## 2. Contexto del cliente

Te pasan (o armás) una función `slice_first(n, items)` que debería devolver los primeros `n` elementos, y un test que falla por un off-by-one. Sin IA primero, si podés.

## Para entender la consigna

> [!NOTE]
> Los videos son de un **problema parecido**, no el enunciado oficial de una empresa ni de este loop. Si hay diagrama, muestra el escenario como lo ve el cliente (o un ejemplo de entrada/salida), **no la solución**.

### Escenario, como lo ve el cliente

```mermaid
flowchart LR
  Fn["Función slice_first"] --> Test["Test unitario"]
  Test -->|"hoy: rojo\n(off-by-one)"| Dev["Vos"]
  Dev -->|"repro, fix mínimo, test verde"| Test

```

### Videos

1. **[AI Coding Mock Interview (with Senior FAANG Engineer)](https://www.youtube.com/watch?v=ZE_YEn-okfk&t=1261s)** (EN, ~36 min). Aced (formerly Exponent). Empieza en 21:01 (`t=1261s`), capítulo «Error handling», verificado en los capítulos del video el 27/11/2026. Mock de coding con manejo de errores y un debrief; no es un off-by-one, pero muestra cómo aislar un fallo.
2. **[AI Coding Mock Interview (with Senior FAANG Engineer)](https://www.youtube.com/watch?v=ZE_YEn-okfk&t=1536s)** (EN, ~36 min). Aced (formerly Exponent). Empieza en 25:36 (`t=1536s`), capítulo «Interview debrief», verificado en los capítulos del video el 27/11/2026. Qué se evalúa después del arreglo.

## 3. El pedido

Reproducí el rojo, arreglá el mínimo, dejá el test verde y escribí la causa raíz en una frase. No refactors de más.

## 4. Requisitos

Un test que fallaba y ahora pasa; el fix en el código, no en el test (salvo que el test esté mal, y entonces lo decís).

## 5. Restricciones

15–20 min. Un archivo o dos. Sin secretos.

## 6. Preguntas que deberías hacer

- ¿El test expresa la regla correcta?
- ¿Hay otros callers?

## 7. Qué suele evaluar el entrevistador

Si seguís la plantilla y no reescribís todo.

## 8. Giros y repreguntas

Si terminás antes, agregá un caso borde o un follow-up chico. No hace falta un giro de entrevista real.

## 9. Tiempo

15–20 min.

<details>
<summary>Pistas (no es la solución)</summary>

- Corré el test antes de tocar nada.
- Off-by-one típico: `<= n` vs. `< n`, o slices inclusivos.
- Un segundo test del borde `n=0` y `n=len`.

</details>

<details>
<summary>Esquema de respuesta posible (solo outline)</summary>

1. Repro. 2. Hipótesis. 3. Fix mínimo. 4. Causa raíz.

</details>

> [!WARNING]
> **Spoiler.** Si ya intentaste esta consigna, hay una [narración en voz alta y el fix](../../ejemplos/01-test-rojo-pensamiento-en-voz-alta.md). Reproducí el rojo antes.

---

[← Anterior: Debugging](../../README.md) · [Siguiente → Leer un stack trace](10-leer-un-stack-trace.md)
