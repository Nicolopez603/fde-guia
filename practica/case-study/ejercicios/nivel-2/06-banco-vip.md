[fde](../../../../README.md) › [Práctica](../../../README.md) › [Case study](../../README.md) › [Nivel 2 — Intermedio](../../README.md#nivel-2) › **06. Banco VIP**

# «A bank wants to improve its VIP contact service lines. What would you do?»

Case / decomposition de 45 min (también hay una versión de role-play en inglés). La pregunta entre comillas es la que reporta Glassdoor.

**Nivel 2 — Intermedio** · [Ruta de la ronda](../../README.md#nivel-2)

> [!NOTE]
> **Nivel 2 — Intermedio.** Lo que entrena este nivel y el criterio para subir están en el [README de la ronda](../../README.md#niveles).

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

**Etiqueta:** Consigna original (según fuente) en la pregunta citada; el resto, reconstruida / ejemplo parecido inventado.

**Fuente:** Wonderful (Estambul), FDE, Glassdoor, relato propio (original leído), 18/08/2026 (el banco lo data en 08/2026). [glassdoor.com.ar/Entrevista/Wonderful-…](https://www.glassdoor.com.ar/Entrevista/Wonderful-Preguntas-entrevistas-E10999007.htm). El loop: 30 min con hiring, 15 con un FDE y una técnica con un caso de negocio vago que tenías que ir aclarando con preguntas paso a paso. Lo rechazaron 3 días después sin explicación. Ver [`loops-por-empresa.md`](../../../../entrevistas/loops-por-empresa.md).

**Lo que reporta la fuente:** «A bank wants to improve its VIP contact service lines. What would you do?» Se espera que lo aclares con preguntas, paso a paso.

> [!IMPORTANT]
> El [banco de preguntas](../../../../entrevistas/preguntas-reales.md) aclara que las fuentes reportan **el tema o un resumen**, no el texto oficial de la entrevista, salvo cuando abajo se cita entre comillas lo que sí aparece. **El resto de esta página es una consigna reconstruida / un ejemplo parecido inventado** para practicar. No afirmamos que la empresa haya pedido estos detalles.

## 2. Contexto del cliente

*Inventado a partir de esa frase.* Un banco (genérico, no un cliente publicado) quiere «mejorar» las líneas de contacto de clientes VIP: teléfono, y tal vez chat o un gerente de cuenta. No está dicho qué está roto (espera, calidad, horarios, un bot que no escala). Por eso hay que preguntar. Versión en inglés: [`../../cliente-en-ingles/ejercicios/01-banco-vip.md`](../../../cliente-en-ingles/ejercicios/nivel-3/01-banco-vip.md).

## Para entender la consigna

> [!NOTE]
> Los videos son de un **problema parecido**, no el enunciado oficial de una empresa ni de este loop. Si hay diagrama, muestra el escenario como lo ve el cliente (o un ejemplo de entrada/salida), **no la solución**.

### Escenario, como lo ve el cliente

```mermaid
flowchart LR
  VIP["Cliente VIP"] -->|"llama"| Linea["Líneas de contacto VIP\n(hoy, poco claras)"]
  Linea --> Retail["Cola retail\n(a veces cae acá)"]
  Linea --> AgenteVIP["Agente VIP"]
  Gerente["Gerente del banco"] -.->|"mejorar las líneas VIP"| Caso["Caso vago a aclarar"]

```

### Videos

1. **[FDE Mock Interview: How Would You Tackle SF Homelessness?](https://www.youtube.com/watch?v=fOLS2Hoougo&t=122s)** (EN, ~32 min). Aced (formerly Exponent). Empieza en 02:02 (`t=122s`), capítulo «Clarifying the problem scope», verificado en los capítulos del video el 27/11/2026. Caso vago, 10 min de preguntas: este mock es el más cercano en formato (el tema no es un banco).
2. **[What is a Forward Deployed Engineer? (with Founding Rippling FDE)](https://www.youtube.com/watch?v=Ck-LeYlAVbY&t=549s)** (EN, ~38 min). Aced (formerly Exponent). Empieza en 09:09 (`t=549s`), capítulo «Discovery and strategy», verificado en los capítulos del video el 27/11/2026. Cómo se ve el discovery en un FDE.

## 3. El pedido

Respondé la pregunta citada. No propongas un call center nuevo en el minuto uno. Aclará qué línea, qué VIP, qué métrica y un primer paso.

## 4. Requisitos

*Inventados después de tu discovery.* Un recorte posible: bajar espera en el teléfono VIP en un horario, o sacar de la línea general a un segmento, con un humano que sigue siendo dueño del caso. Nada de eso está en la fuente; es un ejemplo de alcance.

## 5. Restricciones

*Inventadas.* Datos: el banco rara vez te da el core el día uno; puede haber un CRM y grabaciones. Compliance: datos financieros y de identidad, fuerte. Presupuesto: una línea o un segmento, no todo el banco.

## 6. Preguntas que deberías hacer

- ¿Qué es VIP para ustedes y cuántos son?
- ¿Qué significa «improve» (espera, NPS, resolución al primer llamado, costo)?
- ¿Cómo lo miden hoy y cuál es el número?
- ¿Qué canales hay y cuál duele?
- ¿Qué está prohibido (un bot que dé saldos, por ejemplo)?

## 7. Qué suele evaluar el entrevistador

La propia fuente dice que se espera que lo aclares con preguntas, paso a paso. Es un caso de discovery, no de arquitectura. 10 min para preguntar.

## 8. Giros y repreguntas

- *Inventado:* «queremos un agente de voz que resuelva el 80%». ¿Cómo bajás la expectativa y proponés un piloto?
- *Inventado:* el horario VIP se cae los viernes. ¿Cambia el recorte?

## 9. Tiempo

**45 min** (en el relato de Estambul el bloque técnico iba después de screens más cortos; acá usá el timebox de esta ronda). Los primeros **10 solo para preguntar.**

<details>
<summary>Pistas (no es la solución)</summary>

- «Improve» no es un requisito. Hacelo medible.
- Un VIP line suele fracasar por identidad, por espera, o porque el bot no escala al gerente. Preguntá cuál es.
- Cerrá con un piloto (un segmento, un canal) y un next step con fecha.

</details>

<details>
<summary>Esquema de respuesta posible (solo outline)</summary>

1. Preguntas (VIP, métrica, canal, prohibiciones).
2. Cómo lo hacen hoy.
3. Un recorte y un MVP.
4. Riesgos (compliance, identidad).
5. Next step.

</details>

---

[← Anterior: Sistema interno tipo LinkedIn](04-sistema-interno-linkedin.md) · [Siguiente → Discovery enterprise](../nivel-3/07-discovery-enterprise.md)
