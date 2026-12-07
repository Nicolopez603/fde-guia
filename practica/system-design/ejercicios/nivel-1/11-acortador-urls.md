[fde](../../../../README.md) › [Práctica](../../../README.md) › [System design](../../README.md) › [Nivel 1 — Básico](../../README.md#nivel-1) › **11. Acortador de URLs**

# Calentamiento: diseñá un acortador de URLs (15–20 min)

Un ejercicio clásico de 15 minutos para entrar en calor: es el primero de la lista corta que suele aparecer en las guías de diseño de sistemas (el caso OpenSea lo menciona). Lo armamos nosotros para practicar; no sale de una entrevista real de FDE.

## La situación

Tenés entre 15 y 20 minutos, una pizarra (o Excalidraw, una pizarra online) y tenés que pensar en voz alta. Lo que importa es que se entienda cómo circulan los datos de punta a punta, no diseñar algo del tamaño de Twitter.

### Cómo lo ve el cliente

```mermaid
flowchart LR
  User["Usuario"] -->|"URL larga"| Svc["Servicio acortador\n(a diseñar)"]
  Svc -->|"URL corta"| User
  Friend["Quien hace clic"] -->|"GET /abc123"| Svc
  Svc -->|"redirect a la URL original"| Friend

```

## Qué tenés que hacer

Diseñá un servicio que reciba una dirección web larga y devuelva una corta, y que cuando alguien visite la corta lo mande a la original. Antes de diseñar, aclarás los requisitos: si hace falta iniciar sesión, si los links vencen, si el usuario puede elegir su propio código corto (*custom slug*) y si hay que contar los clics. Después recortás todo a una primera versión mínima (MVP). No hace falta ningún agente ni modelo de lenguaje.

**Tiempo:** 15 a 20 minutos.

## Qué tiene que incluir

- **Lo que el sistema hace (requisitos funcionales) en la primera versión:** acortar una dirección, redirigir al visitarla y garantizar que cada código corto (*slug*) sea único.
- **Cómo se tiene que comportar (requisitos no funcionales):** una idea del orden de magnitud de pedidos por segundo (inventala y decí que es un supuesto), que un código siempre lleve a la misma dirección, y qué pasa si dos usuarios piden el mismo código.

**Límites:** 15 a 20 minutos y una sola versión mínima. Los números de escala son inventados y los tenés que presentar como supuestos, no como datos de una empresa.

> [!WARNING]
> **Spoiler.** Si ya intentaste esta consigna, hay un [diseño resuelto](../../ejemplos/01-acortador-urls.md), con el diagrama de la **solución**. Intentá la consigna antes.

## Qué suelen evaluar

Según Hello Interview (una guía de entrevistas de diseño), buscan un diseño que cumpla los requisitos y que termines con un dibujo completo en la pizarra. No esperan que profundices en cómo correrlo en varias regiones del mundo. Te puede servir la [plantilla de la ronda](../../README.md).

## Para practicar más

### Preguntas que conviene hacer

- **¿Los links cortos vencen en algún momento?** Si vencen, necesitás guardar una fecha y limpiar los viejos; si no, la tabla solo crece.
- **¿Hace falta que el usuario inicie sesión, o que pueda elegir su propio código corto?** Las dos cosas suman piezas al diseño, así que conviene saber si entran en la primera versión.
- **¿Se van a hacer muchas más visitas a links que creaciones de links nuevos?** Casi siempre sí, y eso te dice que tenés que optimizar la lectura (por ejemplo, con una caché).
- **¿Qué hacemos si alguien acorta una dirección maliciosa?** Muestra que pensás en el abuso del servicio, aunque no lo resuelvas del todo.

### Qué te pueden cambiar o repreguntar

Si terminás antes, agregá un caso difícil o una pregunta de seguimiento chica (por ejemplo, contar los clics de cada link). No hace falta que sea un giro de una entrevista real.

## Para profundizar

Videos que ayudan con esta consigna:

1. **[Beginner System Design Interview: Design Bitly w/ a Ex-Meta Staff Engineer](https://www.youtube.com/watch?v=iUU4O1sWtJA&t=215s)** (EN, ~60 min). Hello Interview. Empieza en 03:35 (`t=215s`), capítulo «Requirements». Breakdown del mismo clásico (acortador / Bitly), arrancando por requisitos. No afirmamos que sea una pregunta FDE.
2. **[How to Answer Any System Design Interview (The Delivery Framework)](https://www.youtube.com/watch?v=FkLAEAcQXcc&t=51s)** (EN, ~14 min). Hello Interview. Empieza en 00:51 (`t=51s`), capítulo «The Delivery Framework». El framework de 45 min (requisitos → diseño → deep dive), en ~14 min.
3. **[System Design I - Preview de system design](https://www.youtube.com/watch?v=ch8sLOXAQoc)** (ES, ~4 min). Preview en español de cómo se presenta una ronda de system design (sin capítulos; el video entero dura ~4 min).

<details>
<summary>Pistas (no es la solución)</summary>

- Alcanza con una tabla que relacione cada código corto con su dirección original, una forma de generar códigos (un *hash* de la dirección, o un número que va creciendo pasado a base62, es decir, letras y números) y una redirección temporal (código HTTP 302).
- Se crean muchos menos links de los que se visitan, así que conviene guardar en caché los más visitados.
- No arranques por herramientas pesadas como Kafka (un sistema de colas de mensajes): para esto no hacen falta.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Requisitos y versión mínima.
2. Los endpoints de la API (las operaciones que ofrece el servicio).
3. Modelo de datos.
4. Cómo funciona la creación de un link y cómo funciona una visita.
5. Una decisión con pros y contras: generar el código con un *hash* o con un contador.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado (calentamiento, no sale de una entrevista real de FDE).

**Fuente:** Práctica general. Las guías de diseño de sistemas lo usan como ejercicio de 15 minutos (por ejemplo, en el caso de OpenSea): «Design a url shortener». También aparece como problema de arranque en el [System Design Primer](https://github.com/donnemartin/system-design-primer). No está en el banco FDE de este repo como pregunta de una empresa de este mapa.

**Lo que reporta la fuente:** No aplica: no es un relato de entrevista. Es un calentamiento de esta ronda.

> [!NOTE]
> **Calentamiento inventado.** No es una consigna que alguien haya reportado en una entrevista real de FDE. Sirve para subir de a poco, no para afirmar que una empresa lo pregunta así.

</details>

---

[← Anterior: System design](../../README.md) · [Siguiente → FAQ de solo lectura](12-faq-solo-lectura.md)
