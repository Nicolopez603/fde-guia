[fde](../../../../README.md) › [Práctica](../../../README.md) › [Case study](../../README.md) › [Nivel 3 — Avanzado](../../README.md#nivel-3) › **07. Discovery enterprise**

# Escenario enterprise: discovery, piloto, seguridad, rollout y adopción

Un caso de 45 minutos para practicar cómo entender el problema de una empresa grande antes de proponer nada. Está armado a partir de lo que describe AgenticPrep para Anthropic: un escenario de empresa grande, a propósito poco claro.

## La situación

*Inventado para practicar las etapas que sí nombra el relato: entender el problema, acotar una prueba, pasar la revisión de seguridad, lanzar y medir si la gente lo usa.*

Una aseguradora (genérica) quiere «meter IA en operaciones». Hay un proceso de carga de siniestros, un sistema viejo y un equipo de seguridad que todavía no miró nada de esto. No uses datos de un empleador real.

### Cómo lo ve el cliente

```mermaid
flowchart LR
  Dir["Dirección"] -->|"hay un dolor, poco definido"| FDE["Vos, en discovery"]
  FDE -->|"preguntas, alcance, piloto"| Dir
  Seguridad["Seguridad / compliance"] -.-> FDE
  Usuarios["Usuarios del workflow"] -.-> FDE
  FDE -->|"próximos pasos, adopción"| Dir

```

## Qué tenés que hacer

Recorré, en este orden, las cinco etapas que lista el relato:

1. **Entender el proceso actual** (*discovery*): cómo se trabaja hoy y dónde se traba.
2. **Acotar una prueba** (*piloto*): qué parte vas a resolver primero.
3. **Revisión de seguridad:** qué va a preguntar el equipo de seguridad y cómo lo resolvés.
4. **Lanzamiento por etapas** (*rollout*).
5. **Cómo medir si la gente lo usa** (*adopción*).

No empieces por la arquitectura.

**Tiempo:** 45 minutos. Los primeros 10, solo para preguntar.

## Qué tiene que incluir

Una prueba concreta, una vez que acotaste el problema. Un ejemplo (*inventado*): el sistema lee un siniestro y propone un borrador de la carga; una persona lo revisa y confirma; el primer día no se escribe nada en el sistema central.

**Límites** (*inventados*): del sistema de siniestros se pueden exportar datos o leerlos con permisos limitados. Seguridad va a preguntar por los datos personales, por los registros de quién hizo qué y por si el modelo de IA corre fuera de la empresa. Para empezar, un tipo de siniestro y un equipo.

## Qué suelen evaluar

El relato arma el caso alrededor de entender el problema, la seguridad y que la gente lo use, no del modelo de IA. En otro relato, un candidato de Anthropic recibió como devolución «wanted more discovery depth» (querían que indagara más el problema). Ver la [guía de la ronda](../../README.md).

## Para practicar más

### Preguntas que conviene hacer

- **¿Cómo es hoy el proceso, paso a paso, y dónde se traba?** Sin esto no sabés qué mejorar.
- **¿Qué prueba podría aceptar el equipo de seguridad?** Si seguridad no la aprueba, la prueba no arranca.
- **¿Qué datos no pueden salir de la empresa?** Define si podés usar un modelo de IA externo.
- **¿Cómo van a medir que la gente lo usa?** Por ejemplo: cuántos lo usan por semana, cuánto tarda la carga o cuántas veces hay que corregirla.
- **¿Quién impulsa el proyecto y quién lo puede frenar?** Tenés que conocer a los dos desde el principio.

### Qué te pueden cambiar o repreguntar

- Seguridad no permite usar un modelo de IA de una empresa externa. ¿Qué prueba sigue siendo posible?
- Quien impulsa el proyecto quiere lanzarlo en todo el país en 30 días. ¿Cómo lo frenás con un plan concreto?

## Para profundizar

Videos que ayudan con esta consigna:

1. **[What is a Forward Deployed Engineer? (with Founding Rippling FDE)](https://www.youtube.com/watch?v=Ck-LeYlAVbY&t=549s)** (EN, ~38 min). Aced (formerly Exponent). Empieza en 09:09 (`t=549s`), capítulo «Discovery and strategy». Discovery y estrategia, el corazón de esta consigna.
2. **[FDE Mock Interview: How Would You Tackle SF Homelessness?](https://www.youtube.com/watch?v=fOLS2Hoougo&t=1526s)** (EN, ~32 min). Aced (formerly Exponent). Empieza en 25:26 (`t=1526s`), capítulo «Interview debrief». Debrief de un caso FDE: qué se evalúa cuando no hay una sola respuesta.

<details>
<summary>Pistas (no es la solución)</summary>

- Usá las cinco etapas del relato como índice de lo que vas a dibujar o escribir.
- Que la gente lo use no es lo mismo que el sistema acierte: la pregunta es si el equipo lo adopta y deja de usar su planilla de Excel.
- Para seguridad: qué datos se usan, quién accede, cuánto tiempo se guardan y dónde interviene una persona.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Cómo es el proceso hoy y qué duele.
2. La prueba acotada (solo leer y proponer borradores).
3. Preguntas de seguridad y cómo las resolvés.
4. Lanzamiento por etapas.
5. Cómo medir que la gente lo usa y cuándo revisarlo.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** Anthropic, AgenticPrep Discuss, relato propio anónimo, s/f. [agenticprep.ai/discuss](https://agenticprep.ai/discuss). [banco](../../../../entrevistas/preguntas-reales.md); [`por-empresa.md`](../../../../entrevistas/por-empresa.md).

**Lo que reporta la fuente:** Escenario enterprise ambiguo: discovery del workflow, scope del piloto, revisión de seguridad, rollout y métricas de adopción. No hay un dominio oficial (no dice «es de tal industria»).

</details>

---

[← Anterior: Banco VIP](../nivel-2/06-banco-vip.md) · [Siguiente → Hospital y habitaciones](01-hospital-habitaciones.md)
