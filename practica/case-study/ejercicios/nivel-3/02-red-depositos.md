[fde](../../../../README.md) › [Práctica](../../../README.md) › [Case study](../../README.md) › [Nivel 3 — Avanzado](../../README.md#nivel-3) › **02. Red de depósitos**

# Red de depósitos y rutas: costo, demanda y una caída

Case / decomposition de 45 min a partir de un relato de Palantir: una red de depósitos y rutas, minimizar el costo cubriendo la demanda, y qué pasa si se cae un depósito o se dispara la demanda.

**Nivel 3 — Avanzado** · [Ruta de la ronda](../../README.md#nivel-3)

## Contexto del cliente

*Inventado para practicar.* Una red de 6 depósitos y varias rutas de camión abastece tiendas de una región. Cada depósito tiene capacidad y un costo de salida distinto. Hoy el plan se arma a mano una vez por semana. No es un cliente real de Palantir.

## Para entender la consigna

### Escenario, como lo ve el cliente

```mermaid
flowchart LR
  Demanda["Demanda por región"] --> Red["Red de depósitos y rutas"]
  DepA["Depósito A"] --> Red
  DepB["Depósito B"] --> Red
  Red -->|"entregas + costo"| Clientes["Clientes"]
  Shock["¿Qué pasa si se cae un depósito\no se dispara la demanda?"] -.-> Red

```

### Videos

1. **[FDE Mock Interview: How Would You Tackle SF Homelessness?](https://www.youtube.com/watch?v=fOLS2Hoougo&t=815s)** (EN, ~32 min). Aced (formerly Exponent). Empieza en 13:35 (`t=815s`), capítulo «Refining strategy and challenges». Encajar un shock (se cae un depósito, sube la demanda) sin rehacer todo.
2. **[How to Answer Any System Design Interview (The Delivery Framework)](https://www.youtube.com/watch?v=FkLAEAcQXcc&t=51s)** (EN, ~14 min). Hello Interview. Empieza en 00:51 (`t=51s`), capítulo «The Delivery Framework». Requisitos y un diseño que después podés estresar.

## El pedido

Hacé la decomposition: cómo modelás depósitos, rutas, capacidad y demanda; cómo proponés un plan de menor costo que cubra la demanda; y, porque la fuente lo pide, qué hacés si se cae un depósito o se dispara la demanda. Casi sin código.

## Requisitos

Funcionales: representar la red; proponer un plan (qué va de dónde a dónde); marcar lo que no se puede cubrir.

No funcionales: poder recalcular si se cae un nodo; explicar el trade-off costo vs. cobertura; un humano confirma el plan en el piloto.

## Restricciones

*Inventadas.* Datos: demanda de la semana anterior más un pronóstico tosco; no es tiempo real. Latencia: un plan semanal puede tardar minutos; un recálculo por una caída, mejor en menos de unos minutos. Compliance: nada especial más que no usar datos reales de un cliente. Presupuesto: una región, no el país.

## Preguntas que deberías hacer

- ¿La demanda es diaria o semanal? ¿Se puede partir un pedido?
- ¿Hay slas de entrega o solo costo?
- ¿Los camiones tienen capacidad y ventanas horarias?
- ¿«Cubrír la demanda» es duro (hard constraint) o se puede dejar un faltante?
- ¿Quién ejecuta el plan hoy?

## Qué suele evaluar el entrevistador

Misma ronda de decomp de Palantir: aclarar, modelar, restricciones, trade-offs, y el contrafactual (cae un depósito / sube la demanda) que sí está en la fuente. 10 min para preguntar.

## Giros y repreguntas

- **Sí está en la fuente:** se cae un depósito, o se dispara la demanda. Hablá qué se reencamina, qué se recorta y cómo lo ves.
- Giro extra (*inventado*): un depósito no puede servir a ciertas tiendas por un contrato.

## Tiempo

**45 min.** Los primeros **10 solo para preguntar.**

<details>
<summary>Pistas (no es la solución)</summary>

- Entidades: depósito, ruta (o arco), tienda, capacidad, costo, demanda, faltante.
- Primero un modelo que un humano entienda; el solver puede ser «después», o una heurística.
- El contrafactual es el corazón: un plan que no se puede rearmar no sirve.
- No te vayas a un orquestador de agentes: este caso es de red y restricciones.

</details>

<details>
<summary>Esquema de respuesta posible (solo outline)</summary>

1. Aclarar objetivo (costo vs. cobertura) y horizonte.
2. Modelo de datos y restricciones duras/blandas.
3. Cómo se arma un plan (y cómo se explica).
4. Caída de un depósito y pico de demanda.
5. MVP y next step.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** Palantir, relato propio, 02/2026 (mismo tipo de decomp que el hospital; el loop habla de «armar una cadena de suministro»). [banco](../../../../entrevistas/preguntas-reales.md); [`loops-por-empresa.md`](../../../../entrevistas/loops-por-empresa.md). Relato new grad, 12/02/2026: [r/InterviewCoderHQ](https://www.reddit.com/r/InterviewCoderHQ/comments/1r2iu0o/palantir_new_grad_software_engineer_interview/).

**Lo que reporta la fuente:** Una red de depósitos y rutas con costos y capacidades distintas: minimizar el costo de entrega cubriendo la demanda. ¿Qué pasa si se cae un depósito o se dispara la demanda?

</details>

---

[← Anterior: Hospital y habitaciones](01-hospital-habitaciones.md) · [Siguiente → SOW de una página](11-sow-una-pagina.md)
