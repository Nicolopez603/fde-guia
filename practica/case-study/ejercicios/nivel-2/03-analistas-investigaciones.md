[fde](../../../../README.md) › [Práctica](../../../README.md) › [Case study](../../README.md) › [Nivel 2 — Intermedio](../../README.md#nivel-2) › **03. Analistas e investigaciones**

# Asignar analistas a investigaciones por expertise y disponibilidad

Case / decomposition de 45 min. La frase entre comillas es la que reporta la fuente; el resto es un ejemplo reconstruido para practicar.

**Nivel 2 — Intermedio** · [Ruta de la ronda](../../README.md#nivel-2)

## Contexto del cliente

*Inventado para practicar, alrededor de esa frase.* Un equipo de investigaciones (genérico) recibe casos y tiene analistas con especialidades (por ejemplo fraude, OSINT, finanzas) y calendarios distintos. Hoy un lead asigna a mano por chat. No uses un caso real de un empleador.

## Para entender la consigna

### Escenario, como lo ve el cliente

```mermaid
flowchart LR
  Caso["Investigación nueva"] --> Sistema["Asignación de analistas\n(a especificar)"]
  Analistas["Analistas\n(expertise, agenda)"] --> Sistema
  Sistema -->|"quién toma el caso"| Analistas
  Sistema -->|"estado y bordes"| Lead["Lead de la mesa"]

```

### Videos

1. **[How to Answer Any System Design Interview (The Delivery Framework)](https://www.youtube.com/watch?v=FkLAEAcQXcc&t=51s)** (EN, ~14 min). Hello Interview. Empieza en 00:51 (`t=51s`), capítulo «The Delivery Framework». De un pedido de una frase a entidades, API y un diseño que se puede discutir.
2. **[FDE Mock Interview: How Would You Tackle SF Homelessness?](https://www.youtube.com/watch?v=fOLS2Hoougo&t=122s)** (EN, ~32 min). Aced (formerly Exponent). Empieza en 02:02 (`t=122s`), capítulo «Clarifying the problem scope». Cómo no irse a la solución en el minuto uno.

## El pedido

Partí de la consigna citada. Pasala a una spec: modelos de datos, contratos de API y casos borde, como dice el banco. Aclará qué significa «expertise» y «availability» antes de diseñar.

## Requisitos

Funcionales: ingresar una investigación (tema, urgencia, skills pedidos); ver analistas libres y su expertise; proponer o asignar; reasignar si alguien se enferma.

No funcionales: no dejar un caso sin dueño; no asignar a alguien que no está; un lead puede override.

## Restricciones

*Inventadas.* Datos: un directorio de analistas y un tablero de casos, no necesariamente un HRIS perfecto. Latencia: asignar en el momento (segundos). Compliance: el contenido de la investigación puede ser sensible; ACL. Presupuesto: un equipo, no toda la org.

## Preguntas que deberías hacer

- ¿Un caso puede tener varios analistas? ¿Hay un «owner»?
- ¿Expertise es una lista fija o se infiere de casos previos?
- ¿Availability es calendario, o también carga actual?
- ¿La asignación es automática o una sugerencia?
- ¿Qué pasa con un caso que no matchea a nadie?

## Qué suele evaluar el entrevistador

La fuente pide bajar un prompt vago a spec (datos, API, bordes). Es el oficio de la decomp de Palantir. 10 min para preguntar.

## Giros y repreguntas

- Un analista clave se va al medio de un caso.
- Llegan 20 casos a la vez (un incidente).
- Giro (*inventado*): el lead quiere que el sistema no asigne solo, solo sugiera.

## Tiempo

**45 min.** Los primeros **10 solo para preguntar.**

<details>
<summary>Pistas (no es la solución)</summary>

- Entidades: Analyst, Skill, Investigation, Assignment, Shift/Availability.
- APIs: POST /investigations, GET /suggestions, POST /assignments, POST /reassign.
- Bordes: nadie disponible, skill que no existe, conflicto de horario, caso confidencial que solo puede ver un subconjunto.
- El MVP puede ser un GET de sugerencias ranqueadas, no un asignador automático.

</details>

<details>
<summary>Esquema de respuesta posible (solo outline)</summary>

1. Aclarar expertise, availability y si es auto-assign.
2. Modelo de datos.
3. Contratos de API.
4. Casos borde y un recálculo.
5. MVP y override del lead.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna original (según fuente) en la frase citada; el resto, reconstruida / ejemplo parecido inventado.

**Fuente:** Palantir, relato propio, 15/03/2026. Reddit r/InterviewCoderHQ: [reddit.com/r/InterviewCoderHQ/comments/1ruqmm3/…](https://www.reddit.com/r/InterviewCoderHQ/comments/1ruqmm3/palantir_swe_interview_breakdown/). El banco: 03/2026. [banco](../../../../entrevistas/preguntas-reales.md).

**Lo que reporta la fuente:** «Build a system that assigns analysts to investigations based on expertise and availability»: pasarlo a spec con modelos de datos, contratos de API y casos borde.

</details>

---

[← Anterior: Priorizar tickets](../nivel-1/10-priorizar-tickets.md) · [Siguiente → Sistema interno tipo LinkedIn](04-sistema-interno-linkedin.md)
