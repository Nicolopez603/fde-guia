[fde](../../../../README.md) › [Práctica](../../../README.md) › [Case study](../../README.md) › [Nivel 1 — Básico](../../README.md#nivel-1) › **09. Asignar mesas**

# Calentamiento: asignar mesas en un restaurante (20–25 min)

Caso chico e inventado para practicar los primeros 10 minutos solo preguntando, y un modelo de 4 entidades. No es una entrevista real de FDE. El hospital de Palantir (nivel 3) es la versión con giro.

**Nivel 1 — Básico** · [Ruta de la ronda](../../README.md#nivel-1)

## Contexto del cliente

Un dueño de un restaurante de 40 cubiertos (ficticio) quiere «asignar mesas mejor». 20–25 min, los primeros 10 solo preguntas.

## Para entender la consigna

### Escenario, como lo ve el cliente

```mermaid
flowchart LR
  Reserva["Reserva"] --> Host["Host / dueño"]
  Walkin["Walk-in"] --> Host
  Host --> Mesas["Mesas y cubiertos"]
  Host -->|"hoy: a mano, con fricción"| Hoy["Espera o mesas vacías"]
  Host -.->|"pide un criterio mejor"| Caso["Caso a modelar"]

```

### Videos

1. **[FDE Mock Interview: How Would You Tackle SF Homelessness?](https://www.youtube.com/watch?v=fOLS2Hoougo&t=122s)** (EN, ~32 min). Aced (formerly Exponent). Empieza en 02:02 (`t=122s`), capítulo «Clarifying the problem scope». Mock FDE de un problema vago: los primeros minutos son aclarar alcance. El tema no es un restaurante.
2. **[How to Answer Any System Design Interview (The Delivery Framework)](https://www.youtube.com/watch?v=FkLAEAcQXcc&t=90s)** (EN, ~14 min). Hello Interview. Empieza en 01:30 (`t=90s`), capítulo «Functional requirements». Cómo bajar un pedido a requisitos, aunque el video sea de system design.
3. **[System Design I - Preview de system design](https://www.youtube.com/watch?v=ch8sLOXAQoc)** (ES, ~4 min). Preview en español del formato de una ronda de diseño.

## El pedido

Aclará qué está roto (espera, mesas vacías, walk-ins vs. reservas). Modelá entidades (mesa, reserva, cubiertos, turno) y un criterio de asignación. Un próximo paso. **No** te cambian el requisito en el medio: eso queda para el hospital.

## Requisitos

Discovery + un modelo + un MVP de una semana + un próximo paso. Sin un motor de optimización de 20 minutos.

## Restricciones

20–25 min. Sin datos de un restaurante real. Sin métricas inventadas.

## Preguntas que deberías hacer

- ¿Cuál es el dolor, en un número o en una anécdota?
- ¿Hay reservas, walk-ins, o ambos?
- ¿Quién decide hoy, y con qué regla?
- ¿Qué no puede pasar (dejar a un VIP en la barra)?

## Qué suele evaluar el entrevistador

Si preguntás de verdad y dejás un modelo chico. Ver plantilla de la ronda (10 min solo preguntas).

## Giros y repreguntas

Si terminás antes, agregá un caso borde o un follow-up chico. No hace falta un giro de entrevista real.

## Tiempo

20–25 min (10 de preguntas).

<details>
<summary>Pistas (no es la solución)</summary>

- Entidades: mesa, reserva, cubiertos, restricción (ventana, interior).
- Un piloto: solo el turno de viernes.
- Next step: un one-pager el viernes.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Preguntas. 2. Restate. 3. Entidades y regla. 4. Piloto y próximo paso.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado (calentamiento, no sale de una entrevista real de FDE).

**Fuente:** Calentamiento inventado. La habilidad (preguntar antes de diseñar, modelar entidades) es la de la [plantilla](../../README.md) y de los relatos de decomposition de Palantir, pero este restaurante no está en ninguna fuente.

**Lo que reporta la fuente:** No aplica: no es un relato de entrevista. Es un calentamiento de esta ronda.

> [!NOTE]
> **Calentamiento inventado.** No es una consigna que alguien haya reportado en una entrevista real de FDE. Sirve para subir de a poco, no para afirmar que una empresa lo pregunta así.

</details>

---

[← Anterior: Case study](../../README.md) · [Siguiente → Priorizar tickets](10-priorizar-tickets.md)
