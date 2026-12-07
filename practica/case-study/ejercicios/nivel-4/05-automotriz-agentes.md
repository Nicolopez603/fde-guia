[fde](../../../../README.md) › [Práctica](../../../README.md) › [Case study](../../README.md) › [Nivel 4 — Nivel entrevista FDE real](../../README.md#nivel-4) › **05. Automotriz y agentes**

# Automotriz: agentes de IA en varias áreas, requisitos indefinidos

Case / decomposition de 45 min a partir de un relato de segunda mano sobre Google FDE: una automotriz quiere desplegar agentes de IA en varias áreas, con requisitos sin definir a propósito.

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

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** Google, segunda mano, 07/2026. Reddit r/Karavine (automotriz y Trie): [reddit.com/r/Karavine/comments/1vznnrr/…](https://www.reddit.com/r/Karavine/comments/1vznnrr/google_forward_deployed_engineer_fde_interview/). [banco](../../../../entrevistas/preguntas-reales.md).

**Lo que reporta la fuente:** Una automotriz quiere desplegar agentes de IA en varias áreas del negocio, con requisitos sin definir a propósito. No lista las áreas ni el enunciado oficial. Es relato de segunda mano.

> [!IMPORTANT]
> El [banco de preguntas](../../../../entrevistas/preguntas-reales.md) aclara que las fuentes reportan **el tema o un resumen**, no el texto oficial de la entrevista, salvo cuando abajo se cita entre comillas lo que sí aparece. **El resto de esta página es una consigna reconstruida / un ejemplo parecido inventado** para practicar. No afirmamos que la empresa haya pedido estos detalles.

## 2. Contexto del cliente

*Inventado para practicar.* Una automotriz (genérica) dice «queremos agentes en toda la compañía»: postventa, fábrica, comercial, finanzas. No hay un sponsor único ni una métrica. El ejercicio es precisamente no comprar el «toda la compañía» y hacer discovery.

## Para entender la consigna

> [!NOTE]
> Los videos son de un **problema parecido**, no el enunciado oficial de una empresa ni de este loop. Si hay diagrama, muestra el escenario como lo ve el cliente (o un ejemplo de entrada/salida), **no la solución**.

### Escenario, como lo ve el cliente

```mermaid
flowchart LR
  Dir["Dirección de la automotriz"] -->|"queremos agentes en varias áreas"| Vos["Vos, en un caso vago"]
  Area1["Área 1\n(requisitos no definidos)"] -.-> Vos
  Area2["Área 2"] -.-> Vos
  Vos -->|"preguntas, un piloto, un no-goal"| Dir

```

### Videos

1. **[How We Build Effective Agents: Barry Zhang, Anthropic](https://www.youtube.com/watch?v=D7_ipDqhtwk&t=151s)** (EN, ~15 min). AI Engineer. Empieza en 02:31 (`t=151s`), capítulo «When to build an agent», verificado en los capítulos del video el 27/11/2026. Requisitos indefinidos: cuándo un agente tiene sentido en un área del negocio y cuándo no.
2. **[FDE Mock Interview: How Would You Tackle SF Homelessness?](https://www.youtube.com/watch?v=fOLS2Hoougo&t=122s)** (EN, ~32 min). Aced (formerly Exponent). Empieza en 02:02 (`t=122s`), capítulo «Clarifying the problem scope», verificado en los capítulos del video el 27/11/2026. Cómo explorar un caso amplio sin diseñarlo todo el día uno.
3. **[I Landed a $530K Forward Deployed Engineer Job Offer at Google](https://www.youtube.com/watch?v=D0eHUcbOpUk&t=529s)** (EN, ~13 min). Eric Tech. Empieza en 08:49 (`t=529s`), capítulo «Google's FDE Interview Rounds», verificado en los capítulos del video el 27/11/2026. Contexto de una ronda FDE en Google (el capítulo es general; no confirmé el minuto de la automotriz).

## 3. El pedido

Tratá el caso como un discovery / decomposition, no como un diseño de diez agentes. Aclará áreas, valor, un piloto y qué queda afuera. Los requisitos indefinidos son parte de lo que la fuente reporta: tenés que preguntar.

## 4. Requisitos

*Inventados una vez que vos acotás.* Un piloto típico (si el entrevistador no te lleva a otro lado): un solo dominio, por ejemplo postventa (turno de taller o status de un reclamo), con un humano en el circuito y sin escritura en el sistema core el día uno.

## 5. Restricciones

*Inventadas.* Datos: sistemas viejos por área, sin un data lake. Latencia: no es el tema el día uno. Compliance: datos de clientes y de planta; no mezclarlos. Presupuesto: un piloto de unas semanas, no un roll-out nacional.

## 6. Preguntas que deberías hacer

- ¿Quién paga esto y qué le duele esta semana?
- ¿Hay un área con más datos y un dueño claro?
- ¿Qué está prohibido (chasis, precios, datos de empleados)?
- ¿Cómo sabrían que el piloto funcionó?
- ¿Ya intentaron un bot y qué pasó?

## 7. Qué suele evaluar el entrevistador

La fuente dice que los requisitos vienen indefinidos a propósito: evalúa discovery, no un catálogo de agentes. Un candidato de Anthropic recibió «wanted more discovery depth» en un caso parecido (otra empresa). Ver [plantilla](../../README.md).

## 8. Giros y repreguntas

- El director quiere «los cuatro pilares a la vez». ¿Cómo decís que no, con un plan?
- *Inventado:* IT no da acceso a la planta. ¿Qué piloto sobrevive?

## 9. Tiempo

**45 min.** Los primeros **10 solo para preguntar.**

<details>
<summary>Pistas (no es la solución)</summary>

- Elegí un área con un job medible y dejá el resto en un backlog visible.
- Un mapa de «read / draft / write» por sistema te salva de prometer de más.
- Cerrá con un piloto, una métrica y una fecha.

</details>

<details>
<summary>Esquema de respuesta posible (solo outline)</summary>

1. Preguntas de dolor, dueño y prohibiciones.
2. Elegir un dominio y una métrica.
3. MVP de 1–2 semanas (solo lectura).
4. Riesgos y evals.
5. Qué no se hace ahora.

</details>

---

[← Anterior: Red de clínicas](08-red-de-clinicas.md) · [Siguiente → Case study](../../README.md)
