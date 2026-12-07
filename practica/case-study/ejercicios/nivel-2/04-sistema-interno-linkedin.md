[fde](../../../../README.md) › [Práctica](../../../README.md) › [Case study](../../README.md) › [Nivel 2 — Intermedio](../../README.md#nivel-2) › **04. Sistema interno tipo LinkedIn**

# Decomposition de un sistema interno tipo LinkedIn

Case / decomposition de 45 min. La fuente (Taro) reporta «decompose an internal LinkedIn-like system».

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

**Etiqueta:** Consigna original (según fuente) en la frase citada; el resto, reconstruida / ejemplo parecido inventado.

**Fuente:** Palantir, Taro, relato propio, 23/06/2025, sin oferta: [jointaro.com/interviews/companies/palantir/experiences/…](https://www.jointaro.com/interviews/companies/palantir/experiences/forward-deployed-software-engineer-united-states-june-23-2025-no-offer-neutral-781aeeb7/). El banco lo data en 06/2025. [banco](../../../../entrevistas/preguntas-reales.md).

**Lo que reporta la fuente:** «decompose an internal LinkedIn-like system» / hacer decomposition de un sistema interno tipo LinkedIn. No detalla qué features (feed, jobs, graph, mensajería) pedían.

> [!IMPORTANT]
> El [banco de preguntas](../../../../entrevistas/preguntas-reales.md) aclara que las fuentes reportan **el tema o un resumen**, no el texto oficial de la entrevista, salvo cuando abajo se cita entre comillas lo que sí aparece. **El resto de esta página es una consigna reconstruida / un ejemplo parecido inventado** para practicar. No afirmamos que la empresa haya pedido estos detalles.

## 2. Contexto del cliente

*Inventado para practicar.* Una empresa grande quiere un directorio interno «tipo LinkedIn»: perfiles, quién conoce a quién, y poder encontrar a alguien por skill o por proyecto. No es la red pública. El relato no dice qué recorte le dieron; vos tenés que proponer uno y aclararlo.

## Para entender la consigna

> [!NOTE]
> Los videos son de un **problema parecido**, no el enunciado oficial de una empresa ni de este loop. Si hay diagrama, muestra el escenario como lo ve el cliente (o un ejemplo de entrada/salida), **no la solución**.

### Escenario, como lo ve el cliente

```mermaid
flowchart LR
  Emp["Empleado"] --> Dir["Directorio interno\ntipo LinkedIn"]
  Perfil["Perfiles, skills, equipos"] --> Dir
  Buscar["Búsqueda de gente\ny de expertise"] --> Dir
  Dir -->|"conexiones / organigrama"| Emp

```

### Videos

1. **[How to Answer Any System Design Interview (The Delivery Framework)](https://www.youtube.com/watch?v=FkLAEAcQXcc&t=51s)** (EN, ~14 min). Hello Interview. Empieza en 00:51 (`t=51s`), capítulo «The Delivery Framework», verificado en los capítulos del video el 27/11/2026. Decomposition de un producto con varias entidades (el ejemplo del video no es un LinkedIn interno).
2. **[System Design Interview: A Step-By-Step Guide](https://www.youtube.com/watch?v=i7twT3x5yv8&t=99s)** (EN, ~10 min). ByteByteGo. Empieza en 01:39 (`t=99s`), capítulo «Step 1 Understand the Problem», verificado en los capítulos del video el 27/11/2026. Guía corta para no perder el problema de vista.
3. **[System Design I - Preview de Interview Ready](https://www.youtube.com/watch?v=ch8sLOXAQoc)** (ES, ~4 min). Silver-dev. Preview en español de system design / case.

## 3. El pedido

Hacé la decomposition de ese sistema interno. Elegí un recorte (por ejemplo perfiles + búsqueda + grafo de «trabajó con») y bajalo a entidades, flujos y un MVP. No intentes clonar todo LinkedIn en 45 min.

## 4. Requisitos

*Inventados.* Funcionales del recorte sugerido: alta de perfil, conexiones o «trabajó en el mismo proyecto», búsqueda por nombre y skill.

No funcionales: permisos (no todos ven a todos, si el cliente lo pide); una búsqueda útil en una org de miles, no de cientos de millones.

## 5. Restricciones

*Inventadas.* Datos: un HRIS o un export como semilla; los perfiles se completan a mano. Latencia: búsqueda en un par de segundos. Compliance: datos de empleados, sin scrapear LinkedIn de verdad. Presupuesto: un directorio interno, no un feed de ads.

## 6. Preguntas que deberías hacer

- ¿Para qué lo quieren (encontrar expertos, onboarding, staffing)?
- ¿Cuáles son las 3 features del día uno?
- ¿Hay un grafo explícito o basta el organigrama?
- ¿Quién ve qué?
- ¿De dónde sale el dato inicial?

## 7. Qué suele evaluar el entrevistador

Decomp Palantir: acotar un sistema enorme, modelar, no perderse en features. La frase de Taro es el prompt; el recorte lo ponés vos, en voz alta.

## 8. Giros y repreguntas

- *Inventado:* ahora también quieren un feed. ¿Qué entra y qué dejás afuera?
- *Inventado:* el directorio no puede mostrar a gente de otra unidad de negocio.

## 9. Tiempo

**45 min.** Los primeros **10 solo para preguntar.**

<details>
<summary>Pistas (no es la solución)</summary>

- Decí explícitamente: «no es el LinkedIn público; el MVP es X y no es Y».
- Entidades: Person, Profile, Skill, Project/Team, Connection o Membership.
- Búsqueda: al principio, un índice; el grafo puede ser una segunda fase.
- No diseñes el news feed salvo que te lo pidan.

</details>

<details>
<summary>Esquema de respuesta posible (solo outline)</summary>

1. Job-to-be-done y recorte.
2. Entidades y permisos.
3. Flujos: alta, búsqueda, «quién conoce a».
4. Qué queda afuera.
5. MVP y un giro de permisos.

</details>

---

[← Anterior: Analistas e investigaciones](03-analistas-investigaciones.md) · [Siguiente → Banco VIP](06-banco-vip.md)
