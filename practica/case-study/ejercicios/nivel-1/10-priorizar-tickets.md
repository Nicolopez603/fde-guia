[fde](../../../../README.md) › [Práctica](../../../README.md) › [Case study](../../README.md) › [Nivel 1 — Básico](../../README.md#nivel-1) › **10. Priorizar tickets**

# Calentamiento: priorizar tickets de un soporte L1 (20–25 min)

Segundo caso chico e inventado: un queue de soporte, para practicar restricciones y un criterio explícito, todavía sin giro a mitad de caso.

**Nivel 1 — Básico** · [Ruta de la ronda](../../README.md#nivel-1)

## Contexto del cliente

Un jefe de soporte (ficticio) tiene 200 tickets/día y «no saben cuál agarrar». 20–25 min, 10 de preguntas.

## Para entender la consigna

### Escenario, como lo ve el cliente

```mermaid
flowchart LR
  User["Usuario"] -->|"ticket"| Cola["Cola L1\n~200/día"]
  Cola --> Agente["Agente de soporte"]
  Agente -->|"hoy: no saben cuál agarrar"| Caos["SLA en riesgo"]
  Jefe["Jefe de soporte"] -.->|"pide un criterio"| Cola

```

### Videos

1. **[FDE Mock Interview: How Would You Tackle SF Homelessness?](https://www.youtube.com/watch?v=fOLS2Hoougo&t=122s)** (EN, ~32 min). Aced (formerly Exponent). Empieza en 02:02 (`t=122s`), capítulo «Clarifying the problem scope». Misma idea: un dolor operativo vago que hay que acotar con preguntas.
2. **[System Design Interview: A Step-By-Step Guide](https://www.youtube.com/watch?v=i7twT3x5yv8&t=166s)** (EN, ~10 min). ByteByteGo. Empieza en 02:46 (`t=166s`), capítulo «Step 2 Clarify». Paso de aclarar constraints, en una guía corta.

## El pedido

Aclará SLA, severidad, canales y qué pasa cuando todo es «urgente». Proponé un criterio de priorización y un piloto (un equipo, una semana). Next step.

## Requisitos

Un modelo (ticket, severidad, SLA, dueño) y una regla que se pueda explicar en una frase. Qué queda afuera del piloto.

## Restricciones

20–25 min. Sin datos de un servicio de soporte real.

## Preguntas que deberías hacer

- ¿Qué es un ticket «crítico» hoy?
- ¿Hay un SLA escrito?
- ¿Quién puede recategorizar?
- ¿Qué pasa con los que envejecen?

## Qué suele evaluar el entrevistador

Criterio explícito + piloto, no un «vamos a poner IA» sin regla.

## Giros y repreguntas

Si terminás antes, agregá un caso borde o un follow-up chico. No hace falta un giro de entrevista real.

## Tiempo

20–25 min.

<details>
<summary>Pistas (no es la solución)</summary>

- Severidad × vencimiento del SLA es un buen piso.
- El piloto no automatiza respuestas el día uno: solo ordena la cola.
- Una excepción humana documentada.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Discovery. 2. Regla. 3. Piloto. 4. Next step.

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
