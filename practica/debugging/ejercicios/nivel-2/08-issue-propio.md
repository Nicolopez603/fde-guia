[fde](../../../../README.md) › [Práctica](../../../README.md) › [Debugging](../../README.md) › [Nivel 2 — Intermedio](../../README.md#nivel-2) › **08. Issue propio**

# Diagnosticar un issue tuyo como si fuera una ronda

Práctica general, **no reportada como pregunta de FDE**: tomá un problema pendiente (un *issue*) de un repositorio tuyo y resolvelo como si fuera una ronda de 30 a 45 minutos, registrándolo.

## La situación

Elegí un *issue* abierto, o uno que recuerdes, de un repositorio tuyo. **No subas contraseñas, claves, datos de pacientes ni credenciales.** Si el problema tiene datos de un cliente, quitales todo lo que identifique a alguien, o no los anotes en el registro.

### Cómo lo ve el cliente

```mermaid
flowchart LR
  Repo["Un repositorio tuyo<br/>(sin datos reales)"] --> Issue["El problema<br/>o síntoma"]
  Issue --> Vos["Vos, 30 a 45 min,<br/>como en la entrevista"]
  Vos --> Log["Registro del intento<br/>sin datos privados"]

```

## Qué tenés que hacer

En 30 a 45 minutos, reproducí el problema, aislalo y arreglalo, o proponé un plan para arreglarlo. Completá el [registro de intentos](../../../log-de-intentos.md) como si hubiera un entrevistador mirando.

**Tiempo:** 30 a 45 minutos.

## Qué tiene que incluir

- Una forma de reproducir el problema.
- La causa de fondo en una frase.
- Un arreglo o un plan.
- Ningún dato personal en el registro.

**Límites:** 30 a 45 minutos. Este repositorio no es el lugar para código sensible. Si aparecen números, que sean reales: no los inventes.

## Qué suelen evaluar

Es un simulacro: aplicá la [plantilla](../../README.md). No es una ronda de ninguna empresa.

## Para practicar más

### Preguntas que conviene hacer

- **¿Lo puedo reproducir en mi computadora sin usar datos reales?** Si no, tenés que inventar datos de prueba antes de empezar.
- **¿Qué es lo que se ve (el síntoma) y qué es lo que lo causa?** Separarlos evita arreglar el síntoma y dejar la causa viva.

### Qué te pueden cambiar o repreguntar

Si no llegás al arreglo, lo que entregás es el diagnóstico y el siguiente paso, no una reescritura.

## Para profundizar

Videos que ayudan con esta consigna:

1. **[AI Coding Mock Interview (with Senior FAANG Engineer)](https://www.youtube.com/watch?v=ZE_YEn-okfk&t=264s)** (EN, ~36 min). Aced (formerly Exponent). Empieza en 04:24 (`t=264s`), capítulo «Analyzing current flow». Plantilla de entrar a código que ya existe (aunque el issue sea tuyo, tratalo como ajeno).
2. **[AI Coding Mock Interview (with Senior FAANG Engineer)](https://www.youtube.com/watch?v=ZE_YEn-okfk&t=1536s)** (EN, ~36 min). Aced (formerly Exponent). Empieza en 25:36 (`t=1536s`), capítulo «Interview debrief». Cómo contar la causa raíz después del fix.

<details>
<summary>Pistas (no es la solución)</summary>

- Tratalo como código de otra persona: no des por hecho que te acordás de cómo funciona.
- El registro importa más que «esto ya lo arreglé una vez».

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. El síntoma y cómo reproducirlo (sin datos que identifiquen a nadie).
2. Una hipótesis.
3. El arreglo o el plan.
4. El registro de la ronda.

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
