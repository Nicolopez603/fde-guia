[fde](../../../../README.md) › [Práctica](../../../README.md) › [System design](../../README.md) › [Nivel 2 — Intermedio](../../README.md#nivel-2) › **05. Google Cars**

# «Google Cars»: un Google Flights, de autos

Práctica de diseño de sistemas (45 a 60 minutos) basada en un relato de una entrevista en C3 AI: diseñar un «Google Cars», algo como Google Flights pero para autos, hablando de modelo de datos, programación orientada a objetos, base de datos y transacciones ACID.

## La situación

*Inventado para practicar. No es un producto de Google ni de C3.*

Querés un buscador que, a partir de fechas, origen y destino (o un rango de fechas), compare opciones de auto: alquiler, o compra o reserva, según lo que acuerdes con el entrevistador. La comparación del relato es con Google Flights: buscar, comparar, trabajar con una disponibilidad que cambia todo el tiempo y garantizar que el mismo auto no se reserve dos veces.

### Cómo lo ve el cliente

```mermaid
flowchart LR
  Viajero["Viajero"] -->|"origen, destino, fechas, filtros"| App["Google Cars\n(a diseñar)"]
  Autos["Catálogo de autos\ny disponibilidad"] --> App
  App -->|"opciones + precio"| Viajero
  Viajero -->|"elige una opción"| App

```

## Qué tenés que hacer

Diseñá el sistema. El relato pide de forma explícita que hables de cuatro temas: **modelo de datos**, **programación orientada a objetos**, **base de datos** y **ACID** (las garantías que tiene que cumplir una transacción para que los datos no queden a medias ni se pisen). Primero aclarás qué significa «auto» en este caso, porque el relato no lo dice: puede ser alquiler por días, un viaje de un punto a otro o un mercado de autos usados.

**Tiempo:** 45 a 60 minutos. Usá los primeros 8 a 10 minutos solo para preguntar, sobre todo qué quieren decir con «Cars».

## Qué tiene que incluir

*Inventado, alrededor de los cuatro temas que sí nombra el relato.*

**Lo que el sistema hace (requisitos funcionales)**, tomando alquiler como ejemplo si el entrevistador no te lleva para otro lado: buscar por ciudad, fechas y tipo de auto; ver disponibilidad y precio; reservar; cancelar según ciertas reglas.

**Cómo se tiene que comportar (requisitos no funcionales):** que al reservar nunca se venda el mismo auto dos veces; que la búsqueda siga funcionando aunque falle uno de los proveedores; que el modelo de objetos se pueda ampliar para sumar otro proveedor sin rehacerlo.

**Límites:**

*Inventados.*

- Datos: cada empresa de alquiler (proveedor) tiene su propio inventario y sus precios; algunas actualizan cada 15 minutos, no al instante.
- Tiempo de respuesta: una búsqueda tiene que tardar un par de segundos en el caso típico (una ciudad, un fin de semana).
- Reglas: los datos de pago y de los conductores se cuidan como en cualquier sistema de reservas. No hace falta diseñar toda la norma de seguridad de tarjetas (PCI) si aclarás que queda fuera.
- Alcance: un país y pocos proveedores en la primera versión.

## Qué suelen evaluar

En este relato de C3, el foco que se reporta es el de una entrevista de diseño clásica: datos, objetos, base de datos y ACID; no hay agentes. Suma mostrar que sabés dónde hace falta una transacción estricta y dónde alcanza con un índice para leer rápido. El material no incluye una rúbrica oficial de C3.

## Para practicar más

### Preguntas que conviene hacer

- **¿Es alquiler, venta, o una forma de ir de A a B en auto (que se parecería más a Flights)?** Cada opción da un sistema distinto, así que sin esta respuesta el diseño se va para cualquier lado.
- **¿De quién es el inventario: reservamos nosotros o mandamos al usuario a la página del proveedor?** Si reservás vos, la consistencia de la reserva es tu problema; si redirigís, casi no lo es.
- **¿Qué pasa si dos usuarios reservan el último auto al mismo tiempo?** Es el caso que obliga a hablar de transacciones, y el entrevistador casi seguro lo va a preguntar.
- **¿Hay categorías de auto, seguros o conductores adicionales?** Cada una agrega entidades al modelo de datos.
- **¿Qué partes tienen que ser estrictamente consistentes y cuáles pueden tardar un poco en actualizarse?** La reserva no puede fallar; el índice de búsqueda puede mostrar datos de hace unos minutos.

### Qué te pueden cambiar o repreguntar

- Dos personas reservan al mismo tiempo el último auto disponible. ¿Cómo lo resolvés con transacciones ACID?
- Un proveedor manda un precio viejo. ¿Qué le mostrás al usuario y qué pasa si, al confirmar, el precio ya cambió?
- Giro (*inventado*): ahora también querés ofrecer viajes en auto entre ciudades, con cambio de auto en el medio. ¿Qué cambia en el modelo?

## Para profundizar

Videos que ayudan con esta consigna:

1. **[How to Answer Any System Design Interview (The Delivery Framework)](https://www.youtube.com/watch?v=FkLAEAcQXcc&t=51s)** (EN, ~14 min). Hello Interview. Empieza en 00:51 (`t=51s`), capítulo «The Delivery Framework». Framework para bajar un «Google Cars» a requisitos, entidades y un diseño que funcione.
2. **[System Design Interview: Design Ticketmaster w/ a Ex-Meta Staff Engineer](https://www.youtube.com/watch?v=fhdPyoO6aXI&t=156s)** (EN, ~59 min). Hello Interview. Empieza en 02:36 (`t=156s`), capítulo «Requirements». Ejemplo de un producto con catálogo, búsqueda y reserva (Ticketmaster). No es un buscador de autos; sirve para ver el arranque.
3. **[System Design I - Preview de system design](https://www.youtube.com/watch?v=ch8sLOXAQoc)** (ES, ~4 min). Preview en español del formato de system design en un recorrido de práctica de entrevistas.

<details>
<summary>Pistas (no es la solución)</summary>

- Definí el caso de uso en una sola frase. Si no, el diseño se dispersa.
- Entidades típicas de un alquiler: sucursal (*Location*), tipo de auto (*VehicleType*), auto concreto (*Vehicle*), tarifa (*Rate*), reserva (*Reservation*) y cliente (*Customer*). En objetos, una clase adaptadora por cada empresa de alquiler, para que todas se vean igual desde tu sistema.
- La reserva sí necesita ACID: por ejemplo, una restricción que impida que un mismo auto tenga dos reservas en fechas que se superponen, o un cupo por tipo de auto. El catálogo de búsqueda puede ser una copia optimizada para leer, sin transacciones en cada búsqueda.
- Cuando hables del aislamiento entre transacciones, usá un ejemplo concreto (dos reservas que se pisan y terminan vendiendo de más), no solo la sigla.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Aclarar: un sitio de alquiler; definir si la reserva vive en tu sistema o en el del proveedor.
2. Modelo de datos, clases y adaptadores.
3. El recorrido de una búsqueda (índice) frente al de una reserva (transacción).
4. ACID en la reserva y qué hacés con precios desactualizados.
5. Qué pasa si falla un proveedor, y un lanzamiento con un proveedor y una ciudad.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado. El nombre «Google Cars» y la analogía con Google Flights sí aparecen en la fuente; el resto del brief no.

**Fuente:** C3 AI, Senior FDE, relato propio con oferta, 15/08/2026. Reddit r/OfferEngineering: [reddit.com/r/OfferEngineering/comments/1vopzug/…](https://www.reddit.com/r/OfferEngineering/comments/1vopzug/c3_ai_senior_forward_deployed_engineer_fde/). El banco lo data en 08/2026. Ver [`por-empresa.md`](../../../../entrevistas/por-empresa.md) y el [banco](../../../../entrevistas/preguntas-reales.md).

**Lo que reporta la fuente:** diseñar un «Google Cars», como Google Flights pero de autos: modelo de datos, OOP, base de datos y ACID.

</details>

---

[← Anterior: FAQ de solo lectura](../nivel-1/12-faq-solo-lectura.md) · [Siguiente → Deduplication store](07-deduplication-store.md)
