[fde](../../../../README.md) › [Práctica](../../../README.md) › [Case study](../../README.md) › [Nivel 4 — Nivel entrevista FDE real](../../README.md#nivel-4) › **08. Red de clínicas**

# Red de clínicas (caso inventado, estilo Palantir hospital)

Case de práctica **inventado**, copiando la forma del hospital de Palantir. Ya existía un resumen en [`casos-de-practica.md`](../../../../entrevistas/casos-de-practica.md); acá está la consigna completa.

**Nivel 4 — Nivel entrevista FDE real** · [Ruta de la ronda](../../README.md#nivel-4)

> [!NOTE]
> **Nivel 4 — Nivel entrevista FDE real.** Lo que entrena este nivel y el criterio para subir están en el [README de la ronda](../../README.md#niveles).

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

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado (caso enteramente inventado).

**Fuente:** Caso inventado de este repo, 27/11/2026, en [`entrevistas/casos-de-practica.md`](../../../../entrevistas/casos-de-practica.md) (caso 1), con la forma del [hospital de Palantir](../nivel-3/01-hospital-habitaciones.md). No es una pregunta real.

**Lo que reporta la fuente:** No hay fuente de entrevista. El caso inventado del repo: una red de 4 clínicas de una ciudad mediana quiere bajar el ausentismo y la espera telefónica; sistema de turnos viejo sin API que exporta un CSV a la noche; WhatsApp Business; 60 médicos con agendas distintas. Giro: IT no da escritura y la dirección quiere validar coberturas de obra social.

> [!IMPORTANT]
> **Caso de práctica inventado.** No es una pregunta de Palantir ni de una clínica real. No uses datos de clientes reales.

## 2. Contexto del cliente

Una red de 4 clínicas de una ciudad mediana (escenario de práctica; no uses datos reales de ningún cliente). Tiene un sistema de turnos viejo sin API que solo exporta un CSV a la noche, un número de WhatsApp Business y 60 médicos con agendas distintas.

## Para entender la consigna

> [!NOTE]
> Los videos son de un **problema parecido**, no el enunciado oficial de una empresa ni de este loop. Si hay diagrama, muestra el escenario como lo ve el cliente (o un ejemplo de entrada/salida), **no la solución**.

### Escenario, como lo ve el cliente

```mermaid
flowchart LR
  Sede1["Sede A"] --> Red["Red de clínicas\n(caso inventado)"]
  Sede2["Sede B"] --> Red
  Turnos["Turnos y cobertura"] --> Red
  Dir["Dirección médica"] -->|"pide coordinar mejor"| Red
  Giro["Giro a mitad de caso\n(IT no escribe / cobertura)"] -.-> Red

```

### Videos

1. **[FDE Mock Interview: How Would You Tackle SF Homelessness?](https://www.youtube.com/watch?v=fOLS2Hoougo&t=815s)** (EN, ~32 min). Aced (formerly Exponent). Empieza en 13:35 (`t=815s`), capítulo «Refining strategy and challenges», verificado en los capítulos del video el 27/11/2026. Caso con giro: cómo reformular y seguir. El hospital/clínica de esta página es inventado.
2. **[How to Answer Any System Design Interview (The Delivery Framework)](https://www.youtube.com/watch?v=FkLAEAcQXcc&t=706s)** (EN, ~14 min). Hello Interview. Empieza en 11:46 (`t=706s`), capítulo «FAQ: interruptions, staff level, the whiteboard», verificado en los capítulos del video el 27/11/2026. Qué hacer cuando te interrumpen o te cambian el alcance.
3. **[What is a Forward Deployed Engineer? (with Founding Rippling FDE)](https://www.youtube.com/watch?v=Ck-LeYlAVbY&t=549s)** (EN, ~38 min). Aced (formerly Exponent). Empieza en 09:09 (`t=549s`), capítulo «Discovery and strategy», verificado en los capítulos del video el 27/11/2026. Discovery con un stakeholder no técnico.

## 3. El pedido

¿Qué construirías? Hacé la decomposition en 45 min. El giro a mitad del caso (ya escrito en el caso inventado): IT no da acceso de escritura y la dirección quiere que también se validen las coberturas de obra social.

## 4. Requisitos

Como en el caso original del repo: preguntá qué significa «ausentismo», cuánto es hoy y quién lo mide. Entidades: paciente, turno, médico, sede y cobertura. Datos con lag de 1 día. Primera versión: recordatorios y confirmaciones leyendo el CSV, sin escribir en el sistema. Fallas posibles: turnos duplicados, cambios del mismo día y un paciente que responde otra cosa.

## 5. Restricciones

Datos: CSV nocturno (lag de 1 día); WhatsApp como canal. Latencia: los recordatorios salen en un batch, no hace falta tiempo real. Compliance: salud, sin historiales clínicos en el bot; sin datos reales. Presupuesto: la red de 4 sedes, un canal.

## 6. Preguntas que deberías hacer

- ¿Qué es ausentismo y quién lo mide?
- ¿Cuánta espera telefónica hay hoy?
- ¿El CSV incluye cancelaciones del mismo día?
- ¿IT va a dar escritura en algún momento?
- ¿Qué pasa si el paciente responde algo que no es sí/no?

## 7. Qué suele evaluar el entrevistador

Es práctica de decomp, no una ronda real. Sirve para ensayar el giro (sin escritura + un alcance extra) y no saltar a la arquitectura. Ver [plantilla](../../README.md).

## 8. Giros y repreguntas

- **Ya está en el caso:** IT no da escritura, y piden validar coberturas de obra social. Adaptá el MVP (quizá la cobertura queda para una fase 2, o se valida a mano con una lista).
- Un médico cambia la agenda después del CSV.

## 9. Tiempo

**45 min.** Los primeros **10 solo para preguntar.**

<details>
<summary>Pistas (no es la solución)</summary>

- El caso del repo ya marca el MVP: recordatorios y confirmaciones leyendo el CSV, sin escritura.
- No prometas validar toda la obra social si no hay un padrón confiable.
- Fallas: duplicados, cambios del mismo día, respuesta libre del paciente.

</details>

<details>
<summary>Esquema de respuesta posible (solo outline)</summary>

1. Preguntar ausentismo, métrica y el CSV.
2. Entidades y lag de 1 día.
3. MVP de recordatorios, sin escritura.
4. Giro: cobertura y no-write; rearmar alcance.
5. Riesgos y next step.

</details>

---

[← Anterior: SOW de una página](../nivel-3/11-sow-una-pagina.md) · [Siguiente → Automotriz y agentes](05-automotriz-agentes.md)
