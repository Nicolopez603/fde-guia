[Práctica](../README.md) › **System design**

# Diseño de sistemas (incluye aplicaciones con modelos de lenguaje y agentes)

En esta ronda se evalúa si podés diseñar un sistema a partir de lo que tiene que hacer (requisitos funcionales) y de cómo se tiene que comportar (requisitos no funcionales: escala, permisos, cómo se evalúa, qué pasa cuando hay que derivar a una persona), si sabés explicarlo, y si cambiás de enfoque cuando te mueven una restricción. En puestos de FDE de empresas de IA, el foco suele estar en **sistemas con agentes o que buscan en documentos antes de responder (*RAG*)**, más que en el diseño clásico de una red social como Twitter. Según el material, esta ronda pesa más en empresas ya grandes (las que pasaron una ronda de inversión Serie B o posterior) y en puestos de más experiencia.

## Empezá acá

1. [Acortador de direcciones web (15 a 20 minutos)](ejercicios/nivel-1/11-acortador-urls.md)
2. [Bot de preguntas frecuentes que solo lee (20 a 25 minutos)](ejercicios/nivel-1/12-faq-solo-lectura.md)

Son calentamientos inventados, no consignas de una entrevista real de FDE. El [diseño resuelto del acortador](ejemplos/01-acortador-urls.md) tiene el diagrama de la **solución** (es spoiler: intentá la consigna antes). El ejemplo resuelto de conciliación financiera, más parecido a un caso de empresa grande, está en [case study](../case-study/ejemplos/01-conciliacion-finanzas.md).

## Ruta (del nivel 1 al 4)

Los niveles son una ruta que armamos para este sitio, no una rúbrica de ninguna empresa.

<a id="nivel-1"></a>

### Nivel 1. Básico

El recorrido de una entrevista de diseño en 15 a 20 minutos: requisitos, un diseño simple que funcione y una decisión con sus pros y contras.

1. [Acortador de direcciones web](ejercicios/nivel-1/11-acortador-urls.md)
2. [Bot de preguntas frecuentes que solo lee](ejercicios/nivel-1/12-faq-solo-lectura.md)

**Pasá al nivel 2 cuando**, grabándote, en 15 a 20 minutos aclares los requisitos, dibujes 4 a 6 cajas y expliques una decisión con sus pros y contras, sin quedarte trabado en silencio.

<a id="nivel-2"></a>

### Nivel 2. Intermedio

Un diseño de 45 minutos con modelo de datos, las operaciones del servicio (la API) o el recorrido acotado de un agente.

1. [«Google Cars»](ejercicios/nivel-2/05-google-cars.md)
2. [Almacén que detecta duplicados](ejercicios/nivel-2/07-deduplication-store.md)
3. [Agente que escribe historias](ejercicios/nivel-2/02-agente-historias.md)
4. [Cancelar una suscripción](ejercicios/nivel-2/08-cancelacion-suscripcion.md)

**Pasá al nivel 3 cuando** termines un diseño que se pueda usar en 45 minutos y puedas sumar un cambio chico sin empezar de cero.

<a id="nivel-3"></a>

### Nivel 3. Avanzado

Varias herramientas conectadas, búsqueda ajustada a la intención del usuario, o «cómo lanzarías X».

1. [Búsqueda semántica de productos](ejercicios/nivel-3/06-busqueda-semantica-amazon.md)
2. [Asistente para una empresa grande](ejercicios/nivel-3/04-asistente-enterprise-atlassian.md)
3. [«How would you ship X with our models» (cómo lanzarías X con nuestros modelos)](ejercicios/nivel-3/09-ship-x-con-nuestros-modelos.md) (consigna inventada)
4. [Costo de un sistema que usa un modelo de lenguaje](ejercicios/nivel-3/13-costo-workload-llm.md) (inspirado en el libro, consigna inventada)

**Pasá al nivel 4 cuando**, con un reloj de 45 a 60 minutos, llegues a profundizar en un tema (evaluación, fallas del modelo, escala o costo) y todavía te sobren unos 15 minutos.

> [!NOTE]
> «How would you ship X with our models» es una consigna inventada para practicar; no sale de un relato verificado.

<a id="nivel-4"></a>

### Nivel 4. Como en una entrevista de FDE

Agentes a escala, con controles, vigilancia, registro para auditoría, niveles de permiso (leer, preparar un borrador, ejecutar) y aprobación de una persona.

1. [Agente que revisa fraudes, con auditoría](ejercicios/nivel-4/03-agente-fraude-auditoria.md)
2. [Conciliación en finanzas](ejercicios/nivel-4/10-conciliacion-finanzas.md) (caso inventado)
3. [Sistemas con agentes: escala y ciclos sin fin](ejercicios/nivel-4/01-sistemas-agenticos-google.md)

**Ya estás listo cuando** hagas dos simulacros con reloj que cubran permisos, evaluación y un lanzamiento chico, y al revisarlos no aparezca «me fui a la solución sin preguntar».

## Plantilla

1. Aclarar quién lo usa, qué problema le resuelve y cómo se mide el éxito.
2. Alcance: qué entra en una primera versión de 1 a 2 semanas.
3. El recorrido y las piezas: carga de datos, búsqueda, agente, herramientas, almacenamiento y una pantalla mínima.
4. Permisos: leer, preparar borradores o ejecutar; aprobación de una persona; quién puede ver qué; y registro para auditoría.
5. Evaluación, y qué pasa cuando el modelo se equivoca (un plan B, o derivar a una persona).
6. Cómo vas a ver qué hace el sistema (registros de cada paso) y los riesgos: ciclos sin fin, respuestas inventadas y costo.
7. Lanzamiento: una prueba piloto, sin modificar los sistemas centrales del cliente el primer día.

Preguntas que reportaron los candidatos: [banco de preguntas](../../entrevistas/preguntas-reales.md) (sección de diseño de sistemas con modelos de lenguaje). Materiales: [`materiales.md`](materiales.md). Para anotar cada práctica: [plantilla de registro](../log-de-intentos.md).

---

[← DSA / live coding](../dsa/README.md) · [Case study →](../case-study/README.md)
