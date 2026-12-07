[fde](../../../../README.md) › [Práctica](../../../README.md) › [Take-home](../../README.md) › [Nivel 3 — Avanzado](../../README.md#nivel-3) › **01. Agente de recetas**

# Take-home: agente de recetas con tools (función, HTTP, MCP)

Práctica de take-home en el formato que esta ronda ya lista como ElevenLabs (Madrid, 11/2026): un agente de recetas con tools. El enunciado oficial no está en el banco.

**Nivel 3 — Avanzado** · [Ruta de la ronda](../../README.md#nivel-3)

> [!NOTE]
> **Nivel 3 — Avanzado.** Lo que entrena este nivel y el criterio para subir están en el [README de la ronda](../../README.md#niveles).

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

**Fuente:** La lista de ejercicios de [`../README.md`](../../README.md) lo describe como «ElevenLabs (Madrid, 11/2026): take-home de un agente de recetas con tools (función, HTTP, MCP)». El loop de ElevenLabs en este repo cita Glassdoor (10/2025 y 08/04/2026) y el compilado de Aced (11/2026): [aced.io/guides/elevenlabs-…](https://www.aced.io/guides/elevenlabs-forward-deployed-engineer-interview). Esos relatos hablan de coding challenge, sistema de permisos y caso de cliente; **no citan aquí, con esa literalidad, un «agente de recetas»**. Tratalo como formato de práctica de esta ronda, no como texto oficial de ElevenLabs.

**Lo que reporta la fuente:** En esta ronda: take-home de un agente de recetas con tools (función, HTTP, MCP), formato ElevenLabs, 11/2026. El loop publicado en `loops-por-empresa.md` no transcribe ese enunciado. Aced no es un comunicado de la empresa.

> [!IMPORTANT]
> El [banco de preguntas](../../../../entrevistas/preguntas-reales.md) aclara que las fuentes reportan **el tema o un resumen**, no el texto oficial de la entrevista, salvo cuando abajo se cita entre comillas lo que sí aparece. **El resto de esta página es una consigna reconstruida / un ejemplo parecido inventado** para practicar. No afirmamos que la empresa haya pedido estos detalles.

## 2. Contexto del cliente

*Inventado.* Un cliente de una app de cocina quiere un agente que, a partir de ingredientes o una restricción (vegetariano, sin TACC, 20 minutos), proponga una receta, consulte un catálogo por HTTP, y use una tool local (por ejemplo «escalar porciones»). Opcional: una tool MCP. No uses datos de un cliente real.

## Para entender la consigna

> [!NOTE]
> Los videos son de un **problema parecido**, no el enunciado oficial de una empresa ni de este loop. Si hay diagrama, muestra el escenario como lo ve el cliente (o un ejemplo de entrada/salida), **no la solución**.

### Escenario, como lo ve el cliente

```mermaid
flowchart LR
  User["Usuario"] -->|"ingredientes / restricciones"| Ag["Agente de recetas"]
  Fn["Tool función\n(p. ej. porciones)"] --> Ag
  HTTP["Tool HTTP\n(catálogo)"] --> Ag
  MCP["Tool MCP\n(si llega)"] --> Ag
  Ag -->|"receta o no hay match"| User

```

### Videos

1. **[How to Prepare for a Product/Technical Take Home Interview](https://www.youtube.com/watch?v=YrrW-pVMDEU&t=60s)** (EN, ~4 min). Aced (formerly Exponent). Empieza en 01:00 (`t=60s`), capítulo «Understand your assignment», verificado en los capítulos del video el 27/11/2026. Cómo encarar un take-home de un agente (alcance, lo que corrés, lo que documentás).
2. **[Building more effective AI agents](https://www.youtube.com/watch?v=uhJJgc-0iTQ&t=900s)** (EN, ~19 min). Anthropic. Empieza en 15:00 (`t=900s`), capítulo «Best practices for getting started with building agents», verificado en los capítulos del video el 27/11/2026. Tools, MCP y contexto, el tipo de decisiones de este ejercicio.
3. **[How We Build Effective Agents: Barry Zhang, Anthropic](https://www.youtube.com/watch?v=D7_ipDqhtwk&t=151s)** (EN, ~15 min). AI Engineer. Empieza en 02:31 (`t=151s`), capítulo «When to build an agent», verificado en los capítulos del video el 27/11/2026. Cuándo un agente con varias tools aporta de verdad.

## 3. El pedido

Entregá un repo que corra: el agente, al menos una tool de función, una de HTTP y (si llega) una de MCP; un README que diga cómo levantarlo; tests de las tools. Si no compila, no lo mandes (criterio de esta ronda).

## 4. Requisitos

Funcionales: una query de ejemplo produce una receta; las tools se invocan de verdad (no un string hardcodeado); manejo de «no hay match».

No funcionales: README, cómo setear la API key (sin commitearla), al menos un test, un criterio de eval informal.

## 5. Restricciones

Timebox de práctica: 4–8 h (en FDE se reportan take-homes de 4–15 h; algunas guías atribuyen 4–16 h, no verificado). Sin secretos en el repo. Modelo a elección, documentado.

## 6. Preguntas que deberías hacer

- ¿Hay un catálogo fijo o lo invento?
- ¿MCP es obligatorio?
- ¿Cuál es el criterio de «listo» (demo, tests, README)?
- ¿Hay que hospedarlo?

## 7. Qué suele evaluar el entrevistador

Los criterios de [esta ronda](../../README.md): que corra, README, tests, no enviar algo que no compile. El loop de ElevenLabs, en relatos, también mira autonomía. No invento una rúbrica de ElevenLabs.

## 8. Giros y repreguntas

- La tool HTTP se cae: ¿qué hace el agente?
- Te piden una demo de 5 min y una pregunta de observabilidad.

## 9. Tiempo

4–8 h de práctica (no está el plazo oficial de un «agente de recetas»). Después, un self-review de 30–60 min.

<details>
<summary>Pistas (no es la solución)</summary>

- Un happy path y un fallo de tool alcanzan más que diez tools a medias.
- Separá el orquestador de las tools para testearlas.
- El README es parte del entregable.

</details>

<details>
<summary>Esquema de respuesta posible (solo outline)</summary>

1. Alcance mínimo (3 tools, 2 queries de demo).
2. Contrato de cada tool.
3. README + .env.example + tests.
4. Qué recortarías si se acaba el tiempo.

</details>

---

[← Anterior: Features en un repo](02-features-repo-sierra.md) · [Siguiente → Búsqueda semántica](../nivel-4/03-busqueda-semantica-amazon.md)
