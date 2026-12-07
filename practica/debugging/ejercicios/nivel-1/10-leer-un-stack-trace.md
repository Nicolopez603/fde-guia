[fde](../../../../README.md) › [Práctica](../../../README.md) › [Debugging](../../README.md) › [Nivel 1 — Básico](../../README.md#nivel-1) › **10. Leer un stack trace**

# Calentamiento: leer un stack trace y señalar la línea

15–20 min: te dan un traceback (Python o el lenguaje que uses) y tenés que decir *dónde* y *por qué*, antes de pegar el parche. Inventado.

**Nivel 1 — Básico** · [Ruta de la ronda](../../README.md#nivel-1)

## Contexto del cliente

Un script de 20–40 líneas rompe al procesar una lista vacía o un None. Tenés el stack trace y el archivo.

## Para entender la consigna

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

1. **[AI Coding Mock Interview (with Senior FAANG Engineer)](https://www.youtube.com/watch?v=ZE_YEn-okfk&t=264s)** (EN, ~36 min). Aced (formerly Exponent). Empieza en 04:24 (`t=264s`), capítulo «Analyzing current flow». Cómo leer un flujo que ya existe antes de tocar código.
2. **[AI Coding Mock Interview (with Senior FAANG Engineer)](https://www.youtube.com/watch?v=ZE_YEn-okfk&t=1261s)** (EN, ~36 min). Aced (formerly Exponent). Empieza en 21:01 (`t=1261s`), capítulo «Error handling». Error handling en un mock en vivo.

## El pedido

Señalá el frame que importa, la causa raíz, y el fix mínimo. Un test o un repro de una línea.

## Requisitos

No te quedes en el último frame si el error nació arriba. Una frase de causa.

## Restricciones

15–20 min. Sin un monorepo.

## Preguntas que deberías hacer

- ¿Es un dato vacío esperado o un bug de un caller?

## Qué suele evaluar el entrevistador

Si leés el stack con método, no si adivinás.

## Giros y repreguntas

Si terminás antes, agregá un caso borde o un follow-up chico. No hace falta un giro de entrevista real.

## Tiempo

15–20 min.

<details>
<summary>Pistas (no es la solución)</summary>

- El frame de *tu* código, no el de la stdlib.
- Reproducí con el input mínimo (lista vacía, None).
- Guard clause vs. arreglar al caller: decí por qué.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Leer el stack. 2. Repro mínimo. 3. Fix. 4. Causa raíz.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado (calentamiento, no sale de una entrevista real de FDE).

**Fuente:** Calentamiento inventado de esta ronda. No es un relato FDE. Prepara el músculo que después usás en el notebook o en un repo ajeno.

**Lo que reporta la fuente:** No aplica: no es un relato de entrevista. Es un calentamiento de esta ronda.

> [!NOTE]
> **Calentamiento inventado.** No es una consigna que alguien haya reportado en una entrevista real de FDE. Sirve para subir de a poco, no para afirmar que una empresa lo pregunta así.

</details>

---

[← Anterior: Test rojo mínimo](09-test-rojo-minimo.md) · [Siguiente → Parsear JSON](../../../dsa/ejercicios/nivel-2/09-parsear-json.md)
