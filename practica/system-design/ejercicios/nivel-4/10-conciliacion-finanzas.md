[fde](../../../../README.md) › [Práctica](../../../README.md) › [System design](../../README.md) › [Nivel 4 — Nivel entrevista FDE real](../../README.md#nivel-4) › **10. Conciliación en finanzas**

# Conciliación en finanzas (caso inventado, estilo fraude de Anthropic)

Caso de práctica **inventado**, en la forma del diseño de fraude con auditoría. Ya existía un resumen en [`entrevistas/casos-de-practica.md`](../../../../entrevistas/casos-de-practica.md); acá está la consigna completa. Sin datos internos de un empleador.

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

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado. Este caso **no es una pregunta real**. Está armado a propósito con la forma del [agente de fraude con auditoría](03-agente-fraude-auditoria.md) (Anthropic, vía AgenticPrep) y con el caso 2 de [`casos-de-practica.md`](../../../../entrevistas/casos-de-practica.md).

**Fuente de la forma (no del enunciado):** Anthropic / AgenticPrep, s/f, [agenticprep.ai/discuss](https://agenticprep.ai/discuss); y el caso inventado ya publicado en este repo el 27/11/2026.

**Lo que no tenés que hacer:** usar datos reales de un empleador o de un cliente. **Nunca datos de un empleador.**

> [!IMPORTANT]
> **Caso de práctica inventado.** No afirmamos que Anthropic (ni nadie) pregunte conciliación de facturas. El valor es practicar read / draft / write, aprobación humana, ACL, audit trail y evals, que es lo que la fuente de prep marca en el caso de fraude.

## 2. Contexto del cliente

El área de finanzas de una empresa grande de servicios (genérica) quiere un agente que concilie facturas contra extractos bancarios y proponga asientos contables. Auditoría exige trazabilidad: qué factura, qué movimiento, qué diferencia y quién aprobó. Hoy lo hace un equipo con Excel y dos sistemas que no se hablan bien.

## Para entender la consigna

> [!NOTE]
> Los videos son de un **problema parecido**, no el enunciado oficial de una empresa ni de este loop. Si hay diagrama, muestra el escenario como lo ve el cliente (o un ejemplo de entrada/salida), **no la solución**.

### Escenario, como lo ve el cliente

```mermaid
flowchart LR
  Bank["Extracto bancario"] --> Proc["Proceso de conciliación\n(a diseñar)"]
  Ledger["Libro / asientos"] --> Proc
  Analista["Analista de finanzas"] --> Proc
  Proc -->|"descuadres + borrador de asiento"| Analista
  Analista -->|"aprueba o rechaza"| Ledger
  Proc --> Audit["Rastro de quién vio y quién aprobó"]

```

### Videos

1. **[Building more effective AI agents](https://www.youtube.com/watch?v=uhJJgc-0iTQ&t=855s)** (EN, ~19 min). Anthropic. Empieza en 14:15 (`t=855s`), capítulo «Common agent failure modes», verificado en los capítulos del video el 27/11/2026. Por qué un agente que escribe en un core necesita controles (el caso de conciliación es inventado; el video no habla de ningún empleador).
2. **[AI Engineer System Design Interview: Design a RAG System](https://www.youtube.com/watch?v=Gvqu0YXxlto&t=588s)** (EN, ~11 min). DataInterview. Empieza en 09:48 (`t=588s`), capítulo «Follow-up 2: Evaluation», verificado en los capítulos del video el 27/11/2026. Cómo hablar de evals cuando el costo de un error es alto.
3. **[FDE Mock Interview: How Would You Tackle SF Homelessness?](https://www.youtube.com/watch?v=fOLS2Hoougo&t=122s)** (EN, ~32 min). Aced (formerly Exponent). Empieza en 02:02 (`t=122s`), capítulo «Clarifying the problem scope», verificado en los capítulos del video el 27/11/2026. Práctica de aclarar un caso de negocio antes de diseñar.

## 3. El pedido

Diseñá el agente y el control alrededor. Límites de acción, ya escritos en el caso inventado del repo: el agente lee, arma **borradores** de asientos y **nunca contabiliza solo**. Aprobación humana según el monto y ACL por sociedad o área. Audit trail de cada decisión y de qué fuentes usó. Evals: un set histórico conciliado, precisión por tipo de diferencia y casos adversos.

## 4. Requisitos

Funcionales:

- Ingerir facturas y extractos (export o API de lectura).
- Proponer matches, marcar diferencias (fecha, monto, factura de más, movimiento sin factura) y armar un borrador de asiento.
- Nunca contabilizar en el ERP en el piloto.
- ACL por sociedad o área; un lead aprueba por encima de un umbral de monto.
- Audit trail de inputs, reglas o modelo, y decisión humana.

No funcionales: poder reconstruir un cierre meses después; no inventar un match; el cierre mensual no se puede «perder» en un loop del agente.

## 5. Restricciones

- Datos: extractos diarios; facturas con lag de 1–3 días; a veces falta el identificador compartido. Todo **sintético** en la práctica.
- Latencia: un lote de un día puede correr en minutos, no hace falta tiempo real.
- Compliance: trazabilidad para auditoría; PII de proveedores tratada con cuidado; nada de datos reales de un empleador.
- Presupuesto: una sociedad y un banco en el piloto.

## 6. Preguntas que deberías hacer

- ¿Quién declara que una conciliación está cerrada hoy, y con qué tolerancia de monto?
- ¿Qué sistemas son la fuente de verdad (ERP, banco, un CSV)?
- ¿El agente puede escribir en el ERP algún día, o siempre es borrador?
- ¿Hay varias sociedades y monedas?
- ¿Qué es una diferencia «aceptable» vs. una que exige investigación?

## 7. Qué suele evaluar el entrevistador

Es un ejercicio de práctica, no una ronda real. Te sirve para ensayar lo mismo que en el caso de fraude: permisos, humano, audit trail, evals y un rollout sin escritura en el core. Ver la [plantilla](../../README.md).

## 8. Giros y repreguntas

- IT no da escritura en el ERP (ya es el default del caso). La dirección quiere que «también valide cobranzas de otro sistema». ¿Cómo rearmás el alcance sin abrirte de más?
- Un asiento propuesto matcheó dos facturas al mismo movimiento. ¿Cómo lo ves en evals y en el audit trail?
- Auditoría pide el rastro de un cierre de hace un trimestre.

## 9. Tiempo

45–60 min. Los primeros 10 min, solo para preguntar.

<details>
<summary>Pistas (no es la solución)</summary>

- Read + draft. El asiento queda en una cola, no en el libro.
- Tipos de diferencia como clases de eval, no un único «accuracy».
- ACL por sociedad; el audit trail cita las dos fuentes y la regla o el modelo.
- El caso original del repo ya marca: set histórico conciliado, precisión por tipo y casos adversos.

</details>

<details>
<summary>Esquema de respuesta posible (solo outline)</summary>

1. Aclarar tolerancia, sistemas y que no hay write.
2. Flujo de lote: ingestión → candidatos de match (reglas + IA) → borrador → aprobación.
3. ACL, umbral de monto, audit trail.
4. Evals por tipo de diferencia; fallback humano.
5. Piloto: una sociedad, un banco, un cierre.

</details>

> [!WARNING]
> **Spoiler.** Si ya intentaste esta consigna, hay un [walkthrough de case study](../../../case-study/ejemplos/01-conciliacion-finanzas.md) del mismo caso inventado (preguntas, recorte, flujo, evals). Es otro ángulo, no un deep dive de arquitectura; igual es spoiler del flujo.

---

[← Anterior: Agente de fraude](03-agente-fraude-auditoria.md) · [Siguiente → Sistemas agénticos](01-sistemas-agenticos-google.md)
