[fde](../../../../README.md) › [Práctica](../../../README.md) › [Take-home](../../README.md) › [Nivel 3 — Avanzado](../../README.md#nivel-3) › **02. Features en un repo**

# Take-home: features en un repo de soporte agéntico + review

Práctica de take-home a partir de relatos de Sierra. Hay más de un formato reportado; esta consigna reconstruye un entregable de práctica sin unificarlos como si fueran el mismo examen oficial.

**Nivel 3 — Avanzado** · [Ruta de la ronda](../../README.md#nivel-3)

## Contexto del cliente

*Inventado.* Un cliente ficticio (una fintech chica) quiere un agente de soporte que pueda consultar el estado de una suscripción y tomar un pedido de cancelación (sin ejecutarla solo). Te dan (o armás) un repo base con un esqueleto y una API key de un modelo.

## Para entender la consigna

### Escenario, como lo ve el cliente

```mermaid
flowchart LR
  User["Usuario de soporte"] --> Ag["Agente de soporte\n(repo base + features que elijas)"]
  Billing["Estado de suscripción"] --> Ag
  Ag -->|"consulta / pedido de cancelación\nsin ejecutarla solo"| User
  Ag --> Metrics["Observabilidad y métricas"]
  Review["Self-review de 1 h"] --> Ag

```

### Videos

1. **[How to Prepare for a Product/Technical Take Home Interview](https://www.youtube.com/watch?v=YrrW-pVMDEU&t=60s)** (EN, ~4 min). Aced (formerly Exponent). Empieza en 01:00 (`t=60s`), capítulo «Understand your assignment». Elegir features y comunicar el recorte, el corazón del relato de Sierra/Aced.
2. **[Building more effective AI agents](https://www.youtube.com/watch?v=uhJJgc-0iTQ&t=510s)** (EN, ~19 min). Anthropic. Empieza en 08:30 (`t=510s`), capítulo «The value of simple agent architectures». Un agente de soporte no hace falta que sea un orquestador enorme.
3. **[How to Prepare for a Product/Technical Take Home Interview](https://www.youtube.com/watch?v=YrrW-pVMDEU&t=185s)** (EN, ~4 min). Aced (formerly Exponent). Empieza en 03:05 (`t=185s`), capítulo «Expect to answer follow-up questions». La review de 1 h: esperá preguntas de observabilidad y de lo que no hiciste.

## El pedido

Elegí un conjunto chico de features, implementalas, documentá cómo correrlo, y dejá notas de observabilidad y métricas (qué loguearías, qué alertarías). Después hacé un self-review de 1 h como si te lo preguntaran en una call.

## Requisitos

Funcionales: al menos dos features de punta a punta; el agente no ejecuta un side effect irreversible sin confirmación.

No funcionales: README, tests, nada de keys en git, una página o un doc de métricas.

## Restricciones

Timebox de práctica: 4 h de implementación + 1 h de review (el plazo de 4 h está en el README de la ronda, no en el párrafo de Aced transcrito en el loop). Sin datos de un cliente real.

## Preguntas que deberías hacer

- ¿Cuántas features son «suficientes»?
- ¿Hay que hospedarlo?
- ¿La review es del código, del diseño, o de las métricas?

## Qué suele evaluar el entrevistador

Criterios de [esta ronda](../../README.md) + lo que Aced atribuye: elección de features y observabilidad. No es rúbrica oficial de Sierra.

## Giros y repreguntas

- En la review te preguntan: «¿cómo sabés que el agente no canceló de más?».
- El plazo se acaba: ¿qué recortás?

## Tiempo

4 h + 1 h de self-review, como práctica.

<details>
<summary>Pistas (no es la solución)</summary>

- Pocas features bien cerradas ganan a un agente «completo» a medias.
- Audit log de las acciones propuestas.
- El self-review: qué está débil y qué testearías mañana.

</details>

<details>
<summary>Esquema de respuesta posible (solo outline)</summary>

1. Elegir 2–3 features y un no-goal.
2. Implementar + tests.
3. Observabilidad.
4. Self-review escrito de 1 página.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** Sierra, compilado Aced, 11/2026: [aced.io/guides/sierra-…](https://www.aced.io/guides/sierra-agent-engineer-interview). El loop en este repo: «Take-home. Un agente de soporte para un cliente ficticio, con una key de OpenAI. Elegís qué features hacer y respondés preguntas de observabilidad y métricas.» El README de esta ronda también anota un formato «4 h, features en un repo, después 1 h de revisión de código», atribuido a Sierra (Levels, 10/2025). No tengo acá el link de ese relato de Levels; no lo trates como texto oficial. Aced no es un comunicado de Sierra.

**Lo que reporta la fuente:** Aced: agente de soporte para un cliente ficticio, key de OpenAI, vos elegís features, preguntas de observabilidad y métricas. El README de la ronda suma el dato de 4 h + 1 h de review (Levels, 10/2025), no reencontrado en `fuentes.md` en esta pasada.

</details>

---

[← Anterior: Calidad de código](../nivel-2/05-calidad-cognition.md) · [Siguiente → Agente de recetas](01-agente-recetas-elevenlabs.md)
