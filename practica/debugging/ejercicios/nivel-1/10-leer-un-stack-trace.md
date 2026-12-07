[fde](../../../../README.md) › [Práctica](../../../README.md) › [Debugging](../../README.md) › [Nivel 1 — Básico](../../README.md#nivel-1) › **10. Leer un stack trace**

# Calentamiento: leer un stack trace y señalar la línea

15–20 min: te dan un traceback (Python o el lenguaje que uses) y tenés que decir *dónde* y *por qué*, antes de pegar el parche. Inventado.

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

**Fuente:** Calentamiento inventado de esta ronda. No es un relato FDE. Prepara el músculo que después usás en el notebook o en un repo ajeno.

**Lo que reporta la fuente:** No aplica: no es un relato de entrevista. Es un calentamiento de esta ronda.

> [!NOTE]
> **Calentamiento inventado.** No es un enunciado reportado en un loop FDE. Sirve para subir de a poco, no para afirmar que una empresa lo pregunta así.

> [!IMPORTANT]
> El [banco de preguntas](../../../../entrevistas/preguntas-reales.md) aclara que las fuentes reportan **el tema o un resumen**, no el texto oficial, salvo citas. **Esta página es un calentamiento inventado** para practicar.

## 2. Contexto del cliente

Un script de 20–40 líneas rompe al procesar una lista vacía o un None. Tenés el stack trace y el archivo.

## Para entender la consigna

> [!NOTE]
> Los videos son de un **problema parecido**, no el enunciado oficial de una empresa ni de este loop. Si hay diagrama, muestra el escenario como lo ve el cliente (o un ejemplo de entrada/salida), **no la solución**.

### Escenario, como lo ve el cliente

```mermaid
flowchart TB
  Run["Se corre el script"] --> Boom["Excepción"]
  Boom --> Trace["Stack trace"]
  Trace --> Stdlib["Frames de librería"]
  Trace --> TuCodigo["Frames de tu código"]
  TuCodigo --> Causa["¿Dónde nació el error?"]

```

### Videos

1. **[AI Coding Mock Interview (with Senior FAANG Engineer)](https://www.youtube.com/watch?v=ZE_YEn-okfk&t=264s)** (EN, ~36 min). Aced (formerly Exponent). Empieza en 04:24 (`t=264s`), capítulo «Analyzing current flow», verificado en los capítulos del video el 27/11/2026. Cómo leer un flujo que ya existe antes de tocar código.
2. **[AI Coding Mock Interview (with Senior FAANG Engineer)](https://www.youtube.com/watch?v=ZE_YEn-okfk&t=1261s)** (EN, ~36 min). Aced (formerly Exponent). Empieza en 21:01 (`t=1261s`), capítulo «Error handling», verificado en los capítulos del video el 27/11/2026. Error handling en un mock en vivo.

## 3. El pedido

Señalá el frame que importa, la causa raíz, y el fix mínimo. Un test o un repro de una línea.

## 4. Requisitos

No te quedes en el último frame si el error nació arriba. Una frase de causa.

## 5. Restricciones

15–20 min. Sin un monorepo.

## 6. Preguntas que deberías hacer

- ¿Es un dato vacío esperado o un bug de un caller?

## 7. Qué suele evaluar el entrevistador

Si leés el stack con método, no si adivinás.

## 8. Giros y repreguntas

Si terminás antes, agregá un caso borde o un follow-up chico. No hace falta un giro de entrevista real.

## 9. Tiempo

15–20 min.

<details>
<summary>Pistas (no es la solución)</summary>

- El frame de *tu* código, no el de la stdlib.
- Reproducí con el input mínimo (lista vacía, None).
- Guard clause vs. arreglar al caller: decí por qué.

</details>

<details>
<summary>Esquema de respuesta posible (solo outline)</summary>

1. Leer el stack. 2. Repro mínimo. 3. Fix. 4. Causa raíz.

</details>

---

[← Anterior: Test rojo mínimo](09-test-rojo-minimo.md) · [Siguiente → Parsear JSON](../nivel-2/05-parsear-json-devops.md)
