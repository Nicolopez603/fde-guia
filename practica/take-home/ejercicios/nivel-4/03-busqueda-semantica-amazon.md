[fde](../../../../README.md) › [Práctica](../../../README.md) › [Take-home](../../README.md) › [Nivel 4 — Nivel entrevista FDE real](../../README.md#nivel-4) › **03. Búsqueda semántica**

# Take-home: búsqueda semántica sobre productos de Amazon

El mismo tema que el ejercicio de diseño de sistemas, pero acá lo que entregás es un repositorio que funciona, no un diseño en la pizarra. Fuente: OpenAI, mayo de 2026.

## La situación

*Inventado para practicar.* Tenés un conjunto chico de productos (título, categoría, características y descripción). Llegan búsquedas con distinto nivel de precisión: vagas («algo para correr») y precisas (marca, talle y uso). El usuario llega desde un chat como ChatGPT.

### Cómo lo ve el cliente

```mermaid
flowchart LR
  User["Usuario en un chat"] -->|"query vaga o específica"| Proto["Prototipo de búsqueda"]
  Catalog["Catálogo estático\nde productos"] --> Proto
  Proto -->|"ranking + especificidad"| User
  Eval["Eval set chico"] -.-> Proto
  Defensa["Defensa 30-45 min"] -.-> Proto

```

## Qué tenés que hacer

Programá un prototipo que, a partir de una búsqueda, devuelva productos ordenados y una indicación de qué tan precisa era la intención del usuario. Entregá un README que explique cómo correrlo, y pruebas o un conjunto chico de búsquedas de evaluación. Preparate para defender la decisión de fondo: traer muchas opciones para no perderte ninguna buena (*recall*) o traer pocas pero muy acertadas (*precisión*). Si no funciona, no lo entregues.

**Tiempo:** 8 a 15 horas de práctica, más una defensa simulada de 30 a 45 minutos.

## Qué tiene que incluir

**Lo que tiene que hacer:** una forma de buscar (un servicio web o un programa de terminal); un puntaje o una etiqueta que diga qué tan precisa fue la búsqueda; y al menos un caso vago y uno preciso documentados.

**Además:** un README, que cualquiera pueda repetir tus resultados, y una evaluación simple con 10 a 20 búsquedas. No hace falta copiar datos de Amazon en vivo: alcanza con un conjunto de datos fijo.

**Límites:** ponete un tope de 8 a 15 horas. En FDE se reportan trabajos para casa de 4 a 15 horas, y un relato de OpenAI habla de uno de un mes: no los mezcles como si fueran el mismo plazo. Ninguna clave en el repositorio, y no uses una copia masiva del catálogo de Amazon.

## Qué suelen evaluar

Los criterios de [esta ronda](../../README.md): que funcione, que tenga README y pruebas. La fuente suma la defensa de cómo ajustás la precisión según la intención. No hay una rúbrica de OpenAI.

## Para practicar más

### Preguntas que conviene hacer

- **¿Me dan un conjunto de datos, o lo armo yo?** Si lo armás vos, tenés que explicar cómo y por qué lo elegiste.
- **¿Tiene que estar publicado en internet?** Cambia cuánto tiempo le dedicás a la instalación.
- **¿La defensa es una llamada o un documento escrito?** Te dice si preparar una demostración en vivo o un texto.
- **¿Qué número les importa más: que aparezca el producto correcto, que no aparezca nada irrelevante, o la velocidad?** Esa respuesta define cómo ajustás el sistema.

### Qué te pueden cambiar o repreguntar

- En la defensa: una búsqueda ambigua, y otra que parece precisa pero no tiene ningún producto que coincida en el catálogo.
- «¿Cómo lo evaluás si no tenés búsquedas con la respuesta correcta ya marcada?»

## Para profundizar

Videos que ayudan con esta consigna:

1. **[How to Prepare for a Product/Technical Take Home Interview](https://www.youtube.com/watch?v=YrrW-pVMDEU&t=185s)** (EN, ~4 min). Aced (formerly Exponent). Empieza en 03:05 (`t=185s`), capítulo «Expect to answer follow-up questions». Defensa del take-home (especificidad vs. recall).
2. **[AI Engineer System Design Interview: Design a RAG System](https://www.youtube.com/watch?v=Gvqu0YXxlto&t=373s)** (EN, ~11 min). DataInterview. Empieza en 06:13 (`t=373s`), capítulo «Step 4: Retrieval». Retrieval y ranking, el tipo de pipeline a implementar.
3. **[AI Engineer System Design Interview: Design a RAG System](https://www.youtube.com/watch?v=Gvqu0YXxlto&t=588s)** (EN, ~11 min). DataInterview. Empieza en 09:48 (`t=588s`), capítulo «Follow-up 2: Evaluation». Cómo hablar de un eval set cuando no hay labels perfectos.

<details>
<summary>Pistas (no es la solución)</summary>

- Un conjunto de 20 búsquedas bien elegidas vale más que un modelo grande mal medido.
- Separá tres partes: encontrar candidatos, ordenarlos y etiquetar la intención.
- Documentá los casos en que falla, no solo los que salen bien.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Un conjunto de datos fijo y 20 búsquedas marcadas a mano.
2. El recorrido: convertir a vectores, ordenar y medir la precisión.
3. README y cómo correrlo.
4. Notas para la defensa.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** OpenAI, 05/2026: take-home de búsqueda semántica sobre productos de Amazon, y defensa de qué tan específica es según la intención, según [`../README.md`](../../README.md) y el [banco](../../../../entrevistas/preguntas-reales.md). El system design hermano es [`../../system-design/ejercicios/06-busqueda-semantica-amazon.md`](../../../system-design/ejercicios/nivel-3/06-busqueda-semantica-amazon.md). El loop de OpenAI en este repo cita Glassdoor (12/05/2026 y otros) y un take-home de un mes; no transcribe acá el texto oficial del enunciado de Amazon.

**Lo que reporta la fuente:** Take-home de búsqueda semántica sobre productos de Amazon y, en la defensa, qué tan específica es la búsqueda según la intención del usuario. No está el dataset oficial ni la rúbrica.

</details>

---

[← Anterior: Agente de recetas](../nivel-3/01-agente-recetas-elevenlabs.md) · [Siguiente → Take-home](../../README.md)
