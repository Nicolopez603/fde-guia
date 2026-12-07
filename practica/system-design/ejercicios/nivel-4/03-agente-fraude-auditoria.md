[fde](../../../../README.md) › [Práctica](../../../README.md) › [System design](../../README.md) › [Nivel 4 — Nivel entrevista FDE real](../../README.md#nivel-4) › **03. Agente de fraude**

# Agente de revisión de fraude con auditoría

Práctica de system design (45–60 min) a partir de lo que AgenticPrep describe para un diseño enterprise de Anthropic: un agente de revisión de fraude con requisitos de auditoría.

**Nivel 4 — Nivel entrevista FDE real** · [Ruta de la ronda](../../README.md#nivel-4)

> [!NOTE]
> **Nivel 4 — Nivel entrevista FDE real.** Lo que entrena este nivel y el criterio para subir están en el [README de la ronda](../../README.md#niveles).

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

**Fuente:** Anthropic, AgenticPrep Discuss, relato propio anónimo, sin fecha. [agenticprep.ai/discuss](https://agenticprep.ai/discuss). El loop de este repo resume que en esa fuente se espera ver read-only, draft o write, aprobación humana, ACL y audit trail. Ver [`loops-por-empresa.md`](../../../../entrevistas/loops-por-empresa.md) y el [banco](../../../../entrevistas/preguntas-reales.md).

**Lo que reporta la fuente (resumen):** un agente de revisión de fraude con requisitos de auditoría. El material de AgenticPrep, tal como está citado en este repo, menciona permisos read / draft / write, aprobación humana, ACL y audit trail. Eso es lo que dice esa fuente de prep, no un enunciado oficial de Anthropic.

> [!IMPORTANT]
> El [banco de preguntas](../../../../entrevistas/preguntas-reales.md) aclara que las fuentes reportan **el tema o un resumen**, no el texto oficial de la entrevista. Abajo se cita exactamente lo que sí está en la fuente. **El resto de esta página es una consigna reconstruida / un ejemplo parecido inventado** para que puedas practicar. No afirmamos que la empresa haya pedido estos detalles.

> [!WARNING]
> No uses datos reales de un empleador ni de un cliente. En particular, **nada de un empleador real**. El escenario de abajo es genérico.

## 2. Contexto del cliente

*Inventado para practicar.*

Una empresa grande de pagos (genérica) quiere un agente que revise alertas de fraude en transferencias: mira la transacción, el historial corto de la cuenta y reglas ya existentes, y propone una decisión (dejar pasar, pedir más datos, bloquear). Auditoría exige saber, después, qué vio el agente y por qué. El equipo de riesgo no quiere que el agente bloquee solo, al menos al principio.

## Para entender la consigna

> [!NOTE]
> Los videos son de un **problema parecido**, no el enunciado oficial de una empresa ni de este loop. Si hay diagrama, muestra el escenario como lo ve el cliente (o un ejemplo de entrada/salida), **no la solución**.

### Escenario, como lo ve el cliente

```mermaid
flowchart LR
  Caso["Caso sospechoso"] --> Analista["Analista de fraude"]
  Sistemas["Cuentas, pagos, logs"] --> Ag["Agente de revisión\n(a diseñar)"]
  Analista --> Ag
  Ag -->|"propuesta: OK / revisar / escalar"| Analista
  Ag --> Audit["Rastro de auditoría"]
  Aprob["Aprobación humana\nsegún el monto o el riesgo"] -.-> Ag

```

### Videos

1. **[Building more effective AI agents](https://www.youtube.com/watch?v=uhJJgc-0iTQ&t=855s)** (EN, ~19 min). Anthropic. Empieza en 14:15 (`t=855s`), capítulo «Common agent failure modes», verificado en los capítulos del video el 27/11/2026. Fallos y controles de un agente, útiles para hablar de auditoría y aprobación humana.
2. **[How to Answer Any System Design Interview (The Delivery Framework)](https://www.youtube.com/watch?v=FkLAEAcQXcc&t=51s)** (EN, ~14 min). Hello Interview. Empieza en 00:51 (`t=51s`), capítulo «The Delivery Framework», verificado en los capítulos del video el 27/11/2026. Cómo no saltar al diagrama sin requisitos (ACL, audit trail, quién aprueba).
3. **[FDE Mock Interview: How Would You Tackle SF Homelessness?](https://www.youtube.com/watch?v=fOLS2Hoougo&t=122s)** (EN, ~32 min). Aced (formerly Exponent). Empieza en 02:02 (`t=122s`), capítulo «Clarifying the problem scope», verificado en los capítulos del video el 27/11/2026. Mock FDE de un caso ambiguo: primero preguntas, después la propuesta.

## 3. El pedido

Diseñá el agente y el control de acceso alrededor, con trazabilidad. Cubrá lo que la fuente de prep ya nombra: **read-only / draft / write**, **aprobación humana**, **ACL** y **audit trail**.

## 4. Requisitos

Funcionales (el recorte de permisos y el audit trail están inspirados en AgenticPrep, no en un texto oficial; el resto del flujo es inventado):

- Ingerir una alerta y devolver un borrador de decisión con fundamentos.
- Modos: solo leer; armar un borrador; (más adelante) ejecutar una acción.
- Un humano de riesgo aprueba o rechaza según un umbral (monto, tipo de cliente, confianza).
- ACL: no todos ven las mismas cuentas o sociedades.
- Audit trail de cada decisión: inputs, tools, versión de reglas o prompt, y quién aprobó.

No funcionales: no perder una alerta; poder reconstruir un caso meses después; no filtrar PII en logs de más; tiempo de respuesta útil para un analista que tiene la alerta abierta.

## 5. Restricciones

*Inventadas, salvo el énfasis de auditoría que sí está en la fuente.*

- Datos: un data store de alertas casi en tiempo real; el historial largo de la cuenta puede tardar o estar incompleto.
- Latencia: un borrador en menos de 30 s para el caso típico; si el historial no llega, el agente tiene que decirlo, no inventarlo.
- Compliance: retención del audit trail; acceso por rol; no entrenar modelos con esos datos sin acuerdo.
- Presupuesto: piloto en un tipo de alerta y una geografía, no todas las reglas de fraude el mes uno.

## 6. Preguntas que deberías hacer

- ¿Cuál es el costo de un falso positivo (bloquear a un cliente bueno) vs. un falso negativo?
- ¿El agente puede bloquear, o solo recomendar, en el piloto?
- ¿Qué sistemas de reglas ya existen y hay que respetar?
- ¿Quién es el dueño de la decisión ante auditoría?
- ¿Qué datos no se pueden mandar a un modelo externo?

## 7. Qué suele evaluar el entrevistador

En este repo, el diseño enterprise de Anthropic (vía AgenticPrep) se usa justo para ver permisos, humano en el circuito y trazabilidad, no solo «un agente que clasifica». La [plantilla de la ronda](../../README.md) pide aclarar, MVP, read / draft / write, evals y un rollout sin escritura en el core el día uno.

## 8. Giros y repreguntas

- Auditoría pide el rastro de una decisión de hace 90 días: ¿qué les mostrás?
- Giro de práctica (*inventado*): legal no deja enviar PII a un LLM de un proveedor externo. ¿Cómo cambia el diseño?
- Giro (*inventado*): el modelo se pone más agresivo y suben los bloqueos. ¿Cómo lo detectás y cómo volvés atrás?

## 9. Tiempo

45–60 min. Los primeros 8–10 min, solo para preguntar.

<details>
<summary>Pistas (no es la solución)</summary>

- El valor está en el control de acción, no en un clasificador suelto. El día uno: read + draft.
- El audit trail tiene que ser inmutable a efectos prácticos (append-only, con id de alerta, hash de inputs, versión de política).
- ACL por sociedad / tipo de alerta / rol (analista vs. lead vs. auditor de solo lectura).
- Evals: set histórico ya etiquetado, precisión por tipo, casos adversos (dato faltante, cliente VIP, monto límite).
- Fallback: si el modelo no está seguro o el dato no llegó, la alerta queda en cola humana, no se «decide en silencio».

</details>

<details>
<summary>Esquema de respuesta posible (solo outline)</summary>

1. Aclarar métricas (falsos + / −) y si hay escritura en el piloto (no).
2. Flujo: alerta → contexto (tools de lectura) → borrador → cola de aprobación → (después) write.
3. Permisos y ACL; audit trail append-only.
4. Evals y monitoreo de drift (tasa de bloqueos, acuerdos con el analista).
5. Rollout: un tipo de alerta; después más reglas; la escritura, al final y con tope.

</details>

---

[← Anterior: Costo de un workload de LLM](../nivel-3/13-costo-workload-llm.md) · [Siguiente → Conciliación en finanzas](10-conciliacion-finanzas.md)
