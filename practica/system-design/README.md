[Práctica](../README.md) › **System design**

# System design (incluye apps LLM y agentes)

Si podés diseñar un sistema con requisitos funcionales y no funcionales (escala, permisos, evals, fallback humano), comunicarlo y cambiar de enfoque cuando te mueven una restricción. En FDE de IA el foco suele ser **sistemas agénticos o RAG**, no un diseño de Twitter clásico. Silver lo marca como más importante en Serie B+ y con el seniority. Fuente: [System design meta](https://docs.silver.dev/interview-ready/system-design-interviews/system-design-meta).

## Empezá acá

1. [Acortador de URLs (15–20 min)](ejercicios/nivel-1/11-acortador-urls.md)
2. [FAQ con RAG de solo lectura (20–25 min)](ejercicios/nivel-1/12-faq-solo-lectura.md)

Son calentamientos inventados, no un enunciado de un loop FDE. El [diseño resuelto del acortador](ejemplos/01-acortador-urls.md) tiene el diagrama de la **solución** (spoiler; intentá la consigna antes). El walkthrough de conciliación financiera, más enterprise, está en [case study](../case-study/ejemplos/01-conciliacion-finanzas.md).

## Ruta (nivel 1 → 4)

Los niveles son una ruta de este repo, no una rúbrica de empresa.

**Nivel 1 — Básico.** El flow de una entrevista de diseño en 15–20 min: requisitos, un diseño simple que funcione, un trade-off.

1. [Acortador de URLs](ejercicios/nivel-1/11-acortador-urls.md)
2. [FAQ de solo lectura](ejercicios/nivel-1/12-faq-solo-lectura.md)

Pasá al 2 cuando: en 15–20 min aclarás requisitos, dibujás 4–6 cajas y explicás un trade-off, grabado, sin trabarte en silencio.

**Nivel 2 — Intermedio.** Un diseño de 45 min con data model, API o un flujo de agente acotado.

1. [«Google Cars»](ejercicios/nivel-2/05-google-cars.md)
2. [Deduplication store](ejercicios/nivel-2/07-deduplication-store.md)
3. [Agente de historias](ejercicios/nivel-2/02-agente-historias.md)
4. [Cancelar una suscripción](ejercicios/nivel-2/08-cancelacion-suscripcion.md)

Pasá al 3 cuando: terminás un diseño usable en 45 min y absorbés un giro chico sin empezar de cero.

**Nivel 3 — Avanzado.** Varias tools, retrieval + intención, o «cómo shipear X».

1. [Búsqueda semántica de productos](ejercicios/nivel-3/06-busqueda-semantica-amazon.md)
2. [Asistente enterprise](ejercicios/nivel-3/04-asistente-enterprise-atlassian.md)
3. [«How would you ship x with our models»](ejercicios/nivel-3/09-ship-x-con-nuestros-modelos.md)
4. [Costo de un workload de LLM](ejercicios/nivel-3/13-costo-workload-llm.md) (inspirado en el libro, consigna inventada)

Pasá al 4 cuando: llegás a un deep dive (evals, fallo del modelo, escala o costo) con ~15 min de margen en un timer de 45–60.

> [!WARNING]
> «How would you ship x with our models» es un comentario anónimo, **sin verificar**.

**Nivel 4 — Entrevista FDE.** Agentes a escala, guardrails, monitoreo, auditoría, read/draft/write y aprobación humana.

1. [Agente de fraude con auditoría](ejercicios/nivel-4/03-agente-fraude-auditoria.md)
2. [Conciliación en finanzas](ejercicios/nivel-4/10-conciliacion-finanzas.md) (caso inventado)
3. [Sistemas agénticos: escala y loops](ejercicios/nivel-4/01-sistemas-agenticos-google.md)

Pasá cuando: dos simulacros cronometrados cubren permisos, evals y un rollout chico, y el debrief no dice «me fui a la solución sin preguntar».

## Plantilla

1. Aclarar usuarios, job-to-be-done y métrica de éxito.
2. Alcance: qué entra en un MVP de 1–2 semanas.
3. Flujo y componentes (ingesta, retrieval, agente, tools, store, UI mínima).
4. Permisos: read / draft / write; aprobación humana; ACL; audit trail.
5. Evals y qué pasa cuando el modelo falla (fallback, humano en el circuito).
6. Observabilidad (traces) y riesgos (loops, alucinación, costo).
7. Rollout: piloto, no escritura en sistemas core el día uno.

Relatos: [preguntas reales](../../entrevistas/preguntas-reales.md) (System design LLM). Materiales: [`materiales.md`](materiales.md). Log: [`intentos/LOG.template.md`](intentos/LOG.template.md).

---

[← DSA / live coding](../dsa/README.md) · [Case study →](../case-study/README.md)
