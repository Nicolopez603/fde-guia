[fde](../../../../README.md) › [Práctica](../../../README.md) › [Case study](../../README.md) › [Nivel 1 — Básico](../../README.md#nivel-1) › **10. Priorizar tickets**

# Calentamiento: priorizar tickets de un soporte L1 (20–25 min)

Segundo caso chico e inventado: una cola de pedidos de soporte. Sirve para practicar cómo trabajar con restricciones y proponer un criterio claro, todavía sin cambios de pedido en el medio.

## La situación

El jefe de un equipo de soporte (inventado) recibe unos 200 pedidos de ayuda (*tickets*) por día, y su equipo «no sabe cuál agarrar primero».

### Cómo lo ve el cliente

```mermaid
flowchart LR
  User["Usuario"] -->|"ticket"| Cola["Cola L1\n~200/día"]
  Cola --> Agente["Agente de soporte"]
  Agente -->|"hoy: no saben cuál agarrar"| Caos["SLA en riesgo"]
  Jefe["Jefe de soporte"] -.->|"pide un criterio"| Cola

```

(L1 es el primer nivel de soporte, el que recibe todo. El SLA es el tiempo máximo de respuesta que prometieron.)

## Qué tenés que hacer

1. Averiguá cuánto tiempo prometieron para responder (el SLA), cómo se mide la gravedad de un pedido, por qué canales llegan y qué pasa cuando todo parece urgente.
2. Proponé un criterio para decidir qué pedido se atiende primero.
3. Proponé una prueba con un solo equipo durante una semana.
4. Cerrá con el próximo paso.

**Tiempo:** 20 a 25 minutos, de los cuales los primeros 10 son solo para preguntar.

## Qué tiene que incluir

- Un modelo con las piezas principales: pedido, gravedad, tiempo prometido y responsable.
- Una regla de prioridad que se pueda explicar en una frase.
- Qué queda afuera de la prueba.

**Límites:** 20 a 25 minutos. No uses datos de un servicio de soporte real.

## Qué suelen evaluar

Un criterio claro y una prueba acotada, en lugar de un «vamos a poner IA» sin ninguna regla.

## Para practicar más

### Preguntas que conviene hacer

- **¿Qué hace que hoy un pedido sea «crítico»?** Si no hay una definición, la regla de prioridad no tiene sobre qué apoyarse.
- **¿El tiempo de respuesta prometido está escrito en algún lado?** Si está escrito, es una restricción dura; si no, es algo que conviene acordar.
- **¿Quién puede cambiar la gravedad de un pedido?** Si cualquiera puede marcar todo como urgente, la regla se rompe.
- **¿Qué pasa con los pedidos que quedan viejos sin atender?** Una buena regla evita que queden olvidados para siempre.

### Qué te pueden cambiar o repreguntar

Si terminás antes, pensá un caso difícil (por ejemplo, 50 pedidos urgentes que llegan juntos por una caída del sistema) y cómo lo maneja tu regla.

## Para profundizar

Videos que ayudan con esta consigna:

1. **[FDE Mock Interview: How Would You Tackle SF Homelessness?](https://www.youtube.com/watch?v=fOLS2Hoougo&t=122s)** (EN, ~32 min). Aced (formerly Exponent). Empieza en 02:02 (`t=122s`), capítulo «Clarifying the problem scope». Misma idea: un dolor operativo vago que hay que acotar con preguntas.
2. **[System Design Interview: A Step-By-Step Guide](https://www.youtube.com/watch?v=i7twT3x5yv8&t=166s)** (EN, ~10 min). ByteByteGo. Empieza en 02:46 (`t=166s`), capítulo «Step 2 Clarify». Paso de aclarar constraints, en una guía corta.

<details>
<summary>Pistas (no es la solución)</summary>

- Combinar la gravedad con cuánto falta para que venza el tiempo prometido es un buen punto de partida.
- La prueba no tiene que responder pedidos automáticamente desde el primer día: alcanza con ordenar la cola.
- Dejá por escrito cuándo una persona puede saltearse la regla.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Preguntas para entender el problema.
2. La regla de prioridad.
3. La prueba acotada.
4. El próximo paso.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado (calentamiento, no sale de una entrevista real de FDE).

**Fuente:** Calentamiento inventado de esta ronda. No está en el banco FDE.

**Lo que reporta la fuente:** No aplica: no es un relato de entrevista. Es un calentamiento de esta ronda.

> [!NOTE]
> **Calentamiento inventado.** No es una consigna que alguien haya reportado en una entrevista real de FDE. Sirve para subir de a poco, no para afirmar que una empresa lo pregunta así.

</details>

---

[← Anterior: Asignar mesas](09-asignar-mesas.md) · [Siguiente → Analistas e investigaciones](../nivel-2/03-analistas-investigaciones.md)
