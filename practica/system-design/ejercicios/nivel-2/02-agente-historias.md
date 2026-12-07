[fde](../../../../README.md) › [Práctica](../../../README.md) › [System design](../../README.md) › [Nivel 2 — Intermedio](../../README.md#nivel-2) › **02. Agente de historias**

# Agente de escritura creativa de historias

Práctica de diseño de sistemas (45 a 60 minutos) basada en un relato de una entrevista de FDE en Google, donde la pregunta fue: «¿Cómo diseñarías un agente de escritura creativa de historias?»

## La situación

*Inventado para practicar.*

Un estudio chico de contenido (no es un producto de Google) quiere un agente que, a partir de un pedido de un editor (el *brief*), arme el borrador de una historia corta, con personajes, recorrido de la trama y escenas, y que lo vaya corrigiendo con los comentarios del editor. El editor no es ingeniero. Al estudio le importa no plagiar, no inventar hechos cuando la historia está basada en algo real y poder volver a una versión anterior del texto.

### Cómo lo ve el cliente

```mermaid
flowchart LR
  Writer["Usuario escritor"] -->|"consigna, tono, límites"| Ag["Agente de historias\n(a diseñar)"]
  Ag -->|"borrador"| Writer
  Writer -->|"edita o pide otro giro"| Ag
  Policy["Límites de contenido"] -.-> Ag

```

## Qué tenés que hacer

Diseñá el agente y el sistema que lo rodea. Arrancá por la pregunta original y aclará el alcance: ¿alcanza con que escriba un cuento de una sola vez, o hace falta un flujo con herramientas (buscar información, recordar los datos fijos del mundo de la historia, revisar que todo sea coherente) y una persona que apruebe cada paso?

**Tiempo:** 45 a 60 minutos. Usá los primeros 8 a 10 minutos solo para preguntar.

## Qué tiene que incluir

*Todo esto es inventado para el ejercicio, salvo el pedido original de «diseñar un agente de escritura creativa de historias».*

**Lo que el sistema hace (requisitos funcionales):**

- Recibir el pedido del editor: género, tono, largo y restricciones.
- Proponer primero un esquema de la historia y después el borrador.
- Aceptar comentarios del editor y reescribir sin contradecir los datos fijos de la historia (el *canon*).
- Opcionalmente, consultar una «biblia» del mundo: un documento con los nombres, lugares y reglas que no pueden cambiar.

**Cómo se tiene que comportar (requisitos no funcionales):**

- Que las escenas sean coherentes entre sí.
- Que pueda explicar por qué un personaje hizo algo, citando el pedido o la biblia.
- Que un borrador de unas 1.500 palabras salga en un tiempo razonable.
- Que el costo por historia esté acotado.
- Que no se entrene con textos que el cliente no tiene permiso de usar.

**Límites:**

*Inventados.*

- Datos: la biblia del mundo es un conjunto de documentos sueltos; no hay una base de datos de relaciones armada.
- Tiempo de respuesta: el esquema en menos de 20 segundos; el borrador puede ir apareciendo de a poco mientras se escribe.
- Reglas: si el pedido dice «basado en una persona real», no se pueden inventar datos de su vida, y hay que filtrar contenido no permitido.
- Escala: es para un editor, no para 10.000 usuarios a la vez desde el primer día. Si te preguntan cómo escalarlo, lo discutís después.

## Qué suelen evaluar

En el proceso de Google para FDE que recopila este sitio, esta ronda es de sistemas con agentes y dura alrededor de una hora. No miran solo la instrucción que le das al modelo: también cómo coordinás los pasos, dónde guardás el estado, qué pasa cuando algo falla y qué papel cumple la persona. El material no incluye una rúbrica oficial. Te sirve la [plantilla de la ronda](../../README.md): aclarar, definir la versión mínima, nombrar las piezas, los riesgos, cómo lo evaluás y cómo lo lanzás.

## Para practicar más

### Preguntas que conviene hacer

- **¿El agente ayuda al editor o publica solo?** Si ayuda, el editor aprueba cada paso y el riesgo baja mucho; si publica solo, necesitás muchos más controles.
- **¿Hay personajes o un mundo que ya existe, o cada historia arranca de cero?** Si hay una saga previa, tenés que guardar esos datos fijos y consultarlos en cada escena.
- **¿Cómo van a decidir si una historia es buena?** Puede ser que el editor acepte el esquema o que alguien lea una prueba. Si todavía no tienen una forma de medirlo, proponé una.
- **¿El agente solo escribe texto o también usa otras herramientas, como buscar en internet, generar imágenes o leer en voz alta?** Cada herramienta suma piezas y riesgos al diseño.
- **¿Qué está prohibido?** Por ejemplo, plagiar, ciertos temas o datos de personas reales. Eso define los filtros que tenés que poner.

### Qué te pueden cambiar o repreguntar

*Inventados para practicar; no aparecen en el relato original.*

- En el capítulo 3, el agente contradice un dato de la biblia del mundo. ¿Cómo lo detectás y cómo lo corregís sin reescribir toda la historia?
- El editor quiere que «escriba tan bien como un autor humano, al 100%». ¿Qué le respondés y qué forma de medir le proponés?
- Ahora hay que darle servicio a 50 editores y escribir novelas enteras. ¿Qué se rompe primero: cuánto texto entra en la memoria del modelo, el costo o la coherencia?

## Para profundizar

Videos que ayudan con esta consigna:

1. **[How We Build Effective Agents: Barry Zhang, Anthropic](https://www.youtube.com/watch?v=D7_ipDqhtwk&t=151s)** (EN, ~15 min). AI Engineer. Empieza en 02:31 (`t=151s`), capítulo «When to build an agent». Cuándo tiene sentido un agente frente a un workflow más simple. El caso del video no es un escritor de historias.
2. **[Building more effective AI agents](https://www.youtube.com/watch?v=uhJJgc-0iTQ&t=510s)** (EN, ~19 min). Anthropic. Empieza en 08:30 (`t=510s`), capítulo «The value of simple agent architectures». Por qué Anthropic recomienda arrancar con arquitecturas simples.
3. **[How to Answer Any System Design Interview (The Delivery Framework)](https://www.youtube.com/watch?v=FkLAEAcQXcc&t=90s)** (EN, ~14 min). Hello Interview. Empieza en 01:30 (`t=90s`), capítulo «Functional requirements». Cómo bajar un pedido vago a requisitos funcionales, útil en un agente creativo.

<details>
<summary>Pistas (no es la solución)</summary>

- Una cadena de pasos (pedido → esquema → escenas → borrador → revisión) suele ser más fácil de evaluar que una sola instrucción gigante.
- Guardá los datos fijos del mundo en un lugar donde se puedan buscar (*retrieval*), en vez de meterlos todos en el texto que recibe el modelo.
- Para evaluar: que los nombres sean coherentes, que respete el pedido, que no invente hechos y que el editor prefiera el resultado en un grupo chico de pruebas.
- Que el editor apruebe el esquema antes de gastar en escribir el borrador largo.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Aclarar: el agente ayuda, no publica solo. Se mide por esquemas aceptados y por menos idas y vueltas con el editor.
2. Versión mínima: pedido, esquema y un capítulo, con comentarios.
3. Piezas: el coordinador de pasos (*orquestador*), una herramienta para consultar la biblia, la memoria de la sesión, el historial de versiones del borrador y una pantalla simple para el editor.
4. Calidad: lista de control de coherencia, citas de la biblia y pruebas que se repiten en cada cambio para detectar retrocesos.
5. Riesgos: que invente hechos, el costo, los sesgos y el plagio.
6. Lanzamiento: un editor y un género primero; después textos más largos y más usuarios.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado. La pregunta en forma de pregunta es la que reporta el banco; no es un enunciado oficial.

**Fuente:** Google, Reddit, relato propio, 17/04/2026. [r/interviews](https://www.reddit.com/r/interviews/comments/1snwhi7/just_intervieweed_for_the_forward_deployed/). El banco lo resume en 04/2026. Ver también [`por-empresa.md`](../../../../entrevistas/por-empresa.md) y el [banco](../../../../entrevistas/preguntas-reales.md).

**Lo que reporta la fuente:** «¿Cómo diseñarías un agente de escritura creativa de historias?»

</details>

---

[← Anterior: Deduplication store](07-deduplication-store.md) · [Siguiente → Cancelación de suscripción](08-cancelacion-suscripcion.md)
