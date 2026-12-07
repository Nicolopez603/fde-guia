[fde](../../../../README.md) › [Práctica](../../../README.md) › [Case study](../../README.md) › [Nivel 2 — Intermedio](../../README.md#nivel-2) › **03. Analistas e investigaciones**

# Asignar analistas a investigaciones por expertise y disponibilidad

Un caso de 45 minutos a partir de un relato de Palantir. La frase entre comillas es la que reportó el candidato; el resto está armado para practicar.

## La situación

*Inventado a partir de esa frase.* Un equipo de investigaciones (genérico) recibe casos nuevos. Tiene analistas con distintas especialidades (por ejemplo fraude, investigación con fuentes públicas o finanzas) y con horarios distintos. Hoy un líder del equipo reparte los casos a mano por chat. No uses un caso real de un empleador.

### Cómo lo ve el cliente

```mermaid
flowchart LR
  Caso["Investigación nueva"] --> Sistema["Asignación de analistas\n(a especificar)"]
  Analistas["Analistas\n(expertise, agenda)"] --> Sistema
  Sistema -->|"quién toma el caso"| Analistas
  Sistema -->|"estado y bordes"| Lead["Lead de la mesa"]

```

## Qué tenés que hacer

La consigna reportada es: «Build a system that assigns analysts to investigations based on expertise and availability» (armá un sistema que asigne analistas a investigaciones según su especialidad y disponibilidad).

Convertila en una especificación: qué datos se guardan, qué operaciones ofrece el sistema (sus APIs) y qué casos raros hay que contemplar. Antes de diseñar, aclará qué quieren decir con «especialidad» y con «disponibilidad».

**Tiempo:** 45 minutos. Los primeros 10, solo para preguntar.

## Qué tiene que incluir

**Lo que el sistema tiene que hacer:**

- Cargar una investigación nueva, con su tema, su urgencia y las especialidades que necesita.
- Ver qué analistas están libres y en qué se especializan.
- Proponer o asignar un analista.
- Reasignar el caso si alguien se enferma.

**Condiciones que tiene que cumplir:**

- Ningún caso puede quedar sin responsable.
- No se puede asignar a alguien que no está trabajando.
- El líder del equipo puede cambiar cualquier asignación.

**Límites** (*inventados*): los datos salen de un listado de analistas y un tablero de casos, que pueden no estar perfectos. La asignación tiene que pasar en el momento, en segundos. El contenido de las investigaciones puede ser sensible, así que hay que controlar quién ve qué. Es para un equipo, no para toda la organización.

## Qué suelen evaluar

El relato pide convertir un pedido vago en una especificación concreta (datos, operaciones y casos raros). Es el centro de la *decomposition* de Palantir. Usá los primeros 10 minutos para preguntar.

## Para practicar más

### Preguntas que conviene hacer

- **¿Un caso puede tener varios analistas? ¿Hay un responsable principal?** Cambia cómo guardás la asignación.
- **¿La especialidad es una lista fija o se deduce de los casos que cada uno ya hizo?** Una lista fija es mucho más simple para empezar.
- **¿La disponibilidad es solo el horario o también cuánto trabajo tiene cada uno?** Alguien puede estar en horario pero tener diez casos abiertos.
- **¿El sistema asigna solo o sugiere y una persona decide?** Sugerir es más fácil de aceptar para el equipo y menos riesgoso.
- **¿Qué pasa con un caso que no encaja con nadie?** Tiene que haber un camino para eso, aunque sea avisarle al líder.

### Qué te pueden cambiar o repreguntar

- Un analista clave se va en medio de un caso.
- Llegan 20 casos al mismo tiempo por un incidente grande.
- Un cambio (*inventado*): el líder quiere que el sistema no asigne solo, sino que solo sugiera.

## Para profundizar

Videos que ayudan con esta consigna:

1. **[How to Answer Any System Design Interview (The Delivery Framework)](https://www.youtube.com/watch?v=FkLAEAcQXcc&t=51s)** (EN, ~14 min). Hello Interview. Empieza en 00:51 (`t=51s`), capítulo «The Delivery Framework». De un pedido de una frase a entidades, API y un diseño que se puede discutir.
2. **[FDE Mock Interview: How Would You Tackle SF Homelessness?](https://www.youtube.com/watch?v=fOLS2Hoougo&t=122s)** (EN, ~32 min). Aced (formerly Exponent). Empieza en 02:02 (`t=122s`), capítulo «Clarifying the problem scope». Cómo no irse a la solución en el minuto uno.

<details>
<summary>Pistas (no es la solución)</summary>

- Piezas del modelo: analista, especialidad, investigación, asignación, turno o disponibilidad.
- Operaciones: crear una investigación, pedir sugerencias, asignar, reasignar.
- Casos raros: nadie disponible, una especialidad que no existe, choque de horarios, un caso confidencial que solo algunos pueden ver.
- La primera versión puede ser una lista de sugerencias ordenadas, sin asignación automática.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Aclarar especialidad, disponibilidad y si asigna solo.
2. Modelo de datos.
3. Operaciones del sistema.
4. Casos raros y cómo se recalcula.
5. Primera versión y cómo interviene el líder.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna original (según fuente) en la frase citada; el resto, reconstruida / ejemplo parecido inventado.

**Fuente:** Palantir, relato propio, 15/03/2026. Reddit r/InterviewCoderHQ: [reddit.com/r/InterviewCoderHQ/comments/1ruqmm3/…](https://www.reddit.com/r/InterviewCoderHQ/comments/1ruqmm3/palantir_swe_interview_breakdown/). El banco: 03/2026. [banco](../../../../entrevistas/preguntas-reales.md).

**Lo que reporta la fuente:** «Build a system that assigns analysts to investigations based on expertise and availability»: pasarlo a spec con modelos de datos, contratos de API y casos borde.

</details>

---

[← Anterior: Priorizar tickets](../nivel-1/10-priorizar-tickets.md) · [Siguiente → Sistema interno tipo LinkedIn](04-sistema-interno-linkedin.md)
