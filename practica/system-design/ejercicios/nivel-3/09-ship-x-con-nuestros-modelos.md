[fde](../../../../README.md) › [Práctica](../../../README.md) › [System design](../../README.md) › [Nivel 3 — Avanzado](../../README.md#nivel-3) › **09. Ship X con nuestros modelos**

# «How would you ship x with our models»

Práctica de product system design (45–60 min) a partir de un comentario anónimo y **sin verificar** que dice ser de un ex SA de OpenAI. Tratá el enunciado con esa reserva.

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

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado. La frase entre comillas es lo que reporta la fuente; **X no está especificado** y la fuente misma está sin verificar.

**Fuente:** comentario anónimo, supuesto ex SA de OpenAI, Reddit, 05/2026, **sin verificar**. [r/cscareerquestionsuk](https://www.reddit.com/r/cscareerquestionsuk/comments/1tb3g2d/anyone_been_through_interviews_for_ai_fde/). Ver [`loops-por-empresa.md`](../../../../entrevistas/loops-por-empresa.md) y el [banco](../../../../entrevistas/preguntas-reales.md).

**Lo que reporta la fuente:** product system design: «how would you ship x with our models». El mismo comentario habla de coding práctico (conectar APIs, tareas chicas de infra) y take-homes de 4 a 8 horas, nivel prototipo y con README claro. Eso no forma parte de esta consigna, solo da contexto del comentario.

> [!IMPORTANT]
> El [banco de preguntas](../../../../entrevistas/preguntas-reales.md) aclara que las fuentes reportan **el tema o un resumen**, no el texto oficial de la entrevista. Abajo se cita exactamente lo que sí está en la fuente. **El resto de esta página es una consigna reconstruida / un ejemplo parecido inventado** para que puedas practicar. No afirmamos que la empresa haya pedido estos detalles.

> [!WARNING]
> Esta fuente es un comentario anónimo **sin verificar**. No la uses como prueba de que OpenAI pregunta exactamente esto. El «X» de abajo es un ejemplo inventado para que tengas algo concreto que diseñar.

## 2. Contexto del cliente

*Inventado. La fuente no da un X.*

Una aseguradora mediana (genérica) quiere un copiloto para sus claims adjusters: que, con los modelos de «la empresa que te entrevista» (en el comentario, se sugiere un lab de modelos), lea un reclamo, recupere la póliza y proponga un borrador de siguiente paso. No es un aviso real ni un caso atribuible a OpenAI.

## Para entender la consigna

> [!NOTE]
> Los videos son de un **problema parecido**, no el enunciado oficial de una empresa ni de este loop. Si hay diagrama, muestra el escenario como lo ve el cliente (o un ejemplo de entrada/salida), **no la solución**.

### Escenario, como lo ve el cliente

```mermaid
flowchart LR
  Cliente["Cliente de seguros\n(X inventada para practicar)"] -->|"siniestro, documentos"| Copilot["Copilot de claims\n(a shipear con los modelos del lab)"]
  Core["Sistemas del cliente"] --> Copilot
  Copilot -->|"borrador / recomendación"| Ajustador["Ajustador humano"]
  Ajustador -->|"aprueba o corrige"| Core

```

### Videos

1. **[How We Build Effective Agents: Barry Zhang, Anthropic](https://www.youtube.com/watch?v=D7_ipDqhtwk&t=151s)** (EN, ~15 min). AI Engineer. Empieza en 02:31 (`t=151s`), capítulo «When to build an agent», verificado en los capítulos del video el 27/11/2026. Cuándo shipear un agente o un workflow, y con qué nivel de autonomía.
2. **[How to Answer Any System Design Interview (The Delivery Framework)](https://www.youtube.com/watch?v=FkLAEAcQXcc&t=51s)** (EN, ~14 min). Hello Interview. Empieza en 00:51 (`t=51s`), capítulo «The Delivery Framework», verificado en los capítulos del video el 27/11/2026. Cómo estructurar un «how would you ship X» en 45 min.
3. **[Forward Deployed Engineer | Role & Interview Overview](https://www.youtube.com/watch?v=qZgErBZk0GY&t=873s)** (EN, ~22 min). Aced (formerly Exponent). Empieza en 14:33 (`t=873s`), capítulo «Interview preparation», verificado en los capítulos del video el 27/11/2026. Qué esperan de un FDE en la entrevista, más allá del diagrama.

## 3. El pedido

Respondé la pregunta de la fuente: **cómo shippearías X con «nuestros» modelos**. En este ejemplo, X = el copiloto de claims. Si querés practicar otra X (soporte, un extractor de contratos, un agente de turnos), cambiá el dominio y anotalo en el log; no finjas que esa X salió de la fuente.

La pregunta es de *product* system design: no alcanza un diagrama de boxes. Hablá de usuario, recorte del MVP, riesgos, evals y cómo sale a un piloto.

## 4. Requisitos

*Inventados para este X.*

Funcionales: subir o conectar un reclamo y la póliza; un borrador de resumen y de próximo paso; citas al documento; el adjuster edita y envía; el modelo no paga ni rechaza un reclamo solo.

No funcionales: no inventar una cláusula; logs y evals; un piloto en un tipo de reclamo; poder cambiar de modelo sin rediseñar todo.

## 5. Restricciones

*Inventadas.*

- Datos: un set chico de reclamos de práctica, sin PII real.
- Latencia: un borrador en menos de 30 s.
- Compliance: datos de salud o financieros solo a alto nivel; residencia de datos si el entrevistador la pone sobre la mesa.
- Presupuesto: un equipo de adjusters, no toda la compañía.

## 6. Preguntas que deberías hacer

- ¿Qué es X para ellos, si no te la dan? (en esta práctica ya está fijada; en una entrevista real, preguntá)
- ¿Qué modelos «nuestros» podés usar y con qué límites (contexto, tools, fine-tune sí o no)?
- ¿Cuál es el job-to-be-done y la métrica del piloto?
- ¿Dónde está el dato hoy y quién declara que un borrador es aceptable?
- ¿Qué no puede hacer el sistema el día uno?

## 7. Qué suele evaluar el entrevistador

Si la pregunta existiera en un loop, el comentario la encuadra como *product* system design: shippear, no solo «armar un agente». En este repo, eso se parece a last-mile + evals + un piloto. No hay rúbrica, y la fuente no está verificada.

## 8. Giros y repreguntas

*Inventados.*

- El modelo de la empresa cambia de versión a mitad del piloto y empeora un tipo de reclamo. ¿Cómo lo ves y cómo frenás el rollout?
- Legal no quiere que el documento salga a un provider externo. ¿Qué pedís (VPC, on-prem, un modelo más chico)?
- El adjuster no usa la herramienta. ¿Cómo medís adopción, no solo accuracy?

## 9. Tiempo

45–60 min. Los primeros 8–10 min, para fijar X y el recorte.

<details>
<summary>Pistas (no es la solución)</summary>

- Estructura: usuario → job → MVP → flujo → modelos y tools → evals → riesgos → piloto.
- «With our models» es una constraint: mostrá que sabés usar un modelo dado (límites de contexto, tool use, dónde no alcanza) en vez de inventar uno mágico.
- Evals antes de un write path. El primer ship es un borrador con cita, no la decisión final.
- Un README mental: supuestos, lo que no entra, cómo lo revertís.

</details>

<details>
<summary>Esquema de respuesta posible (solo outline)</summary>

1. Fijar X, usuario y métrica del piloto.
2. Flujo de lectura + borrador + humano; sin pago automático.
3. Cómo entra «nuestro» modelo (RAG sobre póliza, tool de búsqueda, límites).
4. Evals, monitoreo de una nueva versión, rollback.
5. Plan de ship: 5 adjusters, un tipo de reclamo, una fecha de revisión.

</details>

---

[← Anterior: Asistente enterprise](04-asistente-enterprise-atlassian.md) · [Siguiente → Costo de un workload de LLM](13-costo-workload-llm.md)
