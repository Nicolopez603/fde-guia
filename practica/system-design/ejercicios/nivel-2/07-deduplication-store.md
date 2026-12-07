[fde](../../../../README.md) › [Práctica](../../../README.md) › [System design](../../README.md) › [Nivel 2 — Intermedio](../../README.md#nivel-2) › **07. Deduplication store**

# Diseñar un deduplication store, con foco en IA

Práctica de system design (45–60 min) a partir de un relato de DevRev (rol Applied AI): diseñar un deduplication store, con foco en IA.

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

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** DevRev, Glassdoor, relatos propios (original leído), 15/06, 16/07 y 13/08/2026. El banco data el prompt en 06/2026. [glassdoor.com.ar/Entrevista/DevRev-…](https://www.glassdoor.com.ar/Entrevista/DevRev-Forward-Deployed-Engineer-Preguntas-entrevistas-EI_IE5463314.0,6_KO7,32.htm). En el loop de este repo: en Applied AI, la segunda técnica fue toda sobre IA, por ejemplo diseñar un deduplication store. Ver [`loops-por-empresa.md`](../../../../entrevistas/loops-por-empresa.md) y el [banco](../../../../entrevistas/preguntas-reales.md).

**Lo que reporta la fuente:** diseñar un deduplication store, con foco en IA. No detalla el dominio (tickets, contactos, docs, etc.) ni el enunciado oficial.

> [!IMPORTANT]
> El [banco de preguntas](../../../../entrevistas/preguntas-reales.md) aclara que las fuentes reportan **el tema o un resumen**, no el texto oficial de la entrevista. Abajo se cita exactamente lo que sí está en la fuente. **El resto de esta página es una consigna reconstruida / un ejemplo parecido inventado** para que puedas practicar. No afirmamos que la empresa haya pedido estos detalles.

## 2. Contexto del cliente

*Inventado para practicar. La fuente no fija el dominio.*

Un equipo de soporte (empresa genérica) tiene tickets e hilos que a menudo hablan del mismo incidente: el cliente escribe dos veces, un bot abre un ticket y un humano otro, o dos personas reportan el mismo outage. Quieren un store que, dado un ítem nuevo, diga si ya existe uno «igual o casi igual» y lo agrupe, con un humano cuando no está claro.

## Para entender la consigna

> [!NOTE]
> Los videos son de un **problema parecido**, no el enunciado oficial de una empresa ni de este loop. Si hay diagrama, muestra el escenario como lo ve el cliente (o un ejemplo de entrada/salida), **no la solución**.

### Escenario, como lo ve el cliente

```mermaid
flowchart LR
  Src1["Fuente A"] --> Store["Dedup store\n(a diseñar)"]
  Src2["Fuente B"] --> Store
  Src3["Fuente C"] --> Store
  Store -->|"registros únicos\n+ posibles duplicados"| App["Aplicación que consulta"]

```

### Videos

1. **[How to Answer Any System Design Interview (The Delivery Framework)](https://www.youtube.com/watch?v=FkLAEAcQXcc&t=51s)** (EN, ~14 min). Hello Interview. Empieza en 00:51 (`t=51s`), capítulo «The Delivery Framework», verificado en los capítulos del video el 27/11/2026. Cómo plantear un store con requisitos y un diseño inicial, sin irte a un paper.
2. **[System Design Interview: A Step-By-Step Guide](https://www.youtube.com/watch?v=i7twT3x5yv8&t=99s)** (EN, ~10 min). ByteByteGo. Empieza en 01:39 (`t=99s`), capítulo «Step 1 Understand the Problem», verificado en los capítulos del video el 27/11/2026. Guía corta de ByteByteGo para entender el problema antes de dibujar.
3. **[System design meta - Preview de Interview Ready](https://www.youtube.com/watch?v=MHyvYBaSTPQ)** (ES, ~3 min). Silver-dev. Cómo se evalúa la ronda, en español (preview de Silver).

## 3. El pedido

Diseñá el store y la parte de IA. Aclará qué es un duplicado, cómo lo detectás (reglas, embeddings, un modelo, o un híbrido), cómo lo servís en tiempo de escritura y de lectura, y qué pasa cuando te equivocás.

## 4. Requisitos

*Inventados, sobre el tema «deduplication store, foco en IA».*

Funcionales: insertar un ítem y obtener un match o un «posible match»; fusionar o linkear; consultar el canónico; revisar a mano los casos dudosos; poder explicar por qué se agrupó (texto similar, mismo id de cliente, misma ventana de tiempo).

No funcionales: no perder un incidente real agrupándolo mal; latencia baja al crear un ticket; poder rehacer una fusión (undo); auditoría de fusiones.

## 5. Restricciones

*Inventadas.*

- Datos: texto ruidoso, idiomas mezclados, pocos IDs compartidos. El volumen del piloto es el de un equipo, no el de todo internet.
- Latencia: al crear un ticket, una sugerencia de duplicado en menos de 2 s.
- Compliance: el texto puede tener PII; el índice no se va a un repo público.
- Presupuesto: un tipo de ítem (tickets) en el MVP.

## 6. Preguntas que deberías hacer

- ¿Qué es un duplicado para ellos (mismo incidente, mismo cliente, mismo texto)?
- ¿Cuál duele más: un falso positivo (fusionar dos cosas distintas) o un falso negativo?
- ¿El merge es automático o siempre hay un humano?
- ¿Hay un id de negocio (cuenta, número de pedido) además del texto?
- ¿Hay que deshacer fusiones de hace un mes?

## 7. Qué suele evaluar el entrevistador

El relato solo dice «deduplication store, foco en IA». En una ronda FDE de IA suele pesar: definición del problema, un híbrido defendible (no solo «meto embeddings»), evals, y el costo de errar. No hay rúbrica oficial de DevRev en este repo.

## 8. Giros y repreguntas

*Inventados.*

- Dos tickets del mismo outage, escritos con palabras muy distintas. ¿Cómo los unís sin unir de más?
- El modelo empezó a fusionar tickets de dos clientes distintos. ¿Cómo lo frenás y cómo lo evaluás?
- El volumen se multiplica por 100. ¿Qué índice y qué estrategia de candidatos usás?

## 9. Tiempo

45–60 min. Los primeros 8–10 min, solo para preguntar (definición de duplicado).

<details>
<summary>Pistas (no es la solución)</summary>

- Primero candidatos baratos (mismo account + ventana de tiempo, o un bloque léxico), después un score de IA.
- Umbral alto = auto-merge; zona gris = cola humana; abajo = ítem nuevo. Ese esquema se entiende bien en una entrevista.
- Evals: un set ya etiquetado (pares duplicados / no), precisión y recall, y un «nunca fusionar si cambia el account».
- El store guarda el canónico, los links y el score, no solo el vector.

</details>

<details>
<summary>Esquema de respuesta posible (solo outline)</summary>

1. Definir duplicado y el costo de cada error.
2. API: insert, lookup, merge, undo.
3. Pipeline: blocking → score (híbrido) → decisión / humano.
4. Datos e índices; PII.
5. Evals y rollout: sugerir primero, auto-merge después.

</details>

---

[← Anterior: Google Cars](05-google-cars.md) · [Siguiente → Agente de historias](02-agente-historias.md)
