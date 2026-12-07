[fde](../../../../README.md) › [Práctica](../../../README.md) › [System design](../../README.md) › [Nivel 2 — Intermedio](../../README.md#nivel-2) › **05. Google Cars**

# «Google Cars»: un Google Flights, de autos

Práctica de system design (45–60 min) a partir de un relato de C3 AI: diseñar un «Google Cars», como Google Flights pero de autos, con modelo de datos, OOP, base de datos y ACID.

**Nivel 2 — Intermedio** · [Ruta de la ronda](../../README.md#nivel-2)

## Contexto del cliente

*Inventado para practicar. No es un producto de Google ni de C3.*

Querés un buscador que, dadas fechas, origen y destino (o un rango), compare opciones de auto: alquiler, o compra/reserva, según lo que hayas aclarado con el entrevistador. La analogía de la fuente es Google Flights: búsqueda, comparación, inventario que cambia y una reserva que no se puede «pisar» dos veces.

## Para entender la consigna

### Escenario, como lo ve el cliente

```mermaid
flowchart LR
  Viajero["Viajero"] -->|"origen, destino, fechas, filtros"| App["Google Cars\n(a diseñar)"]
  Autos["Catálogo de autos\ny disponibilidad"] --> App
  App -->|"opciones + precio"| Viajero
  Viajero -->|"elige una opción"| App

```

### Videos

1. **[How to Answer Any System Design Interview (The Delivery Framework)](https://www.youtube.com/watch?v=FkLAEAcQXcc&t=51s)** (EN, ~14 min). Hello Interview. Empieza en 00:51 (`t=51s`), capítulo «The Delivery Framework». Framework para bajar un «Google Cars» a requisitos, entidades y un diseño que funcione.
2. **[System Design Interview: Design Ticketmaster w/ a Ex-Meta Staff Engineer](https://www.youtube.com/watch?v=fhdPyoO6aXI&t=156s)** (EN, ~59 min). Hello Interview. Empieza en 02:36 (`t=156s`), capítulo «Requirements». Ejemplo de un producto con catálogo, búsqueda y reserva (Ticketmaster). No es un buscador de autos; sirve para ver el arranque.
3. **[System Design I - Preview de system design](https://www.youtube.com/watch?v=ch8sLOXAQoc)** (ES, ~4 min). Preview en español del formato de system design en un recorrido de práctica de entrevistas.

## El pedido

Diseñá el sistema. La fuente pide explícitamente hablar de **modelo de datos**, **OOP**, **base de datos** y **ACID**. Aclará primero qué significa «auto» acá (alquiler por días, pasaje de un punto a otro, marketplace de usados, etc.): la fuente no lo cierra.

## Requisitos

*Inventados, sobre esos cuatro temas que sí nombra la fuente.*

Funcionales (ejemplo de alquiler, si el entrevistador no te lleva a otro lado): buscar por ciudad, fechas y tipo de auto; ver disponibilidad y precio; reservar; cancelar con reglas.

No funcionales: consistencia al reservar (no vender el mismo auto dos veces); búsquedas que no se sientan rotas si un proveedor falla; un modelo de objetos que se pueda extender a otro proveedor.

## Restricciones

*Inventadas.*

- Datos: cada locadora o proveedor tiene inventario y precios distintos; algunos actualizan cada 15 min, no en tiempo real.
- Latencia: una búsqueda en un par de segundos para el caso típico (una ciudad, un fin de semana).
- Compliance: datos de pago y de conductores con el cuidado mínimo de un flujo de reserva (no hace falta diseñar PCI entero si lo aclarás).
- Presupuesto: un país y unos pocos proveedores en el MVP.

## Preguntas que deberías hacer

- ¿Es alquiler, venta, o un índice de «cómo ir de A a B en auto» (más parecido a Flights)?
- ¿Quién es dueño del inventario? ¿Lo reservás vos o redirigís al proveedor?
- ¿Qué pasa si dos usuarios reservan el último auto a la vez?
- ¿Hay clases de auto, seguros, conductores extra?
- ¿Qué transacciones tienen que ser ACID de verdad (la reserva) y qué puede ser eventualmente consistente (el índice de búsqueda)?

## Qué suele evaluar el entrevistador

En este relato de C3 el foco reportado es clásico: datos, OOP, DB y ACID, no un agente. Sirve mostrar que sabés dónde hace falta una transacción y dónde un índice de lectura. No hay rúbrica oficial de C3 en este repo.

## Giros y repreguntas

- Dos reservas concurrentes del último auto. ¿Cómo lo diseñás con ACID?
- Un proveedor manda un precio viejo. ¿Qué le mostrás al usuario y qué pasa si al confirmar ya cambió?
- Giro (*inventado*): ahora también querés «autos entre ciudades» con trasbordo. ¿Qué cambia en el modelo?

## Tiempo

45–60 min. Los primeros 8–10 min, solo para preguntar (sobre todo qué es «Cars»).

<details>
<summary>Pistas (no es la solución)</summary>

- Cerrá el caso de uso en una frase. Si no, el diseño se va a cualquier lado.
- Entidades típicas de un alquiler: Location, VehicleType, Vehicle (unidad), Rate, Reservation, Customer. En OOP, un Provider adapter por locadora.
- ACID en Reservation (unique de unidad + intervalo, o un cupo por tipo). El catálogo de búsqueda puede ser un índice desnormalizado, no necesariamente ACID en cada keystroke.
- Hablá de isolation (perder un update vs. overbooking) con un ejemplo concreto, no solo la sigla.

</details>

<details>
<summary>Esquema de respuesta posible (solo outline)</summary>

1. Aclarar: marketplace de alquiler, reserva en tu sistema vs. cupo del proveedor.
2. Modelo de datos + clases y adapters.
3. Flujo de búsqueda (índice) vs. flujo de reserva (transacción).
4. ACID en la reserva; qué hacés con precios stale.
5. Fallas de un proveedor; rollout con un proveedor y una ciudad.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado. El nombre «Google Cars» y la analogía con Google Flights sí aparecen en la fuente; el resto del brief no.

**Fuente:** C3 AI, Senior FDE, relato propio con oferta, 15/08/2026. Reddit r/OfferEngineering: [reddit.com/r/OfferEngineering/comments/1vopzug/…](https://www.reddit.com/r/OfferEngineering/comments/1vopzug/c3_ai_senior_forward_deployed_engineer_fde/). El banco lo data en 08/2026. Ver [`loops-por-empresa.md`](../../../../entrevistas/loops-por-empresa.md) y el [banco](../../../../entrevistas/preguntas-reales.md).

**Lo que reporta la fuente:** diseñar un «Google Cars», como Google Flights pero de autos: modelo de datos, OOP, base de datos y ACID.

</details>

---

[← Anterior: FAQ de solo lectura](../nivel-1/12-faq-solo-lectura.md) · [Siguiente → Deduplication store](07-deduplication-store.md)
