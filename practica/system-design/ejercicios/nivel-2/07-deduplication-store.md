[fde](../../../../README.md) › [Práctica](../../../README.md) › [System design](../../README.md) › [Nivel 2 — Intermedio](../../README.md#nivel-2) › **07. Deduplication store**

# Diseñar un deduplication store, con foco en IA

Práctica de diseño de sistemas (45 a 60 minutos) basada en un relato de una entrevista en DevRev, para un rol de IA aplicada: diseñar un almacén que detecte registros duplicados (*deduplication store*), con foco en IA.

## La situación

*Inventado para practicar. El relato no dice de qué tipo de datos se trata.*

El equipo de soporte de una empresa (genérica) recibe pedidos de ayuda (*tickets*) que muchas veces hablan del mismo problema: el cliente escribe dos veces, un bot abre un ticket y una persona abre otro, o dos clientes reportan la misma caída del servicio. Quieren un sistema que, cuando entra un ticket nuevo, diga si ya hay uno igual o casi igual y los agrupe, y que consulte a una persona cuando no está claro.

### Cómo lo ve el cliente

```mermaid
flowchart LR
  Src1["Fuente A"] --> Store["Dedup store\n(a diseñar)"]
  Src2["Fuente B"] --> Store
  Src3["Fuente C"] --> Store
  Store -->|"registros únicos\n+ posibles duplicados"| App["Aplicación que consulta"]

```

## Qué tenés que hacer

Diseñá el almacén y la parte de IA. Aclará qué cuenta como duplicado, cómo lo detectás (reglas fijas, comparación por significado con *embeddings*, un modelo, o una mezcla), cómo funciona cuando se guarda un ticket y cuando se consulta, y qué pasa cuando el sistema se equivoca.

**Tiempo:** 45 a 60 minutos. Usá los primeros 8 a 10 minutos solo para preguntar, sobre todo qué cuenta como duplicado.

## Qué tiene que incluir

*Inventado, alrededor del tema del relato: un almacén de deduplicación con foco en IA.*

**Lo que el sistema hace (requisitos funcionales):** guardar un ticket y obtener un duplicado seguro o un «posible duplicado»; unir o vincular tickets; consultar cuál es el ticket principal de un grupo; que una persona revise los casos dudosos; poder explicar por qué se agruparon (texto parecido, mismo cliente, mismo rango de tiempo).

**Cómo se tiene que comportar (requisitos no funcionales):** no esconder un problema real al juntarlo con otro que no corresponde; responder rápido cuando se crea un ticket; poder deshacer una unión; dejar registro de cada unión para poder revisarla.

**Límites:**

*Inventados.*

- Datos: texto desprolijo, idiomas mezclados y pocos identificadores en común. La prueba piloto tiene el volumen de un solo equipo, no el de todo internet.
- Tiempo de respuesta: al crear un ticket, la sugerencia de duplicado tiene que aparecer en menos de 2 segundos.
- Reglas: el texto puede tener datos personales, así que el índice no puede terminar en un repositorio público.
- Alcance: un solo tipo de registro (tickets) en la primera versión.

## Qué suelen evaluar

El relato solo dice «almacén de deduplicación, con foco en IA». En una ronda de FDE con IA suele pesar: que definas bien el problema, que propongas una mezcla de técnicas que puedas defender (no solo «uso embeddings y listo»), que digas cómo lo evaluás y qué cuesta equivocarse. El material no incluye una rúbrica oficial de DevRev.

## Para practicar más

### Preguntas que conviene hacer

- **¿Qué es un duplicado para ustedes: el mismo problema, el mismo cliente o el mismo texto?** Son tres definiciones distintas y cada una lleva a un diseño diferente.
- **¿Qué es peor: juntar dos tickets que en realidad eran distintos, o dejar separados dos que eran el mismo?** Juntar de más puede esconder un problema real; separar de más solo duplica trabajo. La respuesta define qué tan exigente tiene que ser el sistema.
- **¿La unión se hace sola o siempre la confirma una persona?** Cambia cuánto riesgo podés asumir con el modelo.
- **¿Además del texto, hay algún dato que identifique al cliente, como el número de cuenta o de pedido?** Un dato así es mucho más confiable que comparar textos y te ahorra trabajo.
- **¿Hace falta poder deshacer uniones de hace un mes?** Si sí, tenés que guardar el historial de cada unión, no solo el resultado.

### Qué te pueden cambiar o repreguntar

*Inventados.*

- Hay dos tickets sobre la misma caída, escritos con palabras muy distintas. ¿Cómo los unís sin empezar a unir cosas que no van juntas?
- El modelo empezó a juntar tickets de dos clientes diferentes. ¿Cómo lo frenás y cómo lo medís?
- El volumen crece 100 veces. ¿Qué índice usás y cómo elegís qué tickets comparar con cada uno nuevo?

## Para profundizar

Videos que ayudan con esta consigna:

1. **[How to Answer Any System Design Interview (The Delivery Framework)](https://www.youtube.com/watch?v=FkLAEAcQXcc&t=51s)** (EN, ~14 min). Hello Interview. Empieza en 00:51 (`t=51s`), capítulo «The Delivery Framework». Cómo plantear un store con requisitos y un diseño inicial, sin irte a un paper.
2. **[System Design Interview: A Step-By-Step Guide](https://www.youtube.com/watch?v=i7twT3x5yv8&t=99s)** (EN, ~10 min). ByteByteGo. Empieza en 01:39 (`t=99s`), capítulo «Step 1 Understand the Problem». Guía corta de ByteByteGo para entender el problema antes de dibujar.
3. **[System design meta - Preview de system design](https://www.youtube.com/watch?v=MHyvYBaSTPQ)** (ES, ~3 min). Cómo se evalúa la ronda, en español (preview).

<details>
<summary>Pistas (no es la solución)</summary>

- Primero filtrá candidatos con algo barato (misma cuenta y mismo rango de tiempo, o palabras en común) y recién después calculá un puntaje con IA.
- Si el puntaje es muy alto, se unen solos; si está en una zona gris, va a una cola para que lo revise una persona; si es bajo, es un ticket nuevo. Ese esquema de tres zonas se explica fácil en una entrevista.
- Para evaluar: un conjunto de pares ya marcados como duplicados o no, medir cuántos aciertos tiene cuando dice «duplicado» (*precisión*) y cuántos duplicados reales encuentra (*recall*), y una regla fija de «nunca unir si son cuentas distintas».
- El almacén guarda el ticket principal, los vínculos y el puntaje, no solo el vector.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Definir qué es un duplicado y cuánto cuesta cada tipo de error.
2. Las operaciones del servicio: guardar, buscar, unir y deshacer.
3. El recorrido: filtrar candidatos → calcular el puntaje → decidir o pasar a una persona.
4. Datos, índices y datos personales.
5. Evaluación y lanzamiento: primero solo sugerir, después unir automáticamente.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** DevRev, Glassdoor, relatos propios (original leído), 15/06, 16/07 y 13/08/2026. El banco data el prompt en 06/2026. [glassdoor.com.ar/Entrevista/DevRev-…](https://www.glassdoor.com.ar/Entrevista/DevRev-Forward-Deployed-Engineer-Preguntas-entrevistas-EI_IE5463314.0,6_KO7,32.htm). En el loop de este repo: en Applied AI, la segunda técnica fue toda sobre IA, por ejemplo diseñar un deduplication store. Ver [`por-empresa.md`](../../../../entrevistas/por-empresa.md) y el [banco](../../../../entrevistas/preguntas-reales.md).

**Lo que reporta la fuente:** diseñar un deduplication store, con foco en IA. No detalla el dominio (tickets, contactos, docs, etc.) ni el enunciado oficial.

</details>

---

[← Anterior: Google Cars](05-google-cars.md) · [Siguiente → Agente de historias](02-agente-historias.md)
