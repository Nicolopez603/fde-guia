[fde](../../../../README.md) › [Práctica](../../../README.md) › [Case study](../../README.md) › [Nivel 3 — Avanzado](../../README.md#nivel-3) › **02. Red de depósitos**

# Red de depósitos y rutas: costo, demanda y una caída

Un caso de 45 minutos a partir de un relato de Palantir: una red de depósitos y rutas donde hay que gastar lo menos posible sin dejar de abastecer a nadie, y pensar qué pasa si se cae un depósito o la demanda se dispara.

## La situación

*Inventado para practicar.* Una red de 6 depósitos y varias rutas de camiones abastece a las tiendas de una región. Cada depósito tiene una capacidad y un costo de envío distinto. Hoy el plan de envíos se arma a mano una vez por semana. No es un cliente real de Palantir.

### Cómo lo ve el cliente

```mermaid
flowchart LR
  Demanda["Demanda por región"] --> Red["Red de depósitos y rutas"]
  DepA["Depósito A"] --> Red
  DepB["Depósito B"] --> Red
  Red -->|"entregas + costo"| Clientes["Clientes"]
  Shock["¿Qué pasa si se cae un depósito\no se dispara la demanda?"] -.-> Red

```

## Qué tenés que hacer

Partí el problema en piezas:

1. Cómo representás los depósitos, las rutas, la capacidad y lo que pide cada tienda.
2. Cómo armás un plan que cueste lo menos posible y abastezca a todas las tiendas.
3. Qué hacés si se cae un depósito o la demanda se dispara (esto lo pide el relato).

Casi sin escribir código.

**Tiempo:** 45 minutos. Los primeros 10, solo para preguntar.

## Qué tiene que incluir

**Lo que el sistema tiene que hacer:**

- Representar la red de depósitos y rutas.
- Proponer un plan: qué sale de qué depósito hacia qué tienda.
- Marcar lo que no se puede cubrir.

**Condiciones que tiene que cumplir:**

- Poder rearmar el plan si se cae un depósito.
- Explicar qué se pierde y qué se gana entre gastar menos y cubrir más.
- En la prueba, una persona confirma el plan antes de usarlo.

**Límites** (*inventados*): los datos son la demanda de la semana anterior más un pronóstico aproximado; no son en tiempo real. El plan semanal puede tardar unos minutos en calcularse; rearmarlo por una caída conviene que sea rápido. No uses datos reales de un cliente. Para empezar, una región, no todo el país.

## Qué suelen evaluar

Lo mismo que en el resto de esta ronda de Palantir: aclarar el problema, modelarlo, identificar las reglas, decidir con sus costos y beneficios, y responder al «¿y si pasa esto?» (se cae un depósito o sube la demanda), que sí aparece en el relato. Los primeros 10 minutos, solo preguntas.

## Para practicar más

### Preguntas que conviene hacer

- **¿La demanda es diaria o semanal? ¿Se puede dividir un pedido entre dos depósitos?** Cambia mucho cómo armás el plan.
- **¿Hay plazos de entrega prometidos o solo importa el costo?** Si hay plazos, son una regla más que no se puede romper.
- **¿Los camiones tienen capacidad máxima y horarios de entrega?** Son restricciones que tu plan tiene que respetar.
- **«Abastecer a todos», ¿es obligatorio o se puede dejar algo sin cubrir?** Si se puede dejar un faltante, el problema se vuelve más flexible.
- **¿Quién arma y ejecuta el plan hoy?** Es la persona que va a usar lo que propongas.

### Qué te pueden cambiar o repreguntar

- **Esto sí aparece en el relato:** se cae un depósito o la demanda se dispara. Explicá qué se manda por otro camino, qué se deja de entregar y cómo te das cuenta a tiempo.
- Un cambio extra (*inventado*): un depósito no puede abastecer a ciertas tiendas por un contrato.

## Para profundizar

Videos que ayudan con esta consigna:

1. **[FDE Mock Interview: How Would You Tackle SF Homelessness?](https://www.youtube.com/watch?v=fOLS2Hoougo&t=815s)** (EN, ~32 min). Aced (formerly Exponent). Empieza en 13:35 (`t=815s`), capítulo «Refining strategy and challenges». Encajar un shock (se cae un depósito, sube la demanda) sin rehacer todo.
2. **[How to Answer Any System Design Interview (The Delivery Framework)](https://www.youtube.com/watch?v=FkLAEAcQXcc&t=51s)** (EN, ~14 min). Hello Interview. Empieza en 00:51 (`t=51s`), capítulo «The Delivery Framework». Requisitos y un diseño que después podés estresar.

<details>
<summary>Pistas (no es la solución)</summary>

- Piezas del modelo: depósito, ruta, tienda, capacidad, costo, demanda y faltante.
- Primero, un modelo que una persona pueda entender. El cálculo óptimo puede venir después, o empezar con una regla simple.
- La pregunta de «qué pasa si se cae un depósito» es el centro del caso: un plan que no se puede rearmar no sirve.
- No propongas agentes de IA: este caso es de una red con reglas y capacidades.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Aclarar el objetivo (gastar menos o cubrir más) y cada cuánto se planifica.
2. Modelo de datos y reglas obligatorias y flexibles.
3. Cómo se arma el plan y cómo se explica.
4. Qué hacer si se cae un depósito o sube la demanda.
5. Primera versión y próximo paso.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** Palantir, relato propio, 02/2026 (mismo tipo de decomp que el hospital; el loop habla de «armar una cadena de suministro»). [banco](../../../../entrevistas/preguntas-reales.md); [`por-empresa.md`](../../../../entrevistas/por-empresa.md). Relato new grad, 12/02/2026: [r/InterviewCoderHQ](https://www.reddit.com/r/InterviewCoderHQ/comments/1r2iu0o/palantir_new_grad_software_engineer_interview/).

**Lo que reporta la fuente:** Una red de depósitos y rutas con costos y capacidades distintas: minimizar el costo de entrega cubriendo la demanda. ¿Qué pasa si se cae un depósito o se dispara la demanda?

</details>

---

[← Anterior: Hospital y habitaciones](01-hospital-habitaciones.md) · [Siguiente → SOW de una página](11-sow-una-pagina.md)
