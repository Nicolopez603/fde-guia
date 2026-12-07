[fde](../../../../README.md) › [Práctica](../../../README.md) › [System design](../../README.md) › [Nivel 2 — Intermedio](../../README.md#nivel-2) › **07. Deduplication store**

# Diseñar un deduplication store, con foco en IA

Práctica de system design (45–60 min) a partir de un relato de DevRev (rol Applied AI): diseñar un deduplication store, con foco en IA.

**Nivel 2 — Intermedio** · [Ruta de la ronda](../../README.md#nivel-2)

## Contexto del cliente

*Inventado para practicar. La fuente no fija el dominio.*

Un equipo de soporte (empresa genérica) tiene tickets e hilos que a menudo hablan del mismo incidente: el cliente escribe dos veces, un bot abre un ticket y un humano otro, o dos personas reportan el mismo outage. Quieren un store que, dado un ítem nuevo, diga si ya existe uno «igual o casi igual» y lo agrupe, con un humano cuando no está claro.

## Para entender la consigna

### Escenario, como lo ve el cliente

```mermaid
flowchart LR
  Src1["Fuente A"] --> Store["Dedup store\n(a diseñar)"]
  Src2["Fuente B"] --> Store
  Src3["Fuente C"] --> Store
  Store -->|"registros únicos\n+ posibles duplicados"| App["Aplicación que consulta"]

```

### Videos

1. **[How to Answer Any System Design Interview (The Delivery Framework)](https://www.youtube.com/watch?v=FkLAEAcQXcc&t=51s)** (EN, ~14 min). Hello Interview. Empieza en 00:51 (`t=51s`), capítulo «The Delivery Framework». Cómo plantear un store con requisitos y un diseño inicial, sin irte a un paper.
2. **[System Design Interview: A Step-By-Step Guide](https://www.youtube.com/watch?v=i7twT3x5yv8&t=99s)** (EN, ~10 min). ByteByteGo. Empieza en 01:39 (`t=99s`), capítulo «Step 1 Understand the Problem». Guía corta de ByteByteGo para entender el problema antes de dibujar.
3. **[System design meta - Preview de system design](https://www.youtube.com/watch?v=MHyvYBaSTPQ)** (ES, ~3 min). Cómo se evalúa la ronda, en español (preview).

## El pedido

Diseñá el store y la parte de IA. Aclará qué es un duplicado, cómo lo detectás (reglas, embeddings, un modelo, o un híbrido), cómo lo servís en tiempo de escritura y de lectura, y qué pasa cuando te equivocás.

## Requisitos

*Inventados, sobre el tema «deduplication store, foco en IA».*

Funcionales: insertar un ítem y obtener un match o un «posible match»; fusionar o linkear; consultar el canónico; revisar a mano los casos dudosos; poder explicar por qué se agrupó (texto similar, mismo id de cliente, misma ventana de tiempo).

No funcionales: no perder un incidente real agrupándolo mal; latencia baja al crear un ticket; poder rehacer una fusión (undo); auditoría de fusiones.

## Restricciones

*Inventadas.*

- Datos: texto ruidoso, idiomas mezclados, pocos IDs compartidos. El volumen del piloto es el de un equipo, no el de todo internet.
- Latencia: al crear un ticket, una sugerencia de duplicado en menos de 2 s.
- Compliance: el texto puede tener datos personales; el índice no se va a un repo público.
- Presupuesto: un tipo de ítem (tickets) en el MVP.

## Preguntas que deberías hacer

- ¿Qué es un duplicado para ellos (mismo incidente, mismo cliente, mismo texto)?
- ¿Cuál duele más: un falso positivo (fusionar dos cosas distintas) o un falso negativo?
- ¿El merge es automático o siempre hay un humano?
- ¿Hay un id de negocio (cuenta, número de pedido) además del texto?
- ¿Hay que deshacer fusiones de hace un mes?

## Qué suele evaluar el entrevistador

El relato solo dice «deduplication store, foco en IA». En una ronda FDE de IA suele pesar: definición del problema, un híbrido defendible (no solo «meto embeddings»), evals, y el costo de errar. No hay rúbrica oficial de DevRev en este repo.

## Giros y repreguntas

*Inventados.*

- Dos tickets del mismo outage, escritos con palabras muy distintas. ¿Cómo los unís sin unir de más?
- El modelo empezó a fusionar tickets de dos clientes distintos. ¿Cómo lo frenás y cómo lo evaluás?
- El volumen se multiplica por 100. ¿Qué índice y qué estrategia de candidatos usás?

## Tiempo

45–60 min. Los primeros 8–10 min, solo para preguntar (definición de duplicado).

<details>
<summary>Pistas (no es la solución)</summary>

- Primero candidatos baratos (mismo account + ventana de tiempo, o un bloque léxico), después un score de IA.
- Umbral alto = auto-merge; zona gris = cola humana; abajo = ítem nuevo. Ese esquema se entiende bien en una entrevista.
- Evals: un set ya etiquetado (pares duplicados / no), precisión y recall, y un «nunca fusionar si cambia el account».
- El store guarda el canónico, los links y el score, no solo el vector.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Definir duplicado y el costo de cada error.
2. API: insert, lookup, merge, undo.
3. Pipeline: blocking → score (híbrido) → decisión / humano.
4. Datos e índices; datos personales.
5. Evals y rollout: sugerir primero, auto-merge después.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** DevRev, Glassdoor, relatos propios (original leído), 15/06, 16/07 y 13/08/2026. El banco data el prompt en 06/2026. [glassdoor.com.ar/Entrevista/DevRev-…](https://www.glassdoor.com.ar/Entrevista/DevRev-Forward-Deployed-Engineer-Preguntas-entrevistas-EI_IE5463314.0,6_KO7,32.htm). En el loop de este repo: en Applied AI, la segunda técnica fue toda sobre IA, por ejemplo diseñar un deduplication store. Ver [`por-empresa.md`](../../../../entrevistas/por-empresa.md) y el [banco](../../../../entrevistas/preguntas-reales.md).

**Lo que reporta la fuente:** diseñar un deduplication store, con foco en IA. No detalla el dominio (tickets, contactos, docs, etc.) ni el enunciado oficial.

</details>

---

[← Anterior: Google Cars](05-google-cars.md) · [Siguiente → Agente de historias](02-agente-historias.md)
