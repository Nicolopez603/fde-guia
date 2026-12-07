[fde](../../../../README.md) › [Práctica](../../../README.md) › [System design](../../README.md) › [Nivel 3 — Avanzado](../../README.md#nivel-3) › **13. Costo de un workload de LLM**

# Optimizar el costo de un workload de LLM cuando la factura no está a tu nombre

Ejercicio de diseño de sistemas de 45 minutos. La factura del proveedor de IA subió. El responsable de ingeniería quiere pasar a un modelo más barato en todo el sistema. Vos no pagás esa factura, pero tus decisiones de diseño la definen.

> [!IMPORTANT]
> **Inspirado en el libro, consigna inventada.** Sale de ideas de Paden Gayle, *The Forward Deployed Engineer* (O'Reilly, versión preliminar, capítulo 2: optimizar cuando la factura no está a tu nombre). MesaClara, los volúmenes y la cifra de la prueba piloto son de práctica; no son el caso del libro ni una consigna oficial de una empresa.

## La situación

*Inventado para practicar.* MesaClara es un sistema de atención al cliente que se vende a otras empresas. Tiene dos usos del modelo funcionando, y los dos usan el mismo modelo de última generación (el más caro):

- **El uso en vivo:** una persona de soporte pide un borrador de respuesta, lo revisa y lo manda ella (el sistema no envía nada solo). Son unas 400 consultas por día hábil, y la persona espera la respuesta mirando la pantalla.
- **El uso nocturno:** un proceso automático recorre los tickets abiertos y les agrega «tickets parecidos» del historial, para que el turno de la mañana los tenga listos. Empezó como una prueba de unas 2.000 piezas por noche y hoy procesa cerca de 15.000, porque en cada paso le vuelve a mandar al modelo todo lo que acumuló del lote.

Hace dos meses, la prueba piloto se presupuestó en «unos cientos de dólares por mes» (cifra de práctica, no real). Finanzas notó la última factura: es varias veces eso, y nadie les había pasado una estimación. El responsable de la plataforma quiere un modelo más barato en los dos usos, y lo quiere esta semana.

No uses un cliente real ni cifras de un empleador. Si mencionás un monto, que sea de práctica y aclaralo.

### Cómo lo ve el cliente

```mermaid
flowchart LR
  Agente["Agente de soporte\n(espera el borrador)"] --> Modelo["Mismo modelo\nde frontera"]
  Worker["Worker nocturno\n(tickets parecidos)"] --> Modelo
  Modelo --> Factura["Factura del cliente"]
  Finanzas["Finanzas / lead de plataforma"] --> Pedido["Bajar de modelo\nen todo el pipeline"]
  Factura --> Finanzas
```

## Qué tenés que hacer

El responsable te dice: «Swap the model everywhere and get the bill back to the pilot number» (cambiá el modelo en todos lados y volvé la factura al número de la prueba piloto). En 45 minutos, proponé un plan: qué medirías primero, qué harías para bajar el costo y qué no tocarías, cómo le explicarías la estimación de gasto a quien paga y qué dejarías por escrito para el equipo que se queda con el sistema.

**Tiempo:** **45 minutos.** Los primeros minutos son para preguntar y decidir qué vas a medir. Terminás con una estimación de gasto y dos o tres decisiones, no con un rediseño completo de la plataforma.

## Qué tiene que incluir

- Medís antes de decidir qué cambiar: qué paso se lleva la mayor parte de la factura y a quién le duele el número (a finanzas, o a la persona de soporte que espera).
- Separás el uso en vivo del uso nocturno: el tiempo de respuesta no importa igual en los dos.
- Presentás un cálculo de costo simple: cuánto cuesta cada unidad de trabajo real (un ticket, un registro), multiplicado por el volumen que tienen, y qué decisiones lo mueven. No hace falta una planilla perfecta.
- El cliente tiene que poder operar el sistema cuando vos te vayas: nada que solo vos sepas reiniciar.

**Límites:** 45 minutos. La factura y la cuenta con el proveedor no están a tu nombre. No vale terminar con «pidamos más presupuesto». No inventes un precio por *token* (la unidad en la que se cobra el texto) como si fuera un dato del proveedor, y no uses cifras de un cliente real.

> [!WARNING]
> **Spoiler.** Si ya hiciste esta consigna con reloj, las notas del [capítulo 2](../../../../material/libro-fde-oreilly/02-el-deployment-stack.md) (las formas de bajar el costo y el caso de la factura del proceso de enriquecimiento de datos) van en la misma línea que este ejercicio. El caso del libro no es MesaClara: no lo copies como si fuera la respuesta oficial.

## Qué suelen evaluar

En diseño de sistemas para FDE, si podés tratar el costo, el tiempo de respuesta y las fallas del modelo como decisiones de diseño, y no como algo que se mira al final. Acá se mira, además, si resistís el atajo de «el modelo más barato en todos lados» y si presentás números que el cliente pueda usar. No hay una rúbrica de empresa.

## Para practicar más

### Preguntas que conviene hacer

- **¿La factura sube por el uso en vivo, por el nocturno o por los dos?** Si casi todo el gasto viene del proceso nocturno, cambiar el modelo del uso en vivo empeora la experiencia sin resolver el problema.
- **¿Cuánto texto le manda hoy el proceso nocturno al modelo en cada llamada, y crece noche a noche?** Si crece, el problema no es el precio del modelo sino que se le está mandando texto de más.
- **¿Qué parte del trabajo se podría resolver con una regla o con una coincidencia exacta, sin usar el modelo?** Lo más barato es no llamar al modelo cuando no hace falta.
- **Si el uso en vivo se vuelve más lento, ¿qué le pasa a la fila de clientes esperando atención?** Así ponés sobre la mesa el costo oculto de bajar de modelo donde hay una persona esperando.
- **¿Hay una lista de modelos aprobados, o cambiar de modelo también tiene que pasar por una revisión?** Si hay que pedir aprobación, «esta semana» puede no ser posible, y conviene saberlo antes de prometer.

### Qué te pueden cambiar o repreguntar

- El responsable insiste: «Just downgrade both paths; we'll look at quality later» (bajá el modelo en los dos usos; la calidad la vemos después).
- A los 25 minutos te muestran que el proceso nocturno le manda al modelo, con cada ticket, el lote entero de la noche.
- «What if finance wants a number by Friday?» (¿y si finanzas quiere un número para el viernes?).

## Para profundizar

Videos que ayudan con esta consigna:

1. **[How We Build Effective Agents: Barry Zhang, Anthropic](https://www.youtube.com/watch?v=D7_ipDqhtwk&t=151s)** (EN, ~15 min). AI Engineer. Empieza en 02:31 (`t=151s`), capítulo «When to build an agent». Cuándo un workflow fijo alcanza, y qué se paga cuando subís autonomía.
2. **[How to Answer Any System Design Interview (The Delivery Framework)](https://www.youtube.com/watch?v=FkLAEAcQXcc&t=51s)** (EN, ~14 min). Hello Interview. Empieza en 00:51 (`t=51s`), capítulo «The Delivery Framework». Cómo estructurar un diseño de 45 min cuando el giro es una restricción (acá, el costo).

<details>
<summary>Pistas (no es la solución)</summary>

- No arranques por el modelo. Las cuatro formas de bajar el costo del capítulo 2 van de la más simple a la más compleja: no mandar al modelo lo que no hace falta, reusar el texto fijo que se repite en cada llamada, gastar menos texto por llamada y, recién al final, elegir un modelo del tamaño justo.
- Si el proceso nocturno manda en cada paso un historial que nadie lee, el problema es cuánto texto le mandás, no que «el modelo es caro».
- Bajar el modelo del uso en vivo puede ahorrar en la factura y costar más en clientes que se cansan de esperar y abandonan. Decí esa compensación en voz alta.
- Dejá escrito por qué existe cada ajuste: el cliente hereda esa complejidad.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Preguntar a quién le duele el número y qué uso lo hace subir.
2. Medir: cuánto texto y cuántas llamadas hay en cada uso, y si el texto del proceso nocturno crece.
3. Elegir qué ajustar (y decir qué no vas a tocar en el uso donde espera una persona).
4. Estimación de gasto: costo por ticket o por pieza, multiplicado por su volumen, con los supuestos a la vista.
5. Cómo se lo presentás al responsable (una reunión, con las compensaciones incluidas) y qué queda documentado.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Inspirado en el libro, consigna inventada.

**Fuente de la idea:** Paden Gayle, *The Forward Deployed Engineer*, O'Reilly, early release, capítulo 2. Notas de estudio: [`../../../../material/libro-fde-oreilly/02-el-deployment-stack.md`](../../../../material/libro-fde-oreilly/02-el-deployment-stack.md). El escenario de abajo es de práctica, no una transcripción del caso del libro.

</details>

---

[← Anterior: Asistente para una empresa grande](04-asistente-enterprise-atlassian.md) · [Siguiente → Agente de fraude](../nivel-4/03-agente-fraude-auditoria.md)
