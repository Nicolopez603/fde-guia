[fde](../../../../README.md) › [Práctica](../../../README.md) › [Case study](../../README.md) › [Nivel 3 — Avanzado](../../README.md#nivel-3) › **11. SOW de una página**

# Escribir un SOW de una página para un cliente ambiguo

Case / scoping de 45 min. El cliente llega con un pedido vago después de un demo. Tu entrega no es un diseño de sistema: es un statement of work que se pueda firmar.

**Nivel 3 — Avanzado** · [Ruta de la ronda](../../README.md#nivel-3)

> [!NOTE]
> **Nivel 3 — Avanzado.** Lo que entrena este nivel y el criterio para subir están en el [README de la ronda](../../README.md#niveles).

> [!IMPORTANT]
> **Inspirado en el libro, consigna inventada.** Sale de ideas de Paden Gayle, *The Forward Deployed Engineer* (O'Reilly, early release, cap. 3: el SOW como spec). Puerto Norte Distribución, el demo, los números de práctica y el pedido no son un caso de O'Reilly ni de un loop de empresa. No afirmamos que te lo hayan preguntado así en una entrevista.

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

**Etiqueta:** Inspirado en el libro, consigna inventada.

**Fuente de la idea:** Paden Gayle, *The Forward Deployed Engineer*, O'Reilly, early release, capítulo 3. Notas de estudio: [`../../../../material/libro-fde-oreilly/03-discovery-y-scoping.md`](../../../../material/libro-fde-oreilly/03-discovery-y-scoping.md). El escenario de abajo es de práctica, no un extracto del libro.

## 2. Contexto del cliente

*Inventado para practicar.* Puerto Norte Distribución es un mayorista regional (alimentos secos, unas 80 personas). El champion es la gerenta de operaciones: vio un demo de «un agente que corre la operación» y consiguió presupuesto para un piloto antes del cierre del trimestre, en seis semanas. En la sala también están el lead de depósitos (teme que le cambien el flujo de picking), IT (el ERP es de 2014 y no hay vendor nuevo sin review) y quien lleva las cuentas corrientes (quiere «que el agente le hable al cliente»). Nadie trajo una spec. El demo mostraba un chat que contestaba stock y estado de pedido. Hoy el estado de un pedido se arma a mano: una planilla de un supervisor, un export del viernes y tres chats de WhatsApp.

No uses un cliente real ni un empleador. Las métricas de esta página son de práctica, no de un caso real.

## Para entender la consigna

> [!NOTE]
> Los videos son de un **problema parecido**, no el enunciado oficial de una empresa ni de este loop. Si hay diagrama, muestra el escenario como lo ve el cliente, **no la solución**.

### Escenario, como lo ve el cliente

```mermaid
flowchart LR
  Demo["Demo: agente que corre la operación"] --> Champion["Champion de operaciones"]
  Champion --> FDE["FDE: hay que firmar un alcance"]
  Deposito["Depósito y picking"] --> FDE
  IT["IT / ERP 2014"] --> FDE
  Cuentas["Cuentas corrientes"] --> FDE
  FDE --> SOW["SOW de una página\n(done, exclusiones, dependencias)"]
```

### Videos

1. **[FDE Mock Interview: How Would You Tackle SF Homelessness?](https://www.youtube.com/watch?v=fOLS2Hoougo&t=122s)** (EN, ~32 min). Aced (formerly Exponent). Empieza en 02:02 (`t=122s`), capítulo «Clarifying the problem scope», verificado en los capítulos del video el 27/11/2026. Cómo no irse a la solución en el minuto uno cuando el pedido es una visión.
2. **[How to Answer Any System Design Interview (The Delivery Framework)](https://www.youtube.com/watch?v=FkLAEAcQXcc&t=51s)** (EN, ~14 min). Hello Interview. Empieza en 00:51 (`t=51s`), capítulo «The Delivery Framework», verificado en los capítulos del video el 27/11/2026. De un pedido de una frase a un alcance que se puede discutir.

## 3. El pedido

«Queremos ese agente, para toda la operación, listo para el cierre del trimestre.» En 45 minutos, hacé discovery y dejá un **SOW de una página** que un no ingeniero podría firmar: destino, definición de *done* verificable, exclusiones, dependencias del cliente con fechas, y qué pasa si una hipótesis (por ejemplo, el estado de los datos) no se cumple.

## 4. Requisitos

- Los primeros 10 minutos, solo preguntas.
- El *done* lo puede chequear el cliente sin vos en la sala (un rol, una acción, un resultado observable, y qué hace el sistema cuando no sabe).
- Hay exclusiones explícitas y al menos una obligación del cliente con fecha.
- Dejás por escrito si el piloto es un worker, un agente, automatización sin modelo, o un recorte que todavía no es software. No hace falta el diagrama interno de módulos.

## 5. Restricciones

45 min. El presupuesto y la fecha del trimestre no los podés mover en esta sala; el alcance, sí. No prometas «la operación entera». No inventes un vendor ni un modelo de costo con cifras que no te dieron.

## 6. Preguntas que deberías hacer

- Cuando esto esté listo, ¿qué tiene que ser verdad, y para quién? ¿Dónde aterriza el valor?
- ¿Quién arma hoy el estado de un pedido, con qué planilla o export, y qué pasa cuando está mal?
- ¿El ERP se puede leer? ¿Se puede escribir? ¿Hay lista de vendors aprobados?
- ¿Qué queda fuera sí o sí (otros depósitos, facturación, el WhatsApp con el cliente final)?
- Si los datos del ERP no están en la condición que asumimos, ¿renegociamos o lo absorbemos?

## 7. Qué suele evaluar el entrevistador

En un case FDE, si aclarás un pedido vago antes de diseñar: destino, recorte, exclusiones y un next step. Acá se suma si el *done* es verificable y si no te dejás empujar al agente del demo cuando un recorte más chico llega al mismo destino. No invento una rúbrica de empresa.

## 8. Giros y repreguntas

- A los 20 min: cuentas corrientes insiste en que el agente «le hable al cliente final por WhatsApp» en este piloto.
- IT dice que un datastore nuevo no pasa en seis semanas; el ERP de lectura, sí, si el alcance queda por escrito.
- «So you'll have the agent running the warehouse by the deadline, right?»

## 9. Tiempo

**45 min.** Los primeros **10 solo para preguntar.** El artefacto de cierre es la página (podés dictarla o escribirla).

<details>
<summary>Pistas (no es la solución)</summary>

- Desarmá «un agente que corre la operación»: ¿quién lo usaría, para qué pregunta, en vez de hacer qué hoy?
- Un *done* del tipo «mejora la operación» no se puede firmar. Nombrá un rol y un chequeo.
- Las exclusiones sostienen más que las inclusiones. El WhatsApp al cliente final es un candidato típico a dejar afuera del piloto.
- Si podés dibujar el flowchart (pedido → consultar estado → devolverlo al supervisor), no precisás un agente en el SOW.

</details>

<details>
<summary>Esquema de respuesta posible (solo outline)</summary>

1. Preguntas de destino, flujo actual (planilla, export, chats) y frontera de IT.
2. Reformular el destino en una frase del cliente.
3. *Done* verificable + comportamiento cuando no hay fuente.
4. Exclusiones y dependencias con fechas (acceso al ERP, horas del supervisor, condición de los datos).
5. Forma del piloto (la menos autónoma que llegue) y cómo se maneja un pedido fuera de alcance (change order).

</details>

> [!WARNING]
> **Spoiler.** Si ya cronometraste esta consigna, las notas del [capítulo 3 del libro](../../../../material/libro-fde-oreilly/03-discovery-y-scoping.md) tienen el checklist del SOW y ejemplos de *done* que aguantan. No las uses como enunciado oficial ni como plantilla para copiar cifras.

---

[← Anterior: Red de depósitos](02-red-depositos.md) · [Siguiente → Red de clínicas](../nivel-4/08-red-de-clinicas.md)
