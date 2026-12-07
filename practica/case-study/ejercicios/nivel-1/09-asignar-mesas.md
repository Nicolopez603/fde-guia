[fde](../../../../README.md) › [Práctica](../../../README.md) › [Case study](../../README.md) › [Nivel 1 — Básico](../../README.md#nivel-1) › **09. Asignar mesas**

# Calentamiento: asignar mesas en un restaurante (20–25 min)

Un caso chico e inventado para practicar lo más importante de esta ronda: pasar los primeros 10 minutos solo haciendo preguntas, y después armar un modelo simple de 4 piezas. No sale de una entrevista real. La versión más difícil, con un cambio de requisitos en el medio, es el [hospital de Palantir](../nivel-3/01-hospital-habitaciones.md).

## La situación

El dueño de un restaurante de 40 cubiertos (inventado) te dice que quiere «asignar mesas mejor». No te dice qué está mal: eso lo tenés que averiguar vos.

### Cómo lo ve el cliente

```mermaid
flowchart LR
  Reserva["Reserva"] --> Host["Host / dueño"]
  Walkin["Walk-in"] --> Host
  Host --> Mesas["Mesas y cubiertos"]
  Host -->|"hoy: a mano, con fricción"| Hoy["Espera o mesas vacías"]
  Host -.->|"pide un criterio mejor"| Caso["Caso a modelar"]

```

(*Walk-in* es el cliente que llega sin reserva.)

## Qué tenés que hacer

1. Averiguá, preguntando, qué es lo que anda mal: ¿la gente espera mucho?, ¿quedan mesas vacías?, ¿se pisan las reservas con los que llegan sin reserva?
2. Armá un modelo con las piezas principales (mesa, reserva, cantidad de personas, turno) y una regla para decidir qué mesa le toca a quién.
3. Proponé un primer paso concreto.

En este ejercicio no te cambian el pedido en el medio; eso se practica en el caso del hospital.

**Tiempo:** 20 a 25 minutos, de los cuales los primeros 10 son solo para preguntar.

## Qué tiene que incluir

- Las preguntas que hiciste y lo que entendiste del problema.
- El modelo con sus 4 piezas.
- Una primera versión que se pueda probar en una semana.
- El próximo paso.

No hace falta diseñar un sistema de optimización complejo.

**Límites:** 20 a 25 minutos. No uses datos de un restaurante real ni números inventados como si fueran ciertos.

## Qué suelen evaluar

Si preguntás de verdad antes de proponer, y si terminás con un modelo chico y claro. Ver la [guía de la ronda](../../README.md).

## Para practicar más

### Preguntas que conviene hacer

- **¿Cuál es el problema, con un número o un ejemplo?** «Asignar mejor» puede querer decir menos espera o menos mesas vacías, y cada cosa se resuelve distinto.
- **¿Trabajan con reservas, con gente que llega sin reserva o con las dos?** Mezclar las dos es donde suelen aparecer los problemas.
- **¿Quién decide hoy qué mesa le toca a cada uno, y con qué regla?** Así entendés qué hay que mejorar y a quién tenés que convencer.
- **¿Qué no puede pasar nunca?** Por ejemplo, sentar a un cliente importante en la barra. Esas reglas tienen que estar en tu modelo.

### Qué te pueden cambiar o repreguntar

Si terminás antes, pensá un caso difícil (por ejemplo, un grupo de 12 sin reserva un viernes) y cómo lo resolvería tu regla.

## Para profundizar

Videos que ayudan con esta consigna:

1. **[FDE Mock Interview: How Would You Tackle SF Homelessness?](https://www.youtube.com/watch?v=fOLS2Hoougo&t=122s)** (EN, ~32 min). Aced (formerly Exponent). Empieza en 02:02 (`t=122s`), capítulo «Clarifying the problem scope». Mock FDE de un problema vago: los primeros minutos son aclarar alcance. El tema no es un restaurante.
2. **[How to Answer Any System Design Interview (The Delivery Framework)](https://www.youtube.com/watch?v=FkLAEAcQXcc&t=90s)** (EN, ~14 min). Hello Interview. Empieza en 01:30 (`t=90s`), capítulo «Functional requirements». Cómo bajar un pedido a requisitos, aunque el video sea de system design.
3. **[System Design I - Preview de system design](https://www.youtube.com/watch?v=ch8sLOXAQoc)** (ES, ~4 min). Preview en español del formato de una ronda de diseño.

<details>
<summary>Pistas (no es la solución)</summary>

- Piezas del modelo: mesa, reserva, cantidad de personas, y restricciones como «al lado de la ventana» o «adentro».
- Una prueba acotada: solo el turno del viernes.
- Próximo paso: un documento de una página para el viernes.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Preguntas.
2. Repetir el problema con tus palabras para confirmar que entendiste.
3. Piezas del modelo y la regla de asignación.
4. La prueba acotada y el próximo paso.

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
