[fde](../../../../README.md) › [Práctica](../../../README.md) › [System design](../../README.md) › [Nivel 4 — Nivel entrevista FDE real](../../README.md#nivel-4) › **03. Agente de fraude**

# Agente de revisión de fraude con auditoría

Práctica de diseño de sistemas (45 a 60 minutos) basada en lo que AgenticPrep (una guía de preparación) describe como un diseño para empresas grandes en Anthropic: un agente que revisa posibles fraudes y que tiene que dejar todo registrado para auditoría.

## La situación

*Inventado para practicar.*

Una empresa grande de pagos (genérica) quiere un agente que revise las alertas de posible fraude en transferencias: mira la transacción, el historial reciente de la cuenta y las reglas que ya existen, y propone una decisión (dejar pasar, pedir más datos o bloquear). El área de auditoría exige poder saber, después, qué vio el agente y por qué propuso lo que propuso. El equipo de riesgo no quiere que el agente bloquee nada por su cuenta, al menos al principio.

### Cómo lo ve el cliente

```mermaid
flowchart LR
  Caso["Caso sospechoso"] --> Analista["Analista de fraude"]
  Sistemas["Cuentas, pagos, logs"] --> Ag["Agente de revisión\n(a diseñar)"]
  Analista --> Ag
  Ag -->|"propuesta: OK / revisar / escalar"| Analista
  Ag --> Audit["Rastro de auditoría"]
  Aprob["Aprobación humana\nsegún el monto o el riesgo"] -.-> Ag

```

## Qué tenés que hacer

Diseñá el agente y el control de accesos que lo rodea, de forma que todo quede registrado. Cubrí lo que ya nombra la guía de preparación: **tres niveles de permiso (solo leer, preparar un borrador, ejecutar)**, **aprobación de una persona**, **lista de quién puede ver qué (*ACL*)** y **registro de auditoría** (*audit trail*).

**Tiempo:** 45 a 60 minutos. Usá los primeros 8 a 10 minutos solo para preguntar.

## Qué tiene que incluir

**Lo que el sistema hace (requisitos funcionales).** Los niveles de permiso y el registro de auditoría están inspirados en AgenticPrep, no en un texto oficial; el resto del recorrido es inventado.

- Recibir una alerta y devolver una propuesta de decisión con sus fundamentos.
- Tres modos: solo leer; preparar un borrador; y, más adelante, ejecutar una acción.
- Una persona del equipo de riesgo aprueba o rechaza según un límite (monto, tipo de cliente, qué tan seguro está el sistema).
- Permisos: no todos ven las mismas cuentas o las mismas empresas del grupo.
- Registro de auditoría de cada decisión: qué datos entraron, qué herramientas se usaron, qué versión de las reglas o de las instrucciones al modelo, y quién aprobó.

**Cómo se tiene que comportar (requisitos no funcionales):** no perder ninguna alerta; poder reconstruir un caso meses después; no guardar en los registros más datos personales de los necesarios; responder a tiempo para un analista que tiene la alerta abierta.

**Límites:**

*Inventados, salvo el énfasis en la auditoría, que sí está en la fuente.*

- Datos: las alertas llegan casi al instante; el historial largo de la cuenta puede tardar o estar incompleto.
- Tiempo de respuesta: un borrador en menos de 30 segundos en el caso típico. Si el historial no llega, el agente tiene que decirlo, no inventarlo.
- Reglas: guardar el registro de auditoría el tiempo que exija la norma, dar acceso según el rol de cada persona y no entrenar modelos con estos datos sin un acuerdo.
- Alcance: una prueba piloto con un tipo de alerta y un país, no todas las reglas de fraude el primer mes.

## Qué suelen evaluar

En este sitio, el diseño para empresas grandes de Anthropic (según AgenticPrep) se usa justamente para practicar permisos, la intervención de una persona y el registro de todo, no solo «un agente que clasifica». La [plantilla de la ronda](../../README.md) pide aclarar, definir la versión mínima, los tres niveles de permiso, la evaluación y un lanzamiento en el que el agente no modifique los sistemas centrales el primer día.

## Para practicar más

### Preguntas que conviene hacer

- **¿Qué cuesta más: bloquear a un cliente que no hizo nada, o dejar pasar un fraude?** La respuesta define qué tan estricto tiene que ser el agente y dónde ponés el límite para pedir una persona.
- **En la prueba piloto, ¿el agente puede bloquear, o solo recomendar?** Si solo recomienda, el riesgo es mucho menor y podés lanzar antes.
- **¿Qué reglas de fraude ya existen y hay que respetar?** El agente tiene que sumarse a lo que ya funciona, no reemplazarlo de golpe.
- **¿Quién responde por cada decisión frente a una auditoría?** Te dice quién tiene que aprobar y qué tiene que quedar registrado.
- **¿Qué datos no se pueden mandar a un modelo de un proveedor externo?** Puede cambiar qué modelo usás y dónde lo corrés.

### Qué te pueden cambiar o repreguntar

- Auditoría pide el registro de una decisión de hace 90 días: ¿qué les mostrás?
- Giro de práctica (*inventado*): el área legal no permite mandar datos personales a un modelo de un proveedor externo. ¿Cómo cambia el diseño?
- Giro (*inventado*): el modelo se vuelve más estricto y empiezan a subir los bloqueos. ¿Cómo te das cuenta y cómo volvés atrás?

## Para profundizar

Videos que ayudan con esta consigna:

1. **[Building more effective AI agents](https://www.youtube.com/watch?v=uhJJgc-0iTQ&t=855s)** (EN, ~19 min). Anthropic. Empieza en 14:15 (`t=855s`), capítulo «Common agent failure modes». Fallos y controles de un agente, útiles para hablar de auditoría y aprobación humana.
2. **[How to Answer Any System Design Interview (The Delivery Framework)](https://www.youtube.com/watch?v=FkLAEAcQXcc&t=51s)** (EN, ~14 min). Hello Interview. Empieza en 00:51 (`t=51s`), capítulo «The Delivery Framework». Cómo no saltar al diagrama sin requisitos (ACL, audit trail, quién aprueba).
3. **[FDE Mock Interview: How Would You Tackle SF Homelessness?](https://www.youtube.com/watch?v=fOLS2Hoougo&t=122s)** (EN, ~32 min). Aced (formerly Exponent). Empieza en 02:02 (`t=122s`), capítulo «Clarifying the problem scope». Mock FDE de un caso ambiguo: primero preguntas, después la propuesta.

<details>
<summary>Pistas (no es la solución)</summary>

- El valor está en controlar qué acciones puede tomar el agente, no en un clasificador suelto. El primer día: leer y preparar borradores.
- El registro de auditoría no se tiene que poder modificar en la práctica: solo se agregan entradas nuevas, cada una con el número de alerta, una huella digital (*hash*) de los datos de entrada y la versión de las reglas.
- Permisos por empresa del grupo, por tipo de alerta y por rol (analista, jefe de analistas, auditor que solo puede leer).
- Para evaluar: un historial de casos ya resueltos, cuántos aciertos hay por tipo de alerta, y casos difíciles (un dato que falta, un cliente muy importante, un monto justo en el límite).
- Si el modelo no está seguro o un dato no llegó, la alerta queda en la fila de una persona; nunca se decide en silencio.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Aclarar cómo se miden los dos tipos de error y si hay escritura en la prueba piloto (no la hay).
2. El recorrido: alerta → buscar contexto con herramientas que solo leen → borrador → fila de aprobación → (más adelante) ejecutar.
3. Permisos y registro de auditoría donde solo se agregan entradas.
4. Evaluación y vigilancia de cambios en el comportamiento (cuántos bloqueos propone, cuántas veces coincide con el analista).
5. Lanzamiento: un tipo de alerta; después más reglas; la ejecución, al final y con un tope.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** Anthropic, AgenticPrep Discuss, relato propio anónimo, sin fecha. [agenticprep.ai/discuss](https://agenticprep.ai/discuss). El loop de este repo resume que en esa fuente se espera ver read-only, draft o write, aprobación humana, ACL y audit trail. Ver [`por-empresa.md`](../../../../entrevistas/por-empresa.md) y el [banco](../../../../entrevistas/preguntas-reales.md).

**Lo que reporta la fuente (resumen):** un agente de revisión de fraude con requisitos de auditoría. El material de AgenticPrep, tal como está citado en este repo, menciona permisos read / draft / write, aprobación humana, ACL y audit trail. Eso es lo que dice esa fuente de prep, no un enunciado oficial de Anthropic.

> [!WARNING]
> No uses datos reales de un empleador ni de un cliente. En particular, **nada de un empleador real**. El escenario de abajo es genérico.

</details>

---

[← Anterior: Costo de un workload de LLM](../nivel-3/13-costo-workload-llm.md) · [Siguiente → Conciliación en finanzas](10-conciliacion-finanzas.md)
