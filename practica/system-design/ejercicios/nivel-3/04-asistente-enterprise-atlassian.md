[fde](../../../../README.md) › [Práctica](../../../README.md) › [System design](../../README.md) › [Nivel 3 — Avanzado](../../README.md#nivel-3) › **04. Asistente enterprise**

# Asistente enterprise de avances, riesgos y bloqueos

Práctica de diseño de sistemas (45 a 60 minutos) basada en un relato de una entrevista de FDE en Atlassian: un asistente que responde sobre avances, riesgos y bloqueos de un proyecto usando datos de varias herramientas a la vez.

## La situación

*Inventado para practicar.*

Una empresa de software (genérica; no es un cliente que aparezca en el relato) quiere que una persona que coordina proyectos (*program manager*) pueda preguntar con sus palabras, por ejemplo «¿qué está bloqueado esta semana y por qué?», y que la respuesta salga de los tickets, los documentos y el chat del equipo, no de una opinión del modelo. Hoy esa persona entra a tres o cuatro herramientas y arma el informe de estado a mano.

### Cómo lo ve el cliente

```mermaid
flowchart LR
  PM["Project manager"] -->|"avances, riesgos, bloqueos?"| Asist["Asistente enterprise\n(a diseñar)"]
  Jira["Jira / issues"] --> Asist
  Docs["Docs / Confluence"] --> Asist
  Chat["Chat / tickets"] --> Asist
  Asist -->|"resumen con fuentes"| PM

```

## Qué tenés que hacer

Diseñá el asistente y cómo se conecta con las distintas fuentes. Aclará qué quiere decir «avance», «riesgo» y «bloqueo» para ellos, qué herramientas entran en la prueba piloto y qué hace el sistema cuando dos fuentes dicen cosas distintas.

**Tiempo:** 45 a 60 minutos. Usá los primeros 8 a 10 minutos solo para preguntar.

## Qué tiene que incluir

*Inventado, alrededor del tema que sí reporta el relato.*

**Lo que el sistema hace (requisitos funcionales):**

- Responder preguntas sobre un proyecto o un equipo.
- Armar un resumen de avances, riesgos y bloqueos que cite los tickets o documentos de donde sale cada dato.
- Separar lo que dice una herramienta (por ejemplo, «lo dice Jira») de lo que el asistente deduce.
- Opcionalmente, preparar una acción de seguimiento (un comentario o un ticket), pero solo como borrador.

**Cómo se tiene que comportar (requisitos no funcionales):**

- No inventar un bloqueo que no aparece en los datos.
- Respetar los permisos: si una persona no puede ver un proyecto, el asistente tampoco se lo muestra.
- Trabajar con datos actualizados.
- Responder lo bastante rápido como para usarlo en una reunión de 30 minutos.

**Límites:**

*Inventados.*

- Datos: cada herramienta tiene su propia forma de conectarse (API) y su propio sistema de permisos; no hay un único lugar donde esté todo junto. El chat tiene mucho ruido.
- Tiempo de respuesta: un resumen de estado en menos de 20 segundos con las fuentes de la prueba piloto.
- Reglas: respetar la lista de quién puede ver qué en cada herramienta (*ACL*) y no mostrarle un documento confidencial a quien no tiene acceso.
- Alcance: dos o tres herramientas conectadas en la prueba piloto, no «todas las herramientas de la empresa».

## Qué suelen evaluar

En entrevistas de FDE, un diseño así sirve para ver si sabés conectar sistemas que no se parecen entre sí, respetar permisos y no inventar un estado que no existe. Te sirve la [plantilla](../../README.md): aclarar, definir la versión mínima, buscar información y coordinarla con un agente, permisos, evaluación y lanzamiento. El material no incluye una rúbrica oficial de Atlassian.

## Para practicar más

### Preguntas que conviene hacer

- **¿Qué herramientas entran de verdad en la prueba piloto, y cuál manda si Jira y un documento no coinciden?** Sin una fuente que mande, el asistente no tiene cómo decidir y termina mezclando datos.
- **¿Quién va a usar el asistente: una persona que coordina proyectos, un director o todo el equipo?** Cada uno necesita un nivel de detalle distinto y tiene permisos distintos.
- **¿Cómo saben hoy que un informe de estado está bien hecho?** Eso te da la forma de medir si el asistente lo hace igual o mejor.
- **¿El asistente solo lee, o también puede escribir en las herramientas?** Escribir suma riesgo; en la primera versión conviene que solo lea.
- **¿Qué pasa con los proyectos confidenciales o con los tickets que nombran a un cliente?** Te obliga a pensar los permisos desde el principio y no como un parche.

### Qué te pueden cambiar o repreguntar

*Inventados, salvo el tema de «varias herramientas», que sí está en el relato.*

- Jira dice que una etapa del proyecto va en fecha y un documento de ayer menciona un bloqueo legal. ¿Qué responde el asistente?
- Una de las herramientas deja de responder en medio de la demostración. ¿Qué hace el asistente?
- El área legal pide que nada de un proyecto que nombra a un cliente aparezca en un resumen para otro equipo.

## Para profundizar

Videos que ayudan con esta consigna:

1. **[AI Engineer System Design Interview: Design a RAG System](https://www.youtube.com/watch?v=Gvqu0YXxlto&t=13s)** (EN, ~11 min). DataInterview. Empieza en 00:13 (`t=13s`), capítulo «The problem: a Google Cloud docs assistant». Asistente sobre documentación interna: un primo de un bot que junta avances y riesgos de varias tools.
2. **[Building more effective AI agents](https://www.youtube.com/watch?v=uhJJgc-0iTQ&t=510s)** (EN, ~19 min). Anthropic. Empieza en 08:30 (`t=510s`), capítulo «The value of simple agent architectures». Arquitecturas simples con tools, antes de un orquestador de muchos agentes.
3. **[What is a Forward Deployed Engineer? (with Founding Rippling FDE)](https://www.youtube.com/watch?v=Ck-LeYlAVbY&t=549s)** (EN, ~38 min). Aced (formerly Exponent). Empieza en 09:09 (`t=549s`), capítulo «Discovery and strategy». Cómo se ve el discovery en un rol FDE, útil cuando los datos viven en varias herramientas.

<details>
<summary>Pistas (no es la solución)</summary>

- Definí «bloqueo» con reglas concretas (un ticket marcado como bloqueado, una mención en un documento de riesgos, etc.) y mostrá de dónde sale cada uno.
- Para la prueba piloto suele alcanzar con un índice por proyecto que se actualiza de a poco; no hace falta un mapa perfecto de cómo se relaciona todo.
- Los permisos se revisan en cada herramienta en el momento de la consulta, no con un bot que ve todo y después «filtramos a ojo».
- Para evaluar: un conjunto de preguntas reales de estado, con la respuesta esperada y sus citas.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Aclarar las herramientas, cuál manda y si hay escritura (en la primera versión, no).
2. El recorrido: pregunta → identificar el proyecto → traer los datos → redactar con citas → (opcional) borrador de seguimiento.
3. Piezas: conectores a cada herramienta, índice, control de permisos, el coordinador de pasos y un registro de cada consulta (*traces*).
4. Cuando las fuentes no coinciden: mostrar las dos y decir de dónde sale cada una, en vez de «promediarlas».
5. Lanzamiento: un programa y dos herramientas; después más equipos.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** Atlassian, relato propio, 18/11/2026, LeetCode Discuss: [leetcode.com/discuss/post/8617166/…](https://leetcode.com/discuss/post/8617166/atlassian-fde-forward-deployed-engineer-a5xa6/). El banco y el loop lo resumen como un asistente enterprise que responde sobre avances, riesgos y bloqueos con datos de varias herramientas. Ver [`por-empresa.md`](../../../../entrevistas/por-empresa.md) y el [banco](../../../../entrevistas/preguntas-reales.md).

**Lo que reporta la fuente (resumen):** un asistente enterprise que responde sobre avances, riesgos y bloqueos con datos de varias herramientas. El loop de este repo habla de «proyectos, riesgos y bloqueos». No está el enunciado oficial ni la lista de tools.

</details>

---

[← Anterior: Búsqueda semántica](06-busqueda-semantica-amazon.md) · [Siguiente → Ship X con nuestros modelos](09-ship-x-con-nuestros-modelos.md)
