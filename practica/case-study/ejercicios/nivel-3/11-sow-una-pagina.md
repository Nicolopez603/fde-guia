[fde](../../../../README.md) › [Práctica](../../../README.md) › [Case study](../../README.md) › [Nivel 3 — Avanzado](../../README.md#nivel-3) › **11. SOW de una página**

# Escribir un SOW de una página para un cliente ambiguo

Un caso de 45 minutos para acotar un pedido. El cliente llega con un pedido vago después de ver una demo. Lo que tenés que entregar no es un diseño técnico: es un acuerdo de trabajo de una página (un SOW, *statement of work*) que el cliente pueda firmar.

> [!IMPORTANT]
> **Consigna inventada, inspirada en el libro** de Paden Gayle, *The Forward Deployed Engineer* (O'Reilly, versión preliminar, cap. 3: el SOW como especificación). La empresa Puerto Norte Distribución, la demo, los números y el pedido son inventados: no salen del libro ni de una entrevista real.

## La situación

*Inventado para practicar.* Puerto Norte Distribución es un mayorista regional de alimentos secos, con unas 80 personas. La gerenta de operaciones es quien impulsa el proyecto: vio una demo de «un agente que maneja la operación» y consiguió presupuesto para una prueba antes del cierre del trimestre, en seis semanas.

En la reunión también están:

- El jefe de depósitos, que teme que le cambien cómo se arman los pedidos.
- Sistemas, que tiene un sistema de gestión (ERP) de 2014 y no acepta proveedores nuevos sin revisarlos.
- La persona de cuentas corrientes, que quiere «que el agente le hable al cliente».

Nadie trajo una especificación. La demo mostraba un chat que respondía el stock y el estado de un pedido. Hoy el estado de un pedido se arma a mano, con la planilla de un supervisor, un archivo que se exporta los viernes y tres grupos de WhatsApp.

No uses un cliente ni un empleador real. Los números de esta página son de práctica.

### Cómo lo ve el cliente

```mermaid
flowchart LR
  Demo["Demo: un agente<br/>que maneja la operación"] --> Champion["Quien te trajo<br/>(jefe de operaciones)"]
  Champion --> FDE["FDE: hay que<br/>firmar un alcance"]
  Deposito["Depósito y armado<br/>de pedidos"] --> FDE
  IT["Sistemas<br/>(ERP de 2014)"] --> FDE
  Cuentas["Cuentas corrientes"] --> FDE
  FDE --> SOW["Alcance de una página<br/>(SOW)"]
```

## Qué tenés que hacer

El pedido es: «Queremos ese agente, para toda la operación, listo para el cierre del trimestre».

En 45 minutos, hacé las preguntas necesarias y dejá un **acuerdo de una página** que alguien que no es ingeniero pueda firmar. Tiene que decir:

- Qué objetivo se busca.
- Cómo se va a comprobar que está terminado.
- Qué queda afuera.
- Qué tiene que hacer el cliente y para cuándo.
- Qué pasa si algo que suponemos (por ejemplo, que los datos están en buen estado) resulta no ser cierto.

**Tiempo:** 45 minutos. Los primeros 10, solo para preguntar. Al final, la página (la podés escribir o dictar).

## Qué tiene que incluir

- Los primeros 10 minutos, solo preguntas.
- Una definición de «terminado» que el cliente pueda comprobar sin vos: quién lo usa, qué hace, qué resultado ve, y qué hace el sistema cuando no sabe la respuesta.
- Lo que queda afuera, escrito, y al menos una tarea del cliente con fecha.
- Qué tipo de solución es la prueba: un proceso automático simple, un agente de IA, una automatización sin IA, o un primer paso que todavía no es software. No hace falta el diseño interno.

**Límites:** 45 minutos. El presupuesto y la fecha no se pueden mover en esta reunión; lo que entra en el alcance, sí. No prometas «toda la operación». No inventes proveedores ni costos con números que no te dieron.

> [!WARNING]
> **Spoiler.** Si ya hiciste el ejercicio con reloj, las notas del [capítulo 3 del libro](../../../../material/libro-fde-oreilly/03-discovery-y-scoping.md) tienen la lista de lo que debe tener un SOW y ejemplos de «terminado» bien definidos. No las uses como consigna oficial ni copies sus números.

## Qué suelen evaluar

En un caso de FDE, si aclarás un pedido vago antes de diseñar: el objetivo, qué parte vas a resolver, qué queda afuera y el próximo paso. Acá se suma si tu definición de «terminado» se puede comprobar, y si no te dejás arrastrar al agente de la demo cuando algo más chico llega al mismo objetivo. No hay una rúbrica pública.

## Para practicar más

### Preguntas que conviene hacer

- **Cuando esto esté listo, ¿qué tiene que pasar y para quién?** Te dice dónde está el valor real.
- **¿Quién arma hoy el estado de un pedido, con qué planilla o archivo, y qué pasa cuando está mal?** Ahí está el problema concreto.
- **¿Se puede leer el sistema de gestión? ¿Se puede escribir en él? ¿Hay una lista de proveedores aprobados?** Define qué podés construir en seis semanas.
- **¿Qué queda afuera sí o sí?** Por ejemplo, otros depósitos, la facturación o el WhatsApp con los clientes.
- **Si los datos no están como suponemos, ¿se renegocia el alcance o lo absorbemos?** Conviene dejarlo acordado antes de empezar.

### Qué te pueden cambiar o repreguntar

- A los 20 minutos, cuentas corrientes insiste en que el agente «le hable al cliente por WhatsApp» en esta prueba.
- Sistemas dice que no puede agregar una base de datos nueva en seis semanas, pero sí dar acceso de solo lectura al sistema de gestión, si el alcance queda por escrito.
- «So you'll have the agent running the warehouse by the deadline, right?» (entonces vas a tener el agente manejando el depósito para la fecha, ¿no?).

## Para profundizar

Videos que ayudan con esta consigna:

1. **[FDE Mock Interview: How Would You Tackle SF Homelessness?](https://www.youtube.com/watch?v=fOLS2Hoougo&t=122s)** (EN, ~32 min). Aced (formerly Exponent). Empieza en 02:02 (`t=122s`), capítulo «Clarifying the problem scope». Cómo no irse a la solución en el minuto uno cuando el pedido es una visión.
2. **[How to Answer Any System Design Interview (The Delivery Framework)](https://www.youtube.com/watch?v=FkLAEAcQXcc&t=51s)** (EN, ~14 min). Hello Interview. Empieza en 00:51 (`t=51s`), capítulo «The Delivery Framework». De un pedido de una frase a un alcance que se puede discutir.

<details>
<summary>Pistas (no es la solución)</summary>

- Desarmá «un agente que maneja la operación»: ¿quién lo usaría, para responder qué pregunta, en lugar de hacer qué cosa hoy?
- «Mejora la operación» no se puede firmar como definición de terminado. Nombrá quién lo usa y cómo se comprueba.
- Lo que queda afuera protege más que lo que entra. El WhatsApp con los clientes es un buen candidato a quedar afuera de la prueba.
- Si podés dibujar el proceso (pedido, consultar el estado, devolvérselo al supervisor), probablemente no necesitás un agente de IA en el acuerdo.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Preguntas sobre el objetivo, cómo se trabaja hoy (planilla, archivo, grupos de WhatsApp) y qué permite sistemas.
2. El objetivo, dicho con palabras del cliente.
3. Definición de terminado que se pueda comprobar, y qué hace el sistema cuando no tiene datos.
4. Lo que queda afuera y lo que tiene que hacer el cliente, con fechas (acceso al sistema, horas del supervisor, estado de los datos).
5. El tipo de prueba (la más simple que llegue al objetivo) y qué pasa con un pedido fuera del alcance (un cambio de contrato).

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Inspirado en el libro, consigna inventada.

**Fuente de la idea:** Paden Gayle, *The Forward Deployed Engineer*, O'Reilly, early release, capítulo 3. Notas de estudio: [`../../../../material/libro-fde-oreilly/03-discovery-y-scoping.md`](../../../../material/libro-fde-oreilly/03-discovery-y-scoping.md). El escenario de abajo es de práctica, no un extracto del libro.

</details>

---

[← Anterior: Red de depósitos](02-red-depositos.md) · [Siguiente → Red de clínicas](../nivel-4/08-red-de-clinicas.md)
