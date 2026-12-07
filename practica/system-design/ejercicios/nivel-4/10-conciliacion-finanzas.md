[fde](../../../../README.md) › [Práctica](../../../README.md) › [System design](../../README.md) › [Nivel 4 — Nivel entrevista FDE real](../../README.md#nivel-4) › **10. Conciliación en finanzas**

# Conciliación en finanzas (caso inventado, estilo fraude de Anthropic)

Caso de práctica **inventado**, con la misma forma que el diseño del agente de fraude con auditoría. No usa datos internos de ningún empleador.

## La situación

El área de finanzas de una empresa grande de servicios (genérica) quiere un agente que concilie, es decir, que compare las facturas con los movimientos del banco para ver que coincidan, y que proponga los registros contables (*asientos*) que hagan falta. Auditoría exige que todo se pueda rastrear: qué factura, qué movimiento, qué diferencia y quién lo aprobó. Hoy lo hace un equipo con Excel y dos sistemas que no se comunican bien entre sí.

### Cómo lo ve el cliente

```mermaid
flowchart LR
  Bank["Extracto bancario"] --> Proc["Proceso de conciliación\n(a diseñar)"]
  Ledger["Libro / asientos"] --> Proc
  Analista["Analista de finanzas"] --> Proc
  Proc -->|"descuadres + borrador de asiento"| Analista
  Analista -->|"aprueba o rechaza"| Ledger
  Proc --> Audit["Rastro de quién vio y quién aprobó"]

```

## Qué tenés que hacer

Diseñá el agente y los controles que lo rodean. El caso fija qué puede hacer el agente: lee, prepara **borradores** de asientos y **nunca registra nada en la contabilidad por su cuenta**. Una persona aprueba según el monto, y cada área o empresa del grupo solo ve lo suyo. Queda registro de cada decisión y de qué fuentes se usaron. Para evaluar: un historial de conciliaciones ya resueltas, cuántos aciertos hay por tipo de diferencia y casos difíciles.

**Tiempo:** 45 a 60 minutos. Usá los primeros 10 minutos solo para preguntar.

## Qué tiene que incluir

**Lo que el sistema hace (requisitos funcionales):**

- Cargar las facturas y los movimientos del banco (desde un archivo exportado o con una conexión de solo lectura).
- Proponer qué factura corresponde a qué movimiento, marcar las diferencias (fecha, monto, una factura de más, un movimiento sin factura) y preparar un borrador de asiento.
- No registrar nada en el sistema contable (*ERP*) durante la prueba piloto.
- Permisos por empresa del grupo o por área; un jefe aprueba cuando el monto supera un límite.
- Registro de auditoría con los datos de entrada, las reglas o el modelo usado, y la decisión de la persona.

**Cómo se tiene que comportar (requisitos no funcionales):** poder reconstruir un cierre de mes meses después; no inventar una coincidencia entre factura y movimiento; que el cierre mensual no se trabe porque el agente quedó dando vueltas.

**Límites:**

- Datos: los movimientos del banco llegan todos los días; las facturas, con 1 a 3 días de atraso; a veces no hay un dato en común para cruzarlas. En la práctica, todo es **inventado**.
- Tiempo de respuesta: el lote de un día puede procesarse en unos minutos; no hace falta que sea al instante.
- Reglas: todo tiene que poder rastrearse para auditoría; los datos personales de los proveedores se cuidan; nada de datos reales de un empleador.
- Alcance: una empresa del grupo y un banco en la prueba piloto.

> [!WARNING]
> **Spoiler.** Si ya intentaste esta consigna, hay un [ejemplo resuelto en Case study](../../../case-study/ejemplos/01-conciliacion-finanzas.md) del mismo caso inventado (preguntas, recorte, recorrido y evaluación). Lo encara desde otro ángulo y no profundiza en la arquitectura, pero igual te adelanta el recorrido.

## Qué suelen evaluar

Es un ejercicio de práctica, no una ronda real. Te sirve para ensayar lo mismo que en el caso de fraude: permisos, la intervención de una persona, el registro de auditoría, la evaluación y un lanzamiento en el que el agente no modifica los sistemas centrales. Mirá la [plantilla](../../README.md).

## Para practicar más

### Preguntas que conviene hacer

- **¿Quién decide hoy que una conciliación está cerrada, y qué diferencia de monto se tolera?** Sin esa tolerancia, el agente no sabe cuándo una diferencia de centavos es un error y cuándo no importa.
- **¿Qué sistema manda cuando los datos no coinciden: el contable, el banco o un archivo exportado?** Necesitás una fuente que mande para saber contra qué comparar.
- **¿Algún día el agente va a poder registrar en el sistema contable, o siempre va a quedar en borrador?** Cambia cuánto control y cuánta auditoría tenés que diseñar desde ahora.
- **¿Hay varias empresas del grupo y varias monedas?** Cada una suma permisos, tipos de cambio y casos difíciles.
- **¿Qué diferencia se considera aceptable y cuál obliga a investigar?** Eso define qué va directo a una persona y qué puede resolver el agente.

### Qué te pueden cambiar o repreguntar

- Sistemas no da permiso para escribir en el sistema contable (eso ya es lo normal en este caso). La dirección quiere que el agente «también revise los cobros de otro sistema». ¿Cómo reorganizás el alcance sin prometer de más?
- Un asiento propuesto asignó dos facturas al mismo movimiento del banco. ¿Cómo lo detectás en la evaluación y en el registro de auditoría?
- Auditoría pide el registro de un cierre de hace tres meses.

## Para profundizar

Videos que ayudan con esta consigna:

1. **[Building more effective AI agents](https://www.youtube.com/watch?v=uhJJgc-0iTQ&t=855s)** (EN, ~19 min). Anthropic. Empieza en 14:15 (`t=855s`), capítulo «Common agent failure modes». Por qué un agente que escribe en un core necesita controles (el caso de conciliación es inventado; el video no habla de ningún empleador).
2. **[AI Engineer System Design Interview: Design a RAG System](https://www.youtube.com/watch?v=Gvqu0YXxlto&t=588s)** (EN, ~11 min). DataInterview. Empieza en 09:48 (`t=588s`), capítulo «Follow-up 2: Evaluation». Cómo hablar de evals cuando el costo de un error es alto.
3. **[FDE Mock Interview: How Would You Tackle SF Homelessness?](https://www.youtube.com/watch?v=fOLS2Hoougo&t=122s)** (EN, ~32 min). Aced (formerly Exponent). Empieza en 02:02 (`t=122s`), capítulo «Clarifying the problem scope». Práctica de aclarar un caso de negocio antes de diseñar.

<details>
<summary>Pistas (no es la solución)</summary>

- Leer y preparar borradores. El asiento queda en una fila de aprobación, no en el libro contable.
- Usá los tipos de diferencia como categorías para evaluar, en vez de un único porcentaje de aciertos.
- Permisos por empresa del grupo; el registro de auditoría cita las dos fuentes y la regla o el modelo que se usó.
- El caso ya te marca cómo evaluar: un historial de conciliaciones resueltas, aciertos por tipo de diferencia y casos difíciles.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Aclarar la tolerancia, los sistemas y que no hay escritura.
2. El recorrido del lote: cargar datos → buscar posibles coincidencias (reglas más IA) → borrador → aprobación.
3. Permisos, límite de monto y registro de auditoría.
4. Evaluación por tipo de diferencia y derivación a una persona.
5. Prueba piloto: una empresa del grupo, un banco y un cierre.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado. Este caso **no es una pregunta real**. Está armado a propósito con la forma del [agente de fraude con auditoría](03-agente-fraude-auditoria.md) (Anthropic, vía AgenticPrep).

**Fuente de la forma (no del enunciado):** Anthropic / AgenticPrep, s/f, [agenticprep.ai/discuss](https://agenticprep.ai/discuss).

**Lo que no tenés que hacer:** usar datos reales de un empleador o de un cliente. **Nunca datos de un empleador.**

</details>

---

[← Anterior: Agente de fraude](03-agente-fraude-auditoria.md) · [Siguiente → Sistemas agénticos](01-sistemas-agenticos-google.md)
