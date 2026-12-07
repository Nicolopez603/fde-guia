[fde](../../../../README.md) › [Práctica](../../../README.md) › [System design](../../README.md) › [Nivel 3 — Avanzado](../../README.md#nivel-3) › **06. Búsqueda semántica**

# Búsqueda semántica de productos de Amazon para ChatGPT

Práctica de diseño de sistemas, o de defensa de un trabajo para hacer en casa (*take-home*), basada en un relato de una entrevista de FDE en OpenAI de mayo de 2026: una búsqueda por significado (*búsqueda semántica*) sobre productos de Amazon para que la use ChatGPT, y qué tan precisa tiene que ser según lo que busca el usuario. Como diseño son 45 a 60 minutos; el trabajo para casa va aparte.

## La situación

*El tema (productos de Amazon y ChatGPT) sí está en el relato. El usuario y las métricas de abajo son un recorte inventado para practicar.*

Un usuario le pide a ChatGPT algo como «necesito un regalito para una persona que empieza a correr» o «el cable exacto para este modelo». El sistema tiene que encontrar productos y devolver algo útil: a veces muchas opciones distintas, a veces un único producto exacto. En esta práctica no tenés el catálogo real de Amazon: usá un conjunto chico de productos y aclaralo.

### Cómo lo ve el cliente

```mermaid
flowchart LR
  User["Usuario en un chat\ntipo ChatGPT"] -->|"query vaga o específica"| Search["Búsqueda semántica\n(a diseñar)"]
  Catalog["Catálogo de productos"] --> Search
  Search -->|"productos ranqueados\n+ señal de especificidad"| User

```

## Qué tenés que hacer

Diseñá la búsqueda (y, si lo hacés como trabajo para casa, programá una parte). El punto que el relato marca para la defensa es **qué tan específica tiene que ser la búsqueda según lo que quiere el usuario**. Explicá cómo detectás o deducís esa intención, y cómo cambia la forma de buscar: traer muchas opciones variadas o un producto exacto (un código de producto, o *SKU*).

**Tiempo:** como diseño, 45 a 60 minutos. Como trabajo para casa, mirá la [consigna hermana](../../../take-home/ejercicios/nivel-4/03-busqueda-semantica-amazon.md).

## Qué tiene que incluir

**Lo que el sistema hace (requisitos funcionales).** La idea de ajustar según la intención sí viene del relato; el detalle es inventado.

- Cargar y organizar un conjunto de productos (título, características, descripción) para poder buscarlos.
- Recibir un pedido escrito con palabras normales y devolver una lista ordenada de productos.
- Ajustar qué tan cerrada es la búsqueda según la intención: explorar opciones o encontrar algo preciso.
- Poder explicar cada decisión de diseño: por qué buscar por significado, por qué filtrar por campos fijos o por qué combinar las dos cosas.

**Cómo se tiene que comportar (requisitos no funcionales):** que haya una aplicación o un servicio que funcione de verdad; que responda en un tiempo razonable con un catálogo chico; que nunca muestre un producto que no está en el catálogo.

**Límites:**

*Inventados, salvo lo de «código y aplicación funcionando», que sí está en el relato.*

- Datos: una copia o una parte de un catálogo, no la conexión real con Amazon ni datos que no puedas compartir. Nada de contraseñas o claves en el repositorio.
- Tiempo de respuesta: con el catálogo de práctica, una búsqueda en un par de segundos.
- Reglas: no copies automáticamente (*scrapear*) ni subas a un repositorio público un catálogo que no es tuyo.
- Tiempo disponible: si lo encarás como trabajo para casa, achicá la primera versión. El relato habla de una semana y otros comentarios sobre OpenAI hablan de 4 a 15 horas, así que no lo tomes como un número único.

## Qué suelen evaluar

Según el relato, importan las decisiones de diseño, el caso de uso y cómo ajustás la precisión a la intención, más que un orden de resultados perfecto. Este sitio suma que lo que entregues **funcione**. La [plantilla](../../README.md) te ayuda a hablar de búsqueda, evaluación y qué pasa cuando no hay resultado.

## Para practicar más

### Preguntas que conviene hacer

- **¿Quién decide si la búsqueda es exploratoria o precisa: un clasificador aparte, el propio modelo de lenguaje o reglas fijas?** Cada opción tiene distinto costo y distinta forma de fallar.
- **¿Además de buscar por significado, hay filtros fijos como precio, marca o talle?** Esos filtros resuelven bien los pedidos precisos, donde buscar por significado trae cosas «parecidas».
- **¿Qué cuenta como un buen resultado: un clic, que el usuario agregue el producto al carrito, o que no tenga que volver a escribir el pedido?** Sin esa definición no podés medir si el sistema mejora.
- **¿Qué hacemos cuando no hay ningún producto que sirva?** Lo correcto es decirlo, no mostrar lo menos malo como si fuera una buena respuesta.
- **¿ChatGPT llama a tu servicio como una herramienta y después escribe la respuesta, o mostrás tarjetas de producto?** Cambia qué datos tenés que devolver y en qué formato.

### Qué te pueden cambiar o repreguntar

- «Traeme *ese* cargador, no uno parecido.» ¿Cómo evitás que la búsqueda por significado devuelva productos solo «parecidos»?
- «Necesito ideas para un regalo de 30 dólares.» ¿Cómo hacés que la búsqueda se abra a propósito?
- El catálogo crece 100 veces. ¿Qué se rompe: el índice, la velocidad o la precisión?

## Para profundizar

Videos que ayudan con esta consigna:

1. **[AI Engineer System Design Interview: Design a RAG System](https://www.youtube.com/watch?v=Gvqu0YXxlto&t=373s)** (EN, ~11 min). DataInterview. Empieza en 06:13 (`t=373s`), capítulo «Step 4: Retrieval». Retrieval, híbrido y rerank en un diseño de RAG; calza con especificidad vs. recall.
2. **[Design YouTube Recommendation System: Systems Design Interview with a Google Engineer](https://www.youtube.com/watch?v=qHNlmSnxal0&t=256s)** (EN, ~66 min). interviewing.io. Empieza en 04:16 (`t=256s`), capítulo «Requirements gathering and business objectives». Mock de un sistema de recomendación/búsqueda: cómo arrancan por requisitos de negocio.
3. **[How to Answer Any System Design Interview (The Delivery Framework)](https://www.youtube.com/watch?v=FkLAEAcQXcc&t=51s)** (EN, ~14 min). Hello Interview. Empieza en 00:51 (`t=51s`), capítulo «The Delivery Framework». El marco para no saltar al modelo de embeddings sin aclarar el job-to-be-done.

<details>
<summary>Pistas (no es la solución)</summary>

- Intención: un camino «preciso» (código de producto, modelo, «el mismo que…») con filtros estrictos, y un camino «exploratorio» que busca por significado y trae opciones variadas.
- Combinar búsqueda por palabras exactas con búsqueda por significado (una búsqueda *híbrida*) suele ser más fácil de defender que usar solo *embeddings*.
- Para evaluar: un conjunto de búsquedas marcadas como precisas o amplias, y casos de «el producto no existe» en los que el sistema no debe inventar nada.
- En el README (el archivo que explica el proyecto): cómo se ejecuta, qué supusiste, qué no hace y qué harías con más tiempo.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Aclarar: una herramienta que usa ChatGPT sobre un índice propio, con un catálogo chico.
2. Detectar o deducir la intención, y las dos formas de buscar.
3. Orden de resultados, identificar cada producto con su código y responder «no encontré» cuando corresponde.
4. Evaluación y un ejemplo de búsqueda de cada tipo.
5. Cómo lo mostrarías funcionando y qué queda fuera de la primera versión.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** OpenAI, relato propio, 05/2026, Aced vía toptechtransition: [experiences.toptechtransition.com/e/openai-forward-deployed-engineer-interview-0b9c09](https://experiences.toptechtransition.com/e/openai-forward-deployed-engineer-interview-0b9c09). Ver [`por-empresa.md`](../../../../entrevistas/por-empresa.md) y el [banco](../../../../entrevistas/preguntas-reales.md). Hay un ejercicio hermano en [take-home](../../../take-home/ejercicios/nivel-4/03-busqueda-semantica-amazon.md), con el mismo origen, enfocado en la entrega.

**Lo que reporta la fuente:** take-home de una semana, búsqueda semántica sobre productos de Amazon para que ChatGPT la use; se entrega código y una app andando. En la defensa te preguntan por el caso de uso, por qué tomaste cada decisión y **qué tan específica tiene que ser la búsqueda**. Un take-home de OpenAI que no compilaba aparece como motivo de rechazo en este repo: si lo implementás, tiene que correr.

</details>

---

[← Anterior: Cancelación de suscripción](../nivel-2/08-cancelacion-suscripcion.md) · [Siguiente → Asistente enterprise](04-asistente-enterprise-atlassian.md)
