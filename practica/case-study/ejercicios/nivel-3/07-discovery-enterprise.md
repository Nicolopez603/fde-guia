[fde](../../../../README.md) › [Práctica](../../../README.md) › [Case study](../../README.md) › [Nivel 3 — Avanzado](../../README.md#nivel-3) › **07. Discovery enterprise**

# Escenario enterprise: discovery, piloto, seguridad, rollout y adopción

Case / discovery de 45 min a partir de lo que AgenticPrep describe para Anthropic: un escenario enterprise ambiguo.

**Nivel 3 — Avanzado** · [Ruta de la ronda](../../README.md#nivel-3)

## Contexto del cliente

*Inventado para practicar las etapas que sí nombra la fuente (discovery, piloto, revisión de seguridad, lanzamiento y adopción).* Una empresa de seguros (genérica) quiere «meter IA en operaciones». Hay un workflow de carga de siniestros, un sistema viejo y un equipo de seguridad que todavía no miró esto. No uses datos de un empleador real.

## Para entender la consigna

### Escenario, como lo ve el cliente

```mermaid
flowchart LR
  Dir["Dirección"] -->|"hay un dolor, poco definido"| FDE["Vos, en discovery"]
  FDE -->|"preguntas, alcance, piloto"| Dir
  Seguridad["Seguridad / compliance"] -.-> FDE
  Usuarios["Usuarios del workflow"] -.-> FDE
  FDE -->|"próximos pasos, adopción"| Dir

```

### Videos

1. **[What is a Forward Deployed Engineer? (with Founding Rippling FDE)](https://www.youtube.com/watch?v=Ck-LeYlAVbY&t=549s)** (EN, ~38 min). Aced (formerly Exponent). Empieza en 09:09 (`t=549s`), capítulo «Discovery and strategy». Discovery y estrategia, el corazón de esta consigna.
2. **[FDE Mock Interview: How Would You Tackle SF Homelessness?](https://www.youtube.com/watch?v=fOLS2Hoougo&t=1526s)** (EN, ~32 min). Aced (formerly Exponent). Empieza en 25:26 (`t=1526s`), capítulo «Interview debrief». Debrief de un caso FDE: qué se evalúa cuando no hay una sola respuesta.

## El pedido

Recorré, en este orden, lo que la fuente lista: **discovery del workflow**, **scope del piloto**, **revisión de seguridad**, **rollout** y **métricas de adopción**. No empieces por la arquitectura.

## Requisitos

*Inventados una vez acotado.* Un piloto típico: el agente lee un reclamo y propone un borrador de carga; un humano confirma; no se escribe en el core el día uno.

## Restricciones

*Inventadas.* Datos: el sistema de siniestros exporta o tiene API de lectura limitada. Seguridad va a preguntar por datos personales, logs y si el modelo es externo. Presupuesto: un tipo de siniestro, un equipo.

## Preguntas que deberías hacer

- ¿Cuál es el workflow hoy, paso a paso, y dónde se traba?
- ¿Qué sería un piloto que seguridad pueda aceptar?
- ¿Qué datos no pueden salir?
- ¿Cómo medirían adopción (uso semanal, tiempo de carga, retrabajo)?
- ¿Quién es el sponsor y quién puede vetar?

## Qué suele evaluar el entrevistador

La fuente arma el caso alrededor de discovery, seguridad y adopción, no de un modelo. En este repo, un candidato de Anthropic recibió «wanted more discovery depth» (otro relato). Ver [plantilla](../../README.md).

## Giros y repreguntas

- Seguridad veta el provider externo. ¿Qué piloto sobrevive?
- El sponsor quiere un rollout a todo el país en 30 días. ¿Cómo lo frenás con un plan?

## Tiempo

**45 min.** Los primeros **10 solo para preguntar.**

<details>
<summary>Pistas (no es la solución)</summary>

- Usá los cinco bloques de la fuente como índice de tu pizarra.
- Adopción no es accuracy: es si el equipo lo usa y deja el Excel.
- Seguridad: datos, acceso, retención, human-in-the-loop.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Workflow actual y dolor.
2. Scope del piloto (read + draft).
3. Preguntas de seguridad y mitigaciones.
4. Rollout por fases.
5. Métricas de adopción y una fecha de revisión.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** Anthropic, AgenticPrep Discuss, relato propio anónimo, s/f. [agenticprep.ai/discuss](https://agenticprep.ai/discuss). [banco](../../../../entrevistas/preguntas-reales.md); [`por-empresa.md`](../../../../entrevistas/por-empresa.md).

**Lo que reporta la fuente:** Escenario enterprise ambiguo: discovery del workflow, scope del piloto, revisión de seguridad, rollout y métricas de adopción. No hay un dominio oficial (no dice «es de tal industria»).

</details>

---

[← Anterior: Banco VIP](../nivel-2/06-banco-vip.md) · [Siguiente → Hospital y habitaciones](01-hospital-habitaciones.md)
