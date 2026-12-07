[fde](../../../../README.md) › [Práctica](../../../README.md) › [Case study](../../README.md) › [Nivel 4 — Nivel entrevista FDE real](../../README.md#nivel-4) › **08. Red de clínicas**

# Red de clínicas (caso inventado, estilo Palantir hospital)

Un caso de práctica **inventado**, con la misma forma que el [caso del hospital de Palantir](../nivel-3/01-hospital-habitaciones.md): un problema vago y un cambio de requisitos en el medio.

## La situación

Una red de 4 clínicas de una ciudad mediana (inventada; no uses datos reales). Tiene un sistema de turnos viejo, que no permite que otros programas se conecten y que solo exporta una planilla (un archivo CSV) a la noche. También tiene un número de WhatsApp Business y 60 médicos con agendas distintas. La dirección médica quiere «coordinar mejor los turnos».

### Cómo lo ve el cliente

```mermaid
flowchart LR
  Sede1["Sede A"] --> Red["Red de clínicas\n(caso inventado)"]
  Sede2["Sede B"] --> Red
  Turnos["Turnos y cobertura"] --> Red
  Dir["Dirección médica"] -->|"pide coordinar mejor"| Red
  Giro["Giro a mitad de caso\n(IT no escribe / cobertura)"] -.-> Red

```

## Qué tenés que hacer

¿Qué construirías? Partí el problema en piezas en 45 minutos.

A mitad del caso aparece un cambio (ya forma parte del ejercicio): sistemas no te deja escribir en el sistema de turnos, y la dirección quiere que también se verifique la cobertura de la obra social de cada paciente.

**Tiempo:** 45 minutos. Los primeros 10, solo para preguntar.

## Qué tiene que incluir

- Preguntá qué entienden por «ausentismo» (pacientes que no vienen al turno), cuánto es hoy y quién lo mide.
- Las piezas del modelo: paciente, turno, médico, sede y obra social.
- Tené en cuenta que los datos llegan con un día de atraso.
- Una primera versión posible: mandar recordatorios y pedir confirmaciones por WhatsApp, leyendo la planilla de la noche, sin escribir en el sistema de turnos.
- Qué puede fallar: turnos duplicados, cambios en el mismo día y pacientes que responden algo distinto de «sí» o «no».

**Límites:** los datos salen de la planilla que se exporta a la noche (con un día de atraso) y el canal es WhatsApp. Los recordatorios pueden salir todos juntos una vez por día; no hace falta tiempo real. Son datos de salud: el bot no maneja historias clínicas, y no uses datos reales. Alcance: las 4 sedes, un solo canal.

## Qué suelen evaluar

Es un caso de práctica, no una entrevista real. Sirve para ensayar cómo te adaptás al cambio (no poder escribir y sumar la obra social) y para no saltar directo a la arquitectura. Ver la [guía de la ronda](../../README.md).

## Para practicar más

### Preguntas que conviene hacer

- **¿Qué es «ausentismo» para ellos y quién lo mide?** Es la métrica que tu propuesta tiene que mover.
- **¿Cuánto esperan hoy los pacientes en el teléfono?** Puede ser otro problema a resolver, o la causa del ausentismo.
- **¿La planilla de la noche incluye los turnos cancelados ese mismo día?** Si no, vas a mandar recordatorios de turnos que ya no existen.
- **¿Sistemas va a permitir escribir en algún momento?** Define si la primera versión puede ir más allá de leer.
- **¿Qué pasa si el paciente responde algo que no es «sí» o «no»?** Alguien tiene que leer esas respuestas.

### Qué te pueden cambiar o repreguntar

- **Esto ya es parte del caso:** sistemas no te deja escribir, y piden verificar la obra social. Ajustá la primera versión: tal vez la obra social queda para una segunda etapa, o se verifica a mano con una lista.
- Un médico cambia su agenda después de que se exportó la planilla.

## Para profundizar

Videos que ayudan con esta consigna:

1. **[FDE Mock Interview: How Would You Tackle SF Homelessness?](https://www.youtube.com/watch?v=fOLS2Hoougo&t=815s)** (EN, ~32 min). Aced (formerly Exponent). Empieza en 13:35 (`t=815s`), capítulo «Refining strategy and challenges». Caso con giro: cómo reformular y seguir. El hospital/clínica de esta página es inventado.
2. **[How to Answer Any System Design Interview (The Delivery Framework)](https://www.youtube.com/watch?v=FkLAEAcQXcc&t=706s)** (EN, ~14 min). Hello Interview. Empieza en 11:46 (`t=706s`), capítulo «FAQ: interruptions, staff level, the whiteboard». Qué hacer cuando te interrumpen o te cambian el alcance.
3. **[What is a Forward Deployed Engineer? (with Founding Rippling FDE)](https://www.youtube.com/watch?v=Ck-LeYlAVbY&t=549s)** (EN, ~38 min). Aced (formerly Exponent). Empieza en 09:09 (`t=549s`), capítulo «Discovery and strategy». Discovery con un stakeholder no técnico.

<details>
<summary>Pistas (no es la solución)</summary>

- Una buena primera versión: recordatorios y confirmaciones leyendo la planilla, sin escribir en el sistema de turnos.
- No prometas verificar todas las obras sociales si no hay un padrón confiable.
- Qué puede fallar: turnos duplicados, cambios del mismo día y respuestas libres del paciente.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Preguntar por el ausentismo, cómo se mide y qué trae la planilla.
2. Piezas del modelo y el día de atraso en los datos.
3. Primera versión: recordatorios, sin escribir en el sistema.
4. El cambio: obra social y no poder escribir; rearmar el alcance.
5. Riesgos y próximo paso.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado (caso enteramente inventado).

**Fuente:** Caso inventado de este repo, 27/11/2026, con la forma del [hospital de Palantir](../nivel-3/01-hospital-habitaciones.md). No es una pregunta real.

**Lo que reporta la fuente:** No hay fuente de entrevista. El caso inventado del repo: una red de 4 clínicas de una ciudad mediana quiere bajar el ausentismo y la espera telefónica; sistema de turnos viejo sin API que exporta un CSV a la noche; WhatsApp Business; 60 médicos con agendas distintas. Giro: IT no da escritura y la dirección quiere validar coberturas de obra social.

</details>

---

[← Anterior: SOW de una página](../nivel-3/11-sow-una-pagina.md) · [Siguiente → Automotriz y agentes](05-automotriz-agentes.md)
