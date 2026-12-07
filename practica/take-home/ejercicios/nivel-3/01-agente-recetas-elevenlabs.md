[fde](../../../../README.md) › [Práctica](../../../README.md) › [Take-home](../../README.md) › [Nivel 3 — Avanzado](../../README.md#nivel-3) › **01. Agente de recetas**

# Take-home: agente de recetas con tools (función, HTTP, MCP)

Práctica de trabajo para hacer en casa con el formato que esta ronda atribuye a ElevenLabs (Madrid, noviembre de 2026): un agente de recetas que usa herramientas. La consigna oficial no está en el banco de preguntas.

## La situación

*Inventado.* Una aplicación de cocina quiere un agente que, a partir de ingredientes o de una restricción (vegetariano, sin TACC, que se haga en 20 minutos), proponga una receta. Para eso tiene que consultar un catálogo a través de una API web (HTTP) y usar una función propia del programa, por ejemplo una que ajuste las cantidades a más o menos porciones. Opcionalmente, una herramienta conectada por *MCP* (un estándar para conectar herramientas a modelos de IA). No uses datos de un cliente real.

### Cómo lo ve el cliente

```mermaid
flowchart LR
  User["Usuario"] -->|"ingredientes / restricciones"| Ag["Agente de recetas"]
  Fn["Tool función\n(p. ej. porciones)"] --> Ag
  HTTP["Tool HTTP\n(catálogo)"] --> Ag
  MCP["Tool MCP\n(si llega)"] --> Ag
  Ag -->|"receta o no hay match"| User

```

## Qué tenés que hacer

Entregá un repositorio que funcione con el agente y sus herramientas: al menos una que sea una función propia, una que consulte por HTTP y, si llegás, una por MCP. Sumá un README que explique cómo ponerlo en marcha y pruebas de las herramientas. Si no arranca, no lo mandes: es el criterio de esta ronda.

**Tiempo:** 4 a 8 horas de práctica (no se conoce el plazo oficial del «agente de recetas»). Después, entre 30 y 60 minutos para revisar tu propia entrega.

## Qué tiene que incluir

**Lo que tiene que hacer:** un pedido de ejemplo devuelve una receta; las herramientas se llaman de verdad (no es un texto fijo escrito a mano); y, si no hay ninguna receta que sirva, lo dice.

**Además:** un README, instrucciones para configurar la clave de la API (sin subirla al repositorio), al menos una prueba y una forma simple de evaluar si las respuestas son buenas.

**Límites:** ponete un tope de 4 a 8 horas. En FDE se reportan trabajos para casa de 4 a 15 horas; algunas guías hablan de 4 a 16 horas, sin verificar. Nada de claves en el repositorio. El modelo de IA lo elegís vos, y lo dejás escrito.

## Qué suelen evaluar

Los criterios de [esta ronda](../../README.md): que funcione, que tenga README y pruebas, y no mandar algo que no arranca. En un relato sobre ElevenLabs, además, rechazaron a un candidato porque «esperaban más autonomía»: querían que tomara las decisiones por su cuenta, sin esperar a que lo guiaran. No hay una rúbrica de ElevenLabs.

## Para practicar más

### Preguntas que conviene hacer

- **¿Hay un catálogo de recetas dado, o lo invento yo?** Si lo inventás, aclaralo en el README para que nadie piense que son datos reales.
- **¿La herramienta por MCP es obligatoria?** Es la parte más nueva y la que más tiempo puede llevar; si es opcional, dejala para el final.
- **¿Qué significa «terminado»: una demostración, pruebas, el README?** Te dice en qué gastar las últimas horas.
- **¿Tiene que estar publicado en internet, o alcanza con que funcione en mi computadora?** Publicarlo suma trabajo que conviene saber de antemano.

### Qué te pueden cambiar o repreguntar

- La herramienta HTTP deja de responder: ¿qué hace el agente?
- Te piden una demostración de 5 minutos y te preguntan cómo verías qué está haciendo el agente en producción.

## Para profundizar

Videos que ayudan con esta consigna:

1. **[How to Prepare for a Product/Technical Take Home Interview](https://www.youtube.com/watch?v=YrrW-pVMDEU&t=60s)** (EN, ~4 min). Aced (formerly Exponent). Empieza en 01:00 (`t=60s`), capítulo «Understand your assignment». Cómo encarar un take-home de un agente (alcance, lo que corrés, lo que documentás).
2. **[Building more effective AI agents](https://www.youtube.com/watch?v=uhJJgc-0iTQ&t=900s)** (EN, ~19 min). Anthropic. Empieza en 15:00 (`t=900s`), capítulo «Best practices for getting started with building agents». Tools, MCP y contexto, el tipo de decisiones de este ejercicio.
3. **[How We Build Effective Agents: Barry Zhang, Anthropic](https://www.youtube.com/watch?v=D7_ipDqhtwk&t=151s)** (EN, ~15 min). AI Engineer. Empieza en 02:31 (`t=151s`), capítulo «When to build an agent». Cuándo un agente con varias tools aporta de verdad.

<details>
<summary>Pistas (no es la solución)</summary>

- Un caso normal que funcione y un caso de herramienta caída valen más que diez herramientas a medias.
- Separá la parte que coordina los pasos de las herramientas, para poder probar cada herramienta sola.
- El README es parte de la entrega.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. El alcance mínimo: 3 herramientas y 2 pedidos de ejemplo para la demostración.
2. Qué recibe y qué devuelve cada herramienta.
3. README, `.env.example` y pruebas.
4. Qué recortarías si se acaba el tiempo.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** La lista de ejercicios de [`../README.md`](../../README.md) lo describe como «ElevenLabs (Madrid, 11/2026): take-home de un agente de recetas con tools (función, HTTP, MCP)». El loop de ElevenLabs en este repo cita Glassdoor (10/2025 y 08/04/2026) y el compilado de Aced (11/2026): [aced.io/guides/elevenlabs-…](https://www.aced.io/guides/elevenlabs-forward-deployed-engineer-interview). Esos relatos hablan de coding challenge, sistema de permisos y caso de cliente; **no citan aquí, con esa literalidad, un «agente de recetas»**. Tratalo como formato de práctica de esta ronda, no como texto oficial de ElevenLabs.

**Lo que reporta la fuente:** En esta ronda: take-home de un agente de recetas con tools (función, HTTP, MCP), formato ElevenLabs, 11/2026. El loop publicado en `por-empresa.md` no transcribe ese enunciado. Aced no es un comunicado de la empresa.

</details>

---

[← Anterior: Features en un repo](02-features-repo-sierra.md) · [Siguiente → Búsqueda semántica](../nivel-4/03-busqueda-semantica-amazon.md)
