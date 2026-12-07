[fde](../../../../README.md) › [Práctica](../../../README.md) › [Take-home](../../README.md) › [Nivel 2 — Intermedio](../../README.md#nivel-2) › **04. Cliente de API**

# Take-home o live: cliente de una API (paginación y errores)

Práctica basada en relatos de entrevistas en Anthropic: programar un cliente para una API, es decir, el código que se conecta a un servicio y trae sus datos. A veces aparece como ejercicio en vivo y a veces como parte de un trabajo para hacer en casa o de una muestra de trabajo. La consigna oficial no está disponible.

## La situación

*Inventado.* Una API que devuelve una lista de «items» de a páginas (con un cursor o un número de página). A veces responde con error 429 (demasiados pedidos) o 5xx (error del servidor), y a veces los datos vienen incompletos. Para identificarte, mandás una clave en un encabezado (*header*) de cada pedido. No uses la API de un cliente real.

### Cómo lo ve el cliente

```mermaid
flowchart LR
  App["Tu cliente HTTP"] -->|"GET /items?cursor="| API["API paginada"]
  API -->|"items + next_cursor"| App
  API -->|"429 / 5xx"| App
  App -->|"reintento o error claro"| User["Quien usa el cliente"]

```

## Qué tenés que hacer

Programá el cliente en Python o TypeScript. Tiene que recorrer las páginas (de forma automática, o dejando que quien lo usa pida la siguiente), reintentar los errores pasajeros esperando cada vez un poco más (*backoff*), y dar errores claros cuando la API responde 4xx. Sumá un README y pruebas, incluida una API simulada (un servidor falso, o *mock*) para no depender de la real. Si no funciona, no lo entregues.

**Tiempo:** 2 a 6 horas, más 20 minutos para revisar tu propia entrega.

## Qué tiene que incluir

**Lo que tiene que hacer:** traer todos los items; frenar ante un error 4xx que no tiene sentido reintentar; y, si la API manda el encabezado `Retry-After` (que dice cuánto esperar), respetarlo.

**Además:** pruebas, un tiempo máximo de espera por pedido, no guardar claves en los registros, y una interfaz chica que no cambie todo el tiempo.

**Límites:** 2 a 6 horas de práctica. Usá la biblioteca estándar o una biblioteca común para pedidos HTTP. Ninguna clave real en el repositorio.

## Qué suelen evaluar

Los criterios de [esta ronda](../../README.md). En FDE, un cliente que se rompe cuando la API responde 429 es una mala entrega. No hay una rúbrica de Anthropic.

## Para practicar más

### Preguntas que conviene hacer

- **¿La API pagina con un cursor o con un número de posición (*offset*)?** Cambia cómo pedís cada página siguiente.
- **¿Hay un límite de pedidos por minuto que tenga que respetar?** Si lo hay, tu cliente tiene que frenar a tiempo en vez de chocarse con errores 429.
- **¿El cliente tiene que esperar cada respuesta antes de seguir, o puede hacer varios pedidos a la vez (síncrono o asíncrono)?** Cambia bastante la forma del código.

### Qué te pueden cambiar o repreguntar

- La API devuelve siempre el mismo cursor y nunca avanza.
- La API responde con error 503 (servicio no disponible) de vez en cuando. ¿Cuántas veces reintentás?

## Para profundizar

Videos que ayudan con esta consigna:

1. **[How to Prepare for a Product/Technical Take Home Interview](https://www.youtube.com/watch?v=YrrW-pVMDEU&t=60s)** (EN, ~4 min). Aced (formerly Exponent). Empieza en 01:00 (`t=60s`), capítulo «Understand your assignment». Criterio de un entregable que se entiende y se puede extender.
2. **[API Design in System Design Interviews w/ Meta Staff Engineer](https://www.youtube.com/watch?v=DQ57zYedMdQ&t=1307s)** (EN, ~29 min). Hello Interview. Empieza en 21:47 (`t=1307s`), capítulo «Pagination & Security». Paginación en APIs, el núcleo de este cliente.
3. **[API Pagination - Offset and Cursor Pagination Explained - Backend Engineering](https://www.youtube.com/watch?v=mvlzhBgGS4s&t=836s)** (EN, ~26 min). Caleb Curry. Empieza en 13:56 (`t=836s`), capítulo «Cursor Based Pagination». Offset vs. cursor, con limitaciones.

<details>
<summary>Pistas (no es la solución)</summary>

- Simulá la API; que las pruebas no dependan de internet.
- Separá «pedir una página» de «recorrer todas».
- Un 429 no se trata igual que un 400: el primero se reintenta, el segundo no.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Qué funciones ofrece el cliente.
2. Recorrido de páginas y reintentos.
3. Pruebas con la API simulada.
4. README.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** Anthropic. El [banco](../../../../entrevistas/preguntas-reales.md) y el README de DSA: «Armar el cliente de una API, 15/04/2026» (y un glassdoor 18/03/2026 en el loop). También figura en [debugging](../../../debugging/README.md) y en coding. Tratalo como el mismo tema en formato take-home: un cliente usable, no un one-liner. Loop: [`por-empresa.md`](../../../../entrevistas/por-empresa.md).

**Lo que reporta la fuente:** Armar el cliente de una API. No está la API oficial ni si era take-home o live en todos los relatos.

</details>

---

[← Anterior: Mini CLI + README](../nivel-1/06-mini-cli.md) · [Siguiente → Calidad de código](05-calidad-cognition.md)
