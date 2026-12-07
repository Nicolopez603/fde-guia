[fde](../../../../README.md) › [Práctica](../../../README.md) › [Case study](../../README.md) › [Nivel 2 — Intermedio](../../README.md#nivel-2) › **04. Sistema interno tipo LinkedIn**

# Decomposition de un sistema interno tipo LinkedIn

Un caso de 45 minutos a partir de un relato de Palantir en Taro. El candidato reportó: «decompose an internal LinkedIn-like system» (partí en piezas un sistema interno parecido a LinkedIn).

## La situación

*Inventado para practicar.* Una empresa grande quiere un directorio interno parecido a LinkedIn: perfiles de empleados, quién trabajó con quién, y una forma de encontrar a alguien por lo que sabe hacer o por el proyecto en el que está. No es la red pública. El relato no dice qué parte le pidieron diseñar, así que vos tenés que proponer qué parte vas a resolver y decirlo en voz alta.

### Cómo lo ve el cliente

```mermaid
flowchart LR
  Emp["Empleado"] --> Dir["Directorio interno\ntipo LinkedIn"]
  Perfil["Perfiles, skills, equipos"] --> Dir
  Buscar["Búsqueda de gente\ny de expertise"] --> Dir
  Dir -->|"conexiones / organigrama"| Emp

```

## Qué tenés que hacer

Partí el sistema en piezas. Elegí una parte acotada (por ejemplo: perfiles, búsqueda y «quién trabajó con quién») y bajala a datos, flujos y una primera versión. No intentes copiar LinkedIn entero en 45 minutos.

**Tiempo:** 45 minutos. Los primeros 10, solo para preguntar.

## Qué tiene que incluir

**Lo que tiene que hacer la parte que elijas** (*ejemplo inventado*): crear un perfil, registrar quién trabajó en el mismo proyecto que quién, y buscar gente por nombre y por habilidad.

**Condiciones:** controlar quién puede ver a quién, si el cliente lo pide, y que la búsqueda funcione bien en una empresa de miles de personas (no de cientos de millones, como LinkedIn).

**Límites** (*inventados*): los datos iniciales salen del sistema de recursos humanos o de un archivo exportado, y cada uno completa su perfil a mano. La búsqueda tiene que responder en un par de segundos. Son datos de empleados: no se copia nada del LinkedIn real. Es un directorio interno, no una red con publicidad.

## Qué suelen evaluar

En la *decomposition* de Palantir se evalúa si podés recortar un sistema enorme a algo manejable, modelarlo y no perderte en funciones de más. La frase del relato es la consigna; el recorte lo elegís vos y lo explicás.

## Para practicar más

### Preguntas que conviene hacer

- **¿Para qué lo quieren?** No es lo mismo encontrar expertos, ayudar a los que recién entran o armar equipos para proyectos. El objetivo define qué parte diseñar primero.
- **¿Cuáles son las 3 funciones que necesitan desde el primer día?** Así acotás el problema.
- **¿Hace falta registrar quién trabajó con quién o alcanza con el organigrama?** El organigrama ya existe; lo otro hay que construirlo.
- **¿Quién puede ver qué?** Puede haber áreas que no deben verse entre sí.
- **¿De dónde salen los datos al principio?** Si no hay datos, nadie va a usar el directorio.

### Qué te pueden cambiar o repreguntar

- Un cambio (*inventado*): ahora también quieren un muro de novedades. ¿Qué incluís y qué dejás afuera?
- Un cambio (*inventado*): el directorio no puede mostrar a gente de otra unidad de negocio.

## Para profundizar

Videos que ayudan con esta consigna:

1. **[How to Answer Any System Design Interview (The Delivery Framework)](https://www.youtube.com/watch?v=FkLAEAcQXcc&t=51s)** (EN, ~14 min). Hello Interview. Empieza en 00:51 (`t=51s`), capítulo «The Delivery Framework». Decomposition de un producto con varias entidades (el ejemplo del video no es un LinkedIn interno).
2. **[System Design Interview: A Step-By-Step Guide](https://www.youtube.com/watch?v=i7twT3x5yv8&t=99s)** (EN, ~10 min). ByteByteGo. Empieza en 01:39 (`t=99s`), capítulo «Step 1 Understand the Problem». Guía corta para no perder el problema de vista.
3. **[System Design I - Preview de system design](https://www.youtube.com/watch?v=ch8sLOXAQoc)** (ES, ~4 min). Preview en español de system design / case.

<details>
<summary>Pistas (no es la solución)</summary>

- Decilo explícitamente: «no es el LinkedIn público; la primera versión incluye esto y no incluye aquello».
- Piezas del modelo: persona, perfil, habilidad, proyecto o equipo, y la relación «trabajó con».
- Para la búsqueda alcanza al principio con un índice; registrar quién conoce a quién puede ser una segunda etapa.
- No diseñes el muro de novedades salvo que te lo pidan.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Para qué lo quieren y qué parte vas a resolver.
2. Piezas del modelo y quién ve qué.
3. Flujos: crear perfil, buscar, ver quién conoce a quién.
4. Qué queda afuera.
5. Primera versión y qué cambia si te restringen los permisos.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna original (según fuente) en la frase citada; el resto, reconstruida / ejemplo parecido inventado.

**Fuente:** Palantir, Taro, relato propio, 23/06/2025, sin oferta: [jointaro.com/interviews/companies/palantir/experiences/…](https://www.jointaro.com/interviews/companies/palantir/experiences/forward-deployed-software-engineer-united-states-june-23-2025-no-offer-neutral-781aeeb7/). El banco lo data en 06/2025. [banco](../../../../entrevistas/preguntas-reales.md).

**Lo que reporta la fuente:** «decompose an internal LinkedIn-like system» / hacer decomposition de un sistema interno tipo LinkedIn. No detalla qué features (feed, jobs, graph, mensajería) pedían.

</details>

---

[← Anterior: Analistas e investigaciones](03-analistas-investigaciones.md) · [Siguiente → Banco VIP](06-banco-vip.md)
