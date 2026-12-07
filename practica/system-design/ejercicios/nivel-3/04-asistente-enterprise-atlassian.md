[fde](../../../../README.md) › [Práctica](../../../README.md) › [System design](../../README.md) › [Nivel 3 — Avanzado](../../README.md#nivel-3) › **04. Asistente enterprise**

# Asistente enterprise de avances, riesgos y bloqueos

Práctica de system design (45–60 min) a partir de un relato de Atlassian FDE: un asistente que responde sobre avances, riesgos y bloqueos con datos de varias herramientas.

**Nivel 3 — Avanzado** · [Ruta de la ronda](../../README.md#nivel-3)

> [!NOTE]
> **Nivel 3 — Avanzado.** Lo que entrena este nivel y el criterio para subir están en el [README de la ronda](../../README.md#niveles).

## En esta página

- [1. Fuente y etiqueta](#1-fuente-y-etiqueta)
- [2. Contexto del cliente](#2-contexto-del-cliente)
- [Para entender la consigna](#para-entender-la-consigna)
- [3. El pedido](#3-el-pedido)
- [4. Requisitos](#4-requisitos)
- [5. Restricciones](#5-restricciones)
- [6. Preguntas que deberías hacer](#6-preguntas-que-deberías-hacer)
- [7. Qué suele evaluar el entrevistador](#7-qué-suele-evaluar-el-entrevistador)
- [8. Giros y repreguntas](#8-giros-y-repreguntas)
- [9. Tiempo](#9-tiempo)
- [Pistas](#pistas-no-es-la-solución)
- [Esquema de respuesta posible](#esquema-de-respuesta-posible-solo-outline)

## 1. Fuente y etiqueta

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** Atlassian, relato propio, 18/11/2026, LeetCode Discuss: [leetcode.com/discuss/post/8617166/…](https://leetcode.com/discuss/post/8617166/atlassian-fde-forward-deployed-engineer-a5xa6/). El banco y el loop lo resumen como un asistente enterprise que responde sobre avances, riesgos y bloqueos con datos de varias herramientas. Ver [`loops-por-empresa.md`](../../../../entrevistas/loops-por-empresa.md) y el [banco](../../../../entrevistas/preguntas-reales.md).

**Lo que reporta la fuente (resumen):** un asistente enterprise que responde sobre avances, riesgos y bloqueos con datos de varias herramientas. El loop de este repo habla de «proyectos, riesgos y bloqueos». No está el enunciado oficial ni la lista de tools.

> [!IMPORTANT]
> El [banco de preguntas](../../../../entrevistas/preguntas-reales.md) aclara que las fuentes reportan **el tema o un resumen**, no el texto oficial de la entrevista. Abajo se cita exactamente lo que sí está en la fuente. **El resto de esta página es una consigna reconstruida / un ejemplo parecido inventado** para que puedas practicar. No afirmamos que la empresa haya pedido estos detalles.

## 2. Contexto del cliente

*Inventado para practicar.*

Una empresa de producto (genérica, no un cliente publicado en el relato) quiere que un manager de programa pueda preguntar en lenguaje natural: «¿qué está bloqueado esta semana y por qué?», y obtener una respuesta basada en tickets, docs y chat, no en una opinión del modelo. Hoy esa persona entra a tres o cuatro herramientas y arma un status a mano.

## Para entender la consigna

> [!NOTE]
> Los videos son de un **problema parecido**, no el enunciado oficial de una empresa ni de este loop. Si hay diagrama, muestra el escenario como lo ve el cliente (o un ejemplo de entrada/salida), **no la solución**.

### Escenario, como lo ve el cliente

```mermaid
flowchart LR
  PM["Project manager"] -->|"avances, riesgos, bloqueos?"| Asist["Asistente enterprise\n(a diseñar)"]
  Jira["Jira / issues"] --> Asist
  Docs["Docs / Confluence"] --> Asist
  Chat["Chat / tickets"] --> Asist
  Asist -->|"resumen con fuentes"| PM

```

### Videos

1. **[AI Engineer System Design Interview: Design a RAG System](https://www.youtube.com/watch?v=Gvqu0YXxlto&t=13s)** (EN, ~11 min). DataInterview. Empieza en 00:13 (`t=13s`), capítulo «The problem: a Google Cloud docs assistant», verificado en los capítulos del video el 27/11/2026. Asistente sobre documentación interna: un primo de un bot que junta avances y riesgos de varias tools.
2. **[Building more effective AI agents](https://www.youtube.com/watch?v=uhJJgc-0iTQ&t=510s)** (EN, ~19 min). Anthropic. Empieza en 08:30 (`t=510s`), capítulo «The value of simple agent architectures», verificado en los capítulos del video el 27/11/2026. Arquitecturas simples con tools, antes de un orquestador de muchos agentes.
3. **[What is a Forward Deployed Engineer? (with Founding Rippling FDE)](https://www.youtube.com/watch?v=Ck-LeYlAVbY&t=549s)** (EN, ~38 min). Aced (formerly Exponent). Empieza en 09:09 (`t=549s`), capítulo «Discovery and strategy», verificado en los capítulos del video el 27/11/2026. Cómo se ve el discovery en un rol FDE, útil cuando los datos viven en varias herramientas.

## 3. El pedido

Diseñá el asistente y cómo se conecta a varias fuentes. Aclará qué significa «avance», «riesgo» y «bloqueo», qué tools entran en el piloto y qué hace el sistema cuando las fuentes no coinciden.

## 4. Requisitos

*Inventados, sobre el tema que sí reporta la fuente.*

Funcionales: preguntar por un proyecto o un equipo; armar un resumen de avances, riesgos y bloqueos con cita a tickets o docs; distinguir «lo dice Jira» vs. «lo infiero»; opcionalmente abrir un follow-up (un comentario o un ticket) solo como borrador.

No funcionales: no inventar un bloqueo que no está en los datos; permisos (si no podés ver el proyecto, el asistente tampoco); frescura de datos; latencia útil en una reunión de 30 min.

## 5. Restricciones

*Inventadas.*

- Datos: cada herramienta tiene su API y su modelo de permisos; no hay un data lake único. El chat es ruidoso.
- Latencia: una respuesta de status en menos de 20 s con las fuentes del piloto.
- Compliance: respetar ACL de cada tool; no filtrar un doc confidencial a quien no tiene acceso.
- Presupuesto: dos o tres integraciones en el piloto, no «todas las tools de la empresa».

## 6. Preguntas que deberías hacer

- ¿Cuáles son las tools de verdad en el piloto y cuál es la fuente de verdad si Jira y el doc no coinciden?
- ¿Quién usa el asistente (un PM, un director, todo el equipo)?
- ¿Cómo miden un buen status hoy?
- ¿El asistente solo lee, o también escribe?
- ¿Qué pasa con proyectos secretos o con clientes nombrados en los tickets?

## 7. Qué suele evaluar el entrevistador

En FDE, este tipo de diseño mira si podés integrar sistemas heterogéneos, respetar permisos y no alucinar un status. La [plantilla](../../README.md) aplica: aclarar, MVP, retrieval + agente, ACL, evals, rollout. No hay rúbrica oficial de Atlassian en este repo.

## 8. Giros y repreguntas

*Inventados, salvo el tema de «varias herramientas» que sí está en la fuente.*

- Jira dice que el hito está on track y un doc de ayer habla de un bloqueo legal. ¿Qué respondés?
- Una tool se cae en medio de la demo. ¿Qué hace el asistente?
- Legal pide que nada de un proyecto con un cliente nombrado salga en un resumen para otro equipo.

## 9. Tiempo

45–60 min. Los primeros 8–10 min, solo para preguntar.

<details>
<summary>Pistas (no es la solución)</summary>

- Definí «bloqueo» con reglas (ticket bloqueado, mención en un doc de riesgos, etc.) y mostrá la evidencia.
- Un índice por proyecto con sync incremental suele alcanzar para el piloto; no hace falta un knowledge graph perfecto.
- El permiso se resuelve en cada tool (query-time), no «el bot lo ve todo y después filtramos a ojo».
- Evals: un set de preguntas reales de status con respuesta esperada y citas.

</details>

<details>
<summary>Esquema de respuesta posible (solo outline)</summary>

1. Aclarar tools, fuente de verdad y si hay escritura (no, en el MVP).
2. Flujo: pregunta → resolver proyecto → recuperar ítems → redactar con citas → (opcional) borrador de follow-up.
3. Componentes: conectores, índice, capa de ACL, orquestador, traces.
4. Conflictos entre fuentes: mostrar ambos y etiquetarlos, no «promediar».
5. Rollout: un programa, dos tools; después más equipos.

</details>

---

[← Anterior: Búsqueda semántica](06-busqueda-semantica-amazon.md) · [Siguiente → Ship X con nuestros modelos](09-ship-x-con-nuestros-modelos.md)
