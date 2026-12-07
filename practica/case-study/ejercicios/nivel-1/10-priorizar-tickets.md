[fde](../../../../README.md) › [Práctica](../../../README.md) › [Case study](../../README.md) › [Nivel 1 — Básico](../../README.md#nivel-1) › **10. Priorizar tickets**

# Calentamiento: priorizar tickets de un soporte L1 (20–25 min)

Segundo caso chico e inventado: un queue de soporte, para practicar restricciones y un criterio explícito, todavía sin giro a mitad de caso.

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

**Fuente:** Calentamiento inventado de esta ronda. No está en el banco FDE.

**Lo que reporta la fuente:** No aplica: no es un relato de entrevista. Es un calentamiento de esta ronda.

> [!NOTE]
> **Calentamiento inventado.** No es un enunciado reportado en un loop FDE. Sirve para subir de a poco, no para afirmar que una empresa lo pregunta así.

> [!IMPORTANT]
> El [banco de preguntas](../../../../entrevistas/preguntas-reales.md) aclara que las fuentes reportan **el tema o un resumen**, no el texto oficial, salvo citas. **Esta página es un calentamiento inventado** para practicar.

## 2. Contexto del cliente

Un jefe de soporte (ficticio) tiene 200 tickets/día y «no saben cuál agarrar». 20–25 min, 10 de preguntas.

## Para entender la consigna

> [!NOTE]
> Los videos son de un **problema parecido**, no el enunciado oficial de una empresa ni de este loop. Si hay diagrama, muestra el escenario como lo ve el cliente (o un ejemplo de entrada/salida), **no la solución**.

### Escenario, como lo ve el cliente

```mermaid
flowchart LR
  User["Usuario"] -->|"ticket"| Cola["Cola L1\n~200/día"]
  Cola --> Agente["Agente de soporte"]
  Agente -->|"hoy: no saben cuál agarrar"| Caos["SLA en riesgo"]
  Jefe["Jefe de soporte"] -.->|"pide un criterio"| Cola

```

### Videos

1. **[FDE Mock Interview: How Would You Tackle SF Homelessness?](https://www.youtube.com/watch?v=fOLS2Hoougo&t=122s)** (EN, ~32 min). Aced (formerly Exponent). Empieza en 02:02 (`t=122s`), capítulo «Clarifying the problem scope», verificado en los capítulos del video el 27/11/2026. Misma idea: un dolor operativo vago que hay que acotar con preguntas.
2. **[System Design Interview: A Step-By-Step Guide](https://www.youtube.com/watch?v=i7twT3x5yv8&t=166s)** (EN, ~10 min). ByteByteGo. Empieza en 02:46 (`t=166s`), capítulo «Step 2 Clarify», verificado en los capítulos del video el 27/11/2026. Paso de aclarar constraints, en una guía corta.

## 3. El pedido

Aclará SLA, severidad, canales y qué pasa cuando todo es «urgente». Proponé un criterio de priorización y un piloto (un equipo, una semana). Next step.

## 4. Requisitos

Un modelo (ticket, severidad, SLA, dueño) y una regla que se pueda explicar en una frase. Qué queda afuera del piloto.

## 5. Restricciones

20–25 min. Sin datos de un servicio de soporte real.

## 6. Preguntas que deberías hacer

- ¿Qué es un ticket «crítico» hoy?
- ¿Hay un SLA escrito?
- ¿Quién puede recategorizar?
- ¿Qué pasa con los que envejecen?

## 7. Qué suele evaluar el entrevistador

Criterio explícito + piloto, no un «vamos a poner IA» sin regla.

## 8. Giros y repreguntas

Si terminás antes, agregá un caso borde o un follow-up chico. No hace falta un giro de entrevista real.

## 9. Tiempo

20–25 min.

<details>
<summary>Pistas (no es la solución)</summary>

- Severidad × vencimiento del SLA es un buen piso.
- El piloto no automatiza respuestas el día uno: solo ordena la cola.
- Una excepción humana documentada.

</details>

<details>
<summary>Esquema de respuesta posible (solo outline)</summary>

1. Discovery. 2. Regla. 3. Piloto. 4. Next step.

</details>

---

[← Anterior: Asignar mesas](09-asignar-mesas.md) · [Siguiente → Analistas e investigaciones](../nivel-2/03-analistas-investigaciones.md)
