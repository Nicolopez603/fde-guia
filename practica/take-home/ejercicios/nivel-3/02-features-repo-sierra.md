[fde](../../../../README.md) › [Práctica](../../../README.md) › [Take-home](../../README.md) › [Nivel 3 — Avanzado](../../README.md#nivel-3) › **02. Features en un repo**

# Take-home: features en un repo de soporte agéntico + review

Práctica de trabajo para hacer en casa basada en relatos de entrevistas en Sierra. Se reportó más de un formato; esta consigna arma una entrega de práctica sin hacer de cuenta que todos esos relatos son el mismo examen oficial.

## La situación

*Inventado.* Un cliente ficticio (una empresa financiera chica) quiere un agente de soporte que pueda consultar el estado de una suscripción y registrar un pedido de cancelación, sin ejecutar la baja por su cuenta. Te dan (o armás vos) un repositorio base con una estructura inicial y una clave para usar un modelo de IA.

### Cómo lo ve el cliente

```mermaid
flowchart LR
  User["Usuario de soporte"] --> Ag["Agente de soporte\n(repo base + features que elijas)"]
  Billing["Estado de suscripción"] --> Ag
  Ag -->|"consulta / pedido de cancelación\nsin ejecutarla solo"| User
  Ag --> Metrics["Observabilidad y métricas"]
  Review["Self-review de 1 h"] --> Ag

```

## Qué tenés que hacer

Elegí unas pocas funciones para agregar, programalas, explicá cómo correr el proyecto y dejá notas sobre cómo vigilarías el sistema en funcionamiento: qué registrarías y ante qué cosas pondrías una alerta. Después, dedicá una hora a revisar tu propia entrega como si te la preguntaran en una llamada.

**Tiempo:** 4 horas, más 1 hora de revisión, como práctica.

## Qué tiene que incluir

**Lo que tiene que hacer:** al menos dos funciones completas de punta a punta; y el agente nunca hace algo que no se pueda deshacer sin pedir confirmación.

**Además:** README, pruebas, ninguna clave en el repositorio, y una página o documento con qué medirías.

**Límites:** ponete un tope de 4 horas para programar y 1 hora para revisar. El plazo de 4 horas sale del README de la ronda, no del texto de la guía de Aced que se cita en el proceso. Sin datos de un cliente real.

## Qué suelen evaluar

Los criterios de [esta ronda](../../README.md), más lo que la guía de Aced menciona para Sierra: qué funciones elegís hacer y cómo pensás la vigilancia del sistema. No es una rúbrica oficial de Sierra.

## Para practicar más

### Preguntas que conviene hacer

- **¿Cuántas funciones son «suficientes»?** Sin un número, es fácil querer hacer todo y no terminar nada.
- **¿Tiene que estar publicado en internet?** Publicarlo suma trabajo y conviene saberlo antes de arrancar.
- **¿En la revisión van a mirar el código, el diseño o las métricas?** Te dice qué preparar para la llamada.

### Qué te pueden cambiar o repreguntar

- En la revisión te preguntan: «¿cómo sabés que el agente no canceló suscripciones que no debía?».
- Se acaba el tiempo: ¿qué recortás?

## Para profundizar

Videos que ayudan con esta consigna:

1. **[How to Prepare for a Product/Technical Take Home Interview](https://www.youtube.com/watch?v=YrrW-pVMDEU&t=60s)** (EN, ~4 min). Aced (formerly Exponent). Empieza en 01:00 (`t=60s`), capítulo «Understand your assignment». Elegir features y comunicar el recorte, el corazón del relato de Sierra/Aced.
2. **[Building more effective AI agents](https://www.youtube.com/watch?v=uhJJgc-0iTQ&t=510s)** (EN, ~19 min). Anthropic. Empieza en 08:30 (`t=510s`), capítulo «The value of simple agent architectures». Un agente de soporte no hace falta que sea un orquestador enorme.
3. **[How to Prepare for a Product/Technical Take Home Interview](https://www.youtube.com/watch?v=YrrW-pVMDEU&t=185s)** (EN, ~4 min). Aced (formerly Exponent). Empieza en 03:05 (`t=185s`), capítulo «Expect to answer follow-up questions». La review de 1 h: esperá preguntas de observabilidad y de lo que no hiciste.

<details>
<summary>Pistas (no es la solución)</summary>

- Pocas funciones bien terminadas valen más que un agente «completo» a medias.
- Un registro de cada acción que el agente propuso.
- En tu revisión: qué quedó débil y qué probarías mañana.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Elegir 2 o 3 funciones, y una cosa que decidís no hacer.
2. Programar y probar.
3. Cómo vigilarías el sistema.
4. Una revisión escrita de una página.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** Sierra, compilado Aced, 11/2026: [aced.io/guides/sierra-…](https://www.aced.io/guides/sierra-agent-engineer-interview). El loop en este repo: «Take-home. Un agente de soporte para un cliente ficticio, con una key de OpenAI. Elegís qué features hacer y respondés preguntas de observabilidad y métricas.» El README de esta ronda también anota un formato «4 h, features en un repo, después 1 h de revisión de código», atribuido a Sierra (Levels, 10/2025). No tengo acá el link de ese relato de Levels; no lo trates como texto oficial. Aced no es un comunicado de Sierra.

**Lo que reporta la fuente:** Aced: agente de soporte para un cliente ficticio, key de OpenAI, vos elegís features, preguntas de observabilidad y métricas. El README de la ronda suma el dato de 4 h + 1 h de review (Levels, 10/2025), no reencontrado en `fuentes.md` en esta pasada.

</details>

---

[← Anterior: Calidad de código](../nivel-2/05-calidad-cognition.md) · [Siguiente → Agente de recetas](01-agente-recetas-elevenlabs.md)
