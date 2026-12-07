[fde](../../../../README.md) › [Práctica](../../../README.md) › [System design](../../README.md) › [Nivel 1 — Básico](../../README.md#nivel-1) › **12. FAQ de solo lectura**

# Calentamiento: un FAQ con RAG de solo lectura (20–25 min)

Un ejercicio inventado que sirve de puente entre un diseño clásico y el mundo FDE: un bot que **solo lee** un conjunto de documentos y siempre dice de dónde sacó la respuesta. No puede escribir ni modificar nada en otros sistemas. No es el relato de ninguna empresa.

## La situación

Tenés entre 20 y 25 minutos. Un área de la misma empresa (un «cliente» interno, inventado) quiere un bot que responda preguntas frecuentes sobre un manual de 200 páginas.

### Cómo lo ve el cliente

```mermaid
flowchart LR
  Emp["Empleado"] -->|"pregunta"| Bot["Bot de FAQ\n(a diseñar)"]
  Manual["Manual de 200 páginas\n(solo lectura)"] --> Bot
  Bot -->|"respuesta + cita / no sé"| Emp
  Bot -.->|"escala si no está en el manual"| Humano["Humano de soporte"]

```

## Qué tenés que hacer

Diseñá un sistema que responda preguntas sobre un conjunto de documentos que no cambia, que muestre el pasaje del manual de donde sacó la respuesta y que diga «no sé» cuando la respuesta no está en el manual. Solo lee: no toca ningún otro sistema. Definí también una forma simple de medir si funciona (por ejemplo, 10 preguntas con su respuesta correcta) y qué pasa cuando el bot no puede responder (derivar a una persona).

**Tiempo:** 20 a 25 minutos.

## Qué tiene que incluir

- Cómo se carga el manual al sistema.
- Cómo se buscan los pasajes que sirven para cada pregunta (*retrieval*).
- Cómo se genera la respuesta y cómo se cita el pasaje.
- Cuándo el bot prefiere no responder.
- Una evaluación chica.
- La garantía de que el bot no escribe en ningún sistema.

**Límites:** 20 a 25 minutos, con un manual que no cambia. No inventes números como «95% de precisión».

## Qué suelen evaluar

Si te animás a recortar el alcance a un bot que solo lee, y si mencionás cómo lo vas a evaluar y cuándo debe abstenerse. No buscan un sistema con ocho agentes coordinados.

## Para practicar más

### Preguntas que conviene hacer

- **¿Quién mantiene el manual y cada cuánto cambia?** Si cambia seguido, tenés que pensar cómo se actualiza lo que el bot sabe.
- **¿Qué es peor para ustedes: que el bot diga «no sé» o que invente una respuesta?** Casi siempre es peor inventar, y eso justifica que el bot se abstenga cuando duda.
- **¿El manual tiene datos sensibles?** Si los tiene, hay que pensar quién puede hacerle preguntas al bot y qué puede ver cada uno.

### Qué te pueden cambiar o repreguntar

Si terminás antes, agregá un caso difícil o una pregunta de seguimiento chica (por ejemplo, dos partes del manual que se contradicen). No hace falta que sea un giro de una entrevista real.

## Para profundizar

Videos que ayudan con esta consigna:

1. **[AI Engineer System Design Interview: Design a RAG System](https://www.youtube.com/watch?v=Gvqu0YXxlto&t=47s)** (EN, ~11 min). DataInterview. Empieza en 00:47 (`t=47s`), capítulo «What RAG is». Qué es un RAG y un caso de asistente sobre documentación, cercano a un FAQ de solo lectura.
2. **[AI Engineer System Design Interview: Design a RAG System](https://www.youtube.com/watch?v=Gvqu0YXxlto&t=588s)** (EN, ~11 min). DataInterview. Empieza en 09:48 (`t=588s`), capítulo «Follow-up 2: Evaluation». Follow-up de evaluación, útil para el eval informal de esta consigna.
3. **[System design meta - Preview de system design](https://www.youtube.com/watch?v=MHyvYBaSTPQ)** (ES, ~3 min). Preview en español de cómo se evalúa una ronda de system design (~3 min, sin capítulos).

<details>
<summary>Pistas (no es la solución)</summary>

- Partir el manual en fragmentos (*chunks*), convertir cada uno en un vector que representa su significado (*embedding*), buscar los fragmentos más parecidos a la pregunta (*top-k*) y usar una instrucción que obligue al modelo a citar.
- Si los fragmentos encontrados se parecen poco a la pregunta, responder «no sé».
- Un canal para derivar la pregunta a una persona.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Para qué lo quieren usar de verdad (qué problema le resuelve al empleado).
2. El recorrido de una pregunta, solo con lectura.
3. La evaluación con 10 preguntas.
4. Qué pasa cuando el bot no sabe.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado (calentamiento, no sale de una entrevista real de FDE).

**Fuente:** Calentamiento inventado de esta ronda. La idea de «no escribir en el core el día uno» aparece en la [plantilla](../../README.md) y en los casos de fraude/conciliación; acá se practica en chiquito. Intro a system design de apps con LLM, que suele aparecer más adelante en un recorrido de system design.

**Lo que reporta la fuente:** No aplica: no es un relato de entrevista. Es un calentamiento de esta ronda.

> [!NOTE]
> **Calentamiento inventado.** No es una consigna que alguien haya reportado en una entrevista real de FDE. Sirve para subir de a poco, no para afirmar que una empresa lo pregunta así.

</details>

---

[← Anterior: Acortador de URLs](11-acortador-urls.md) · [Siguiente → Google Cars](../nivel-2/05-google-cars.md)
