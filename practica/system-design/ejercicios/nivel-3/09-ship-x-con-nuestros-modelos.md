[fde](../../../../README.md) › [Práctica](../../../README.md) › [System design](../../README.md) › [Nivel 3 — Avanzado](../../README.md#nivel-3) › **09. Ship X con nuestros modelos**

# «How would you ship x with our models»

Práctica de diseño de sistemas pensado como producto (45 a 60 minutos), basada en un comentario anónimo y **sin verificar** de alguien que dice haber trabajado como arquitecto de soluciones en OpenAI. Tomá la consigna con esa reserva.

## La situación

*Inventado. El comentario no dice qué es X.*

Una aseguradora mediana (genérica) quiere un asistente para las personas que evalúan siniestros (los *ajustadores*): que, usando los modelos de la empresa que te entrevista (el comentario sugiere una empresa que hace modelos de IA), lea un reclamo, busque la póliza y proponga un borrador del siguiente paso. No es un aviso real ni un caso que se pueda atribuir a OpenAI.

### Cómo lo ve el cliente

```mermaid
flowchart LR
  Cliente["Cliente de seguros\n(X inventada para practicar)"] -->|"siniestro, documentos"| Copilot["Copilot de claims\n(a shipear con los modelos del lab)"]
  Core["Sistemas del cliente"] --> Copilot
  Copilot -->|"borrador / recomendación"| Ajustador["Ajustador humano"]
  Ajustador -->|"aprueba o corrige"| Core

```

## Qué tenés que hacer

Respondé la pregunta del comentario: **cómo lanzarías X con «nuestros» modelos**. En este ejemplo, X es el asistente para siniestros. Si querés practicar con otra X (soporte, un extractor de datos de contratos, un agente que da turnos), cambiá el tema y anotalo en tu registro de práctica; no hagas de cuenta que esa X salió del comentario.

Es una pregunta de diseño pensado como producto: no alcanza con un diagrama de cajas. Hablá de quién lo usa, de qué entra en la primera versión, de los riesgos, de cómo lo evaluás y de cómo llega a una prueba piloto.

**Tiempo:** 45 a 60 minutos. Usá los primeros 8 a 10 minutos para definir X y qué entra en la primera versión.

## Qué tiene que incluir

*Inventado para esta X.*

**Lo que el sistema hace (requisitos funcionales):** cargar o conectar un reclamo y la póliza; proponer un resumen y el siguiente paso como borrador; citar el documento de donde sale cada dato; que el ajustador edite y envíe; y que el modelo nunca pague ni rechace un reclamo por su cuenta.

**Cómo se tiene que comportar (requisitos no funcionales):** no inventar una cláusula de la póliza; guardar registros y tener evaluaciones; arrancar con una prueba piloto sobre un solo tipo de reclamo; poder cambiar de modelo sin rediseñar todo.

**Límites:**

*Inventados.*

- Datos: un conjunto chico de reclamos de práctica, sin datos personales reales.
- Tiempo de respuesta: un borrador en menos de 30 segundos.
- Reglas: los datos de salud o financieros se tratan solo a grandes rasgos; si el entrevistador lo plantea, también en qué país tienen que quedar guardados los datos.
- Alcance: un equipo de ajustadores, no toda la compañía.

## Qué suelen evaluar

Si esta pregunta existe en algún proceso, el comentario la presenta como diseño pensado como producto: lanzar algo que se use, no solo «armar un agente». En este sitio eso se parece a resolver los últimos detalles para que funcione en el cliente, evaluar y hacer una prueba piloto. No hay rúbrica, y la fuente no está verificada.

## Para practicar más

### Preguntas que conviene hacer

- **¿Qué es X para ustedes?** En esta práctica ya está definida, pero en una entrevista real, si no te la dan, preguntala: diseñar sin saber qué se lanza es el error más común.
- **¿Qué modelos «nuestros» puedo usar, y con qué límites?** Por ejemplo, cuánto texto entra en cada pedido, si pueden usar herramientas y si se pueden reentrenar con datos propios. Eso define qué es posible.
- **¿Qué problema concreto le resuelve al ajustador, y cómo vamos a medir la prueba piloto?** Sin una métrica acordada, no hay forma de decir si salió bien.
- **¿Dónde están hoy los datos, y quién decide que un borrador es aceptable?** Te dice con qué sistemas te tenés que conectar y quién aprueba la calidad.
- **¿Qué no puede hacer el sistema el primer día?** Acordar los límites temprano evita sorpresas con el área legal o con los usuarios.

### Qué te pueden cambiar o repreguntar

*Inventados.*

- La empresa saca una versión nueva del modelo en medio de la prueba piloto y funciona peor con un tipo de reclamo. ¿Cómo te das cuenta y cómo frenás el lanzamiento?
- El área legal no quiere que los documentos salgan hacia un proveedor externo. ¿Qué pedís: una red privada en la nube, servidores propios o un modelo más chico que corra adentro?
- Los ajustadores no usan la herramienta. ¿Cómo medís si la adoptan, no solo si acierta?

## Para profundizar

Videos que ayudan con esta consigna:

1. **[How We Build Effective Agents: Barry Zhang, Anthropic](https://www.youtube.com/watch?v=D7_ipDqhtwk&t=151s)** (EN, ~15 min). AI Engineer. Empieza en 02:31 (`t=151s`), capítulo «When to build an agent». Cuándo shipear un agente o un workflow, y con qué nivel de autonomía.
2. **[How to Answer Any System Design Interview (The Delivery Framework)](https://www.youtube.com/watch?v=FkLAEAcQXcc&t=51s)** (EN, ~14 min). Hello Interview. Empieza en 00:51 (`t=51s`), capítulo «The Delivery Framework». Cómo estructurar un «how would you ship X» en 45 min.
3. **[Forward Deployed Engineer | Role & Interview Overview](https://www.youtube.com/watch?v=qZgErBZk0GY&t=873s)** (EN, ~22 min). Aced (formerly Exponent). Empieza en 14:33 (`t=873s`), capítulo «Interview preparation». Qué esperan de un FDE en la entrevista, más allá del diagrama.

<details>
<summary>Pistas (no es la solución)</summary>

- Un orden que funciona: usuario → problema que le resolvés → versión mínima → recorrido → modelos y herramientas → evaluación → riesgos → prueba piloto.
- «Con nuestros modelos» es una restricción: mostrá que sabés trabajar con un modelo dado (cuánto texto acepta, cómo usa herramientas, dónde no alcanza) en vez de imaginar uno mágico.
- Evaluá antes de dejar que el sistema modifique datos. Lo primero que se lanza es un borrador con citas, no la decisión final.
- Tené en la cabeza un resumen del proyecto: qué supusiste, qué queda afuera y cómo volvés atrás si sale mal.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Definir X, el usuario y la métrica de la prueba piloto.
2. Recorrido de lectura, borrador y revisión humana; sin pagos automáticos.
3. Cómo se usa «nuestro» modelo: buscar en la póliza antes de responder, una herramienta de búsqueda y sus límites.
4. Evaluación, cómo vigilás una versión nueva del modelo y cómo volvés a la anterior.
5. Plan de lanzamiento: 5 ajustadores, un tipo de reclamo y una fecha para revisar los resultados.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado. La frase entre comillas es lo que reporta la fuente; **X no está especificado** y la fuente misma está sin verificar.

**Fuente:** comentario anónimo, supuesto ex SA de OpenAI, Reddit, 05/2026, **sin verificar**. [r/cscareerquestionsuk](https://www.reddit.com/r/cscareerquestionsuk/comments/1tb3g2d/anyone_been_through_interviews_for_ai_fde/). Ver [`por-empresa.md`](../../../../entrevistas/por-empresa.md) y el [banco](../../../../entrevistas/preguntas-reales.md).

**Lo que reporta la fuente:** product system design: «how would you ship x with our models». El mismo comentario habla de coding práctico (conectar APIs, tareas chicas de infra) y take-homes de 4 a 8 horas, nivel prototipo y con README claro. Eso no forma parte de esta consigna, solo da contexto del comentario.

> [!WARNING]
> Esta fuente es un comentario anónimo **sin verificar**. No la uses como prueba de que OpenAI pregunta exactamente esto. El «X» de abajo es un ejemplo inventado para que tengas algo concreto que diseñar.

</details>

---

[← Anterior: Asistente enterprise](04-asistente-enterprise-atlassian.md) · [Siguiente → Costo de un workload de LLM](13-costo-workload-llm.md)
