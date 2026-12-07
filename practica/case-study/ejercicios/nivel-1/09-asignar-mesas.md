[fde](../../../../README.md) › [Práctica](../../../README.md) › [Case study](../../README.md) › [Nivel 1 — Básico](../../README.md#nivel-1) › **09. Asignar mesas**

# Calentamiento: asignar mesas en un restaurante (20–25 min)

Caso chico e inventado para practicar los primeros 10 minutos solo preguntando, y un modelo de 4 entidades. No es un loop FDE. El hospital de Palantir (nivel 3) es la versión con giro.

**Nivel 1 — Básico** · [Ruta de la ronda](../../README.md#nivel-1)

> [!NOTE]
> **Nivel 1 — Básico.** Lo que entrena este nivel y el criterio para subir están en el [README de la ronda](../../README.md#niveles).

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

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado (calentamiento, no es un loop FDE).

**Fuente:** Calentamiento inventado. La habilidad (preguntar antes de diseñar, modelar entidades) es la de la [plantilla](../../README.md) y de los relatos de decomposition de Palantir, pero este restaurante no está en ninguna fuente.

**Lo que reporta la fuente:** No aplica: no es un relato de entrevista. Es un calentamiento de esta ronda.

> [!NOTE]
> **Calentamiento inventado.** No es un enunciado reportado en un loop FDE. Sirve para subir de a poco, no para afirmar que una empresa lo pregunta así.

> [!IMPORTANT]
> El [banco de preguntas](../../../../entrevistas/preguntas-reales.md) aclara que las fuentes reportan **el tema o un resumen**, no el texto oficial, salvo citas. **Esta página es un calentamiento inventado** para practicar.

## 2. Contexto del cliente

Un dueño de un restaurante de 40 cubiertos (ficticio) quiere «asignar mesas mejor». 20–25 min, los primeros 10 solo preguntas.

## Para entender la consigna

> [!NOTE]
> Los videos son de un **problema parecido**, no el enunciado oficial de una empresa ni de este loop. Si hay diagrama, muestra el escenario como lo ve el cliente (o un ejemplo de entrada/salida), **no la solución**.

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

1. **[FDE Mock Interview: How Would You Tackle SF Homelessness?](https://www.youtube.com/watch?v=fOLS2Hoougo&t=122s)** (EN, ~32 min). Aced (formerly Exponent). Empieza en 02:02 (`t=122s`), capítulo «Clarifying the problem scope», verificado en los capítulos del video el 27/11/2026. Mock FDE de un problema vago: los primeros minutos son aclarar alcance. El tema no es un restaurante.
2. **[How to Answer Any System Design Interview (The Delivery Framework)](https://www.youtube.com/watch?v=FkLAEAcQXcc&t=90s)** (EN, ~14 min). Hello Interview. Empieza en 01:30 (`t=90s`), capítulo «Functional requirements», verificado en los capítulos del video el 27/11/2026. Cómo bajar un pedido a requisitos, aunque el video sea de system design.
3. **[System Design I - Preview de Interview Ready](https://www.youtube.com/watch?v=ch8sLOXAQoc)** (ES, ~4 min). Silver-dev. Preview en español del formato de una ronda de diseño.

## 3. El pedido

Aclará qué está roto (espera, mesas vacías, walk-ins vs. reservas). Modelá entidades (mesa, reserva, cubiertos, turno) y un criterio de asignación. Un next step. **No** te cambian el requisito en el medio: eso queda para el hospital.

## 4. Requisitos

Discovery + un modelo + un MVP de una semana + un next step. Sin un motor de optimización de 20 minutos.

## 5. Restricciones

20–25 min. Sin datos de un restaurante real. Sin métricas inventadas.

## 6. Preguntas que deberías hacer

- ¿Cuál es el dolor, en un número o en una anécdota?
- ¿Hay reservas, walk-ins, o ambos?
- ¿Quién decide hoy, y con qué regla?
- ¿Qué no puede pasar (dejar a un VIP en la barra)?

## 7. Qué suele evaluar el entrevistador

Si preguntás de verdad y dejás un modelo chico. Ver plantilla de la ronda (10 min solo preguntas).

## 8. Giros y repreguntas

Si terminás antes, agregá un caso borde o un follow-up chico. No hace falta un giro de entrevista real.

## 9. Tiempo

20–25 min (10 de preguntas).

<details>
<summary>Pistas (no es la solución)</summary>

- Entidades: mesa, reserva, cubiertos, restricción (ventana, interior).
- Un piloto: solo el turno de viernes.
- Next step: un one-pager el viernes.

</details>

<details>
<summary>Esquema de respuesta posible (solo outline)</summary>

1. Preguntas. 2. Restate. 3. Entidades y regla. 4. Piloto y next step.

</details>

---

[← Anterior: Case study](../../README.md) · [Siguiente → Priorizar tickets](10-priorizar-tickets.md)
