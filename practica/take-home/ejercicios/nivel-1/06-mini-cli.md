[fde](../../../../README.md) › [Práctica](../../../README.md) › [Take-home](../../README.md) › [Nivel 1 — Básico](../../README.md#nivel-1) › **06. Mini CLI + README**

# Calentamiento: un CLI de 60–90 min con README y un test

Mini take-home inventado para practicar el criterio de entrega: que corra, README, un test, sin secretos, no enviar algo que no compile. No es un take-home FDE.

**Nivel 1 — Básico** · [Ruta de la ronda](../../README.md#nivel-1)

## Contexto del cliente

Te pedís a vos mismo un entregable chico, como si lo fueras a mandar mañana.

## Para entender la consigna

### Escenario, como lo ve el cliente

```mermaid
flowchart LR
  Dev["Vos"] --> CLI["CLI validate-config"]
  JSON["Archivo JSON\n(name, retries)"] --> CLI
  CLI -->|"exit 0 o 1\n+ mensaje"| User["Quien lo corre\nen una máquina limpia"]
  README["README + tests"] --> User

```

### Videos

1. **[How to Prepare for a Product/Technical Take Home Interview](https://www.youtube.com/watch?v=YrrW-pVMDEU&t=60s)** (EN, ~4 min). Aced (formerly Exponent). Empieza en 01:00 (`t=60s`), capítulo «Understand your assignment». Cómo leer un take-home y no sub-entregar el README. El video es de producto/técnico en general, no de este CLI.
2. **[How to Prepare for a Product/Technical Take Home Interview](https://www.youtube.com/watch?v=YrrW-pVMDEU&t=185s)** (EN, ~4 min). Aced (formerly Exponent). Empieza en 03:05 (`t=185s`), capítulo «Expect to answer follow-up questions». Vas a tener que defender lo que mandaste.

## El pedido

**Enunciado inventado.**

Escribí un CLI (Python o TypeScript) `validate-config` que lea un JSON de configuración con `name` (str no vacío) y `retries` (int ≥ 0) y salga 0 si es válido, 1 si no, con un mensaje claro en stderr. Entregá:

- README con cómo correrlo en una máquina limpia
- un `.env.example` si hiciera falta (no hace falta una API key)
- al menos dos tests (válido e inválido)

## Requisitos

Corre siguiendo el README; tests verdes; ningún secreto; manejo de archivo inexistente y JSON roto.

## Restricciones

60–90 min. Stdlib o lo mínimo. Si no llega a «lindo», que corra.

## Preguntas que deberías hacer

- ¿El criterio es el CLI, o el empaquetado?
- ¿Puedo usar pytest / un test runner que ya tenga?

## Qué suele evaluar el entrevistador

Los criterios de la ronda: corre, se entiende, no está roto. No una rúbrica de empresa.

## Giros y repreguntas

Si terminás antes, agregá un caso borde o un follow-up chico. No hace falta un giro de entrevista real.

## Tiempo

60–90 min + 10 min de self-review (¿lo mandaría?).

<details>
<summary>Pistas (no es la solución)</summary>

- El README es el producto: un bloque de copy-paste que funciona.
- Un test de JSON roto vale más que un flag decorativo.
- Si el tiempo se acaba, recortá features, no los tests.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Firma del CLI. 2. Validación. 3. Tests. 4. README. 5. Self-review.

</details>

> [!WARNING]
> **Spoiler.** Si ya intentaste esta consigna, hay una [estructura de entrega modelo](../../ejemplos/01-estructura-entrega-mini-cli.md). Armá la tuya antes si vas a cronometrar las 60–90 min.

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado (calentamiento, no sale de una entrevista real de FDE).

**Fuente:** Calentamiento inventado. Criterios de [esta ronda](../../README.md) (calidad, README, que se pueda correr). El plazo de 4–16 h que algunas guías atribuyen a los take-homes no aplica acá: es un calentamiento de 60–90 min.

**Lo que reporta la fuente:** No aplica: no es un relato de entrevista. Es un calentamiento de esta ronda.

> [!NOTE]
> **Calentamiento inventado.** No es una consigna que alguien haya reportado en una entrevista real de FDE. Sirve para subir de a poco, no para afirmar que una empresa lo pregunta así.

</details>

---

[← Anterior: Take-home](../../README.md) · [Siguiente → Cliente de API](../nivel-2/04-api-client-anthropic.md)
