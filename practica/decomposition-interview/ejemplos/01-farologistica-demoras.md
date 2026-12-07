[fde](../../../README.md) › [Práctica](../../README.md) › [Decomposition interview](../README.md) › [Ejemplos](README.md) › **FaroLogística**

# Ejemplo resuelto: avisos de demora (FaroLogística)

Cómo podría verse una respuesta **fuerte** al [ejercicio de nivel 3](../ejercicios/nivel-3/02-farologistica-demoras.md), en 45 min. Es un walkthrough de práctica, no el enunciado oficial de una empresa.

> [!WARNING]
> **Spoiler.** Cronometrá la consigna antes de leer esto.

> [!NOTE]
> **Consigna inventada.** FaroLogística no es un cliente real. Este ejemplo tampoco usa datos de un sistema propio.

## En esta página

- [Minutos 0–15: compañero de equipo](#minutos-015-compañero-de-equipo)
- [El recorte](#el-recorte)
- [Minutos 18–45: cliente y giros](#minutos-1845-cliente-y-giros)
- [Por qué cierra](#por-qué-cierra)
- [Qué se vería flojo](#qué-se-vería-flojo)

## Minutos 0–15: compañero de equipo

El compañero pide un agente que le escriba al cliente y actualice el TMS. Una respuesta fuerte **no empieza por el agente**. Empieza por el destino y por el flujo de hoy.

Preguntas que valen la pena (y respuestas que el guion permite):

- Hoy se enteran con un export y con chats de choferes; el aviso sale cuando el supervisor llega.
- El TMS se puede leer; la escritura **no está aprobada**, aunque el compañero quiera incluirla.
- El viernes hay pico en el call center. No hay una cifra de llamadas: «el call center se queja todos los viernes» alcanza.
- Todavía no hay un canal nuevo aprobado; WhatsApp y el teléfono ya se usan a mano.

Un *restate* posible, en voz alta:

«El destino de esta semana es menos llamadas enojadas antes del viernes, no “un agente que escribe en el TMS”. Hoy el aviso llega tarde o no llega. Yo recortaría un piloto de solo lectura: detectar demoras con lo que ya se puede leer, armar un borrador de aviso, y que el supervisor lo mande. La escritura al TMS queda afuera hasta que IT la apruebe.»

Al compañero le podés hablar del cómo:

- Una cola de «demoras candidatas» (del export o de una consulta de lectura).
- Un borrador, no un envío automático: si el dato no cierra (chofer no confirmó, hay dos horarios), no sale.
- Un chequeo que operaciones pueda ver: de un set chico de demoras de la semana, cuántas tuvieron aviso a tiempo y correcto, y cuántas siguieron generando una llamada evitable. No hace falta un laboratorio.

```mermaid
flowchart LR
  TMS["TMS de solo lectura\nexport o consulta"] --> Cola["Lista de demoras candidatas"]
  Cola --> Borrador["Borrador de aviso"]
  Borrador --> Humano["Supervisor revisa y manda"]
  Humano --> Chequeo["Chequeo: aviso a tiempo\ny correcto, o no se mandó"]
```

## El recorte

| Esta semana | Después (si IT aprueba) |
| --- | --- |
| Leer demoras, borrador, humano manda | Escritura al TMS, y recién ahí hablar de más automatización |
| Un canal que ya usan (teléfono o WhatsApp) | Un canal nuevo |
| Un set chico para chequear calidad | Un eval más formal, con más volumen |

## Minutos 18–45: cliente y giros

Cambio de registro. A la gerenta no le expliques el export ni el modelo. Le decís lo mismo en su idioma:

«Esta semana no vamos a tener un agente que le hable solo al cliente ni que le escriba al TMS. Vamos a hacer que, cuando un envío se atrase, tu supervisor reciba un borrador listo y lo mande. El viernes deberíamos ver menos llamadas del tipo “nadie me avisó”. Si el dato no está claro, no se manda: preferimos un llamado de más y no un mensaje mentiroso.»

**Giro 1 (se cae la escritura).** Una respuesta floja es «lo hacemos igual, un ratito» o rearmar todo el diseño. Una fuerte es: «Eso confirma el recorte: el piloto de esta semana ya era de solo lectura. El TMS queda como está. El destino sigue siendo menos llamadas enojadas el viernes.»

**Giro 2 («text every customer automatically»).** Una respuesta floja es aceptar para quedar bien. Una fuerte, atada a *su* destino: «Si mandamos todo automático, con los datos que hoy están en chats y en un export, vamos a mandar avisos incorrectos. Esas llamadas también llegan al call center, y son peores. Dejemos al supervisor en el circuito esta semana. Si el chequeo del viernes da bien, el siguiente tramo puede ser bajar cuánto interviene, no sacarlo de una.»

**Cierre.** Next step concreto: «Mañana leemos el export con tu supervisor y armamos el primer set de demoras de práctica. El jueves, un piloto acotado. El viernes, miramos juntos el chequeo: avisos a tiempo, avisos malos, y si el call center notó menos llamadas de “nadie me avisó”. Yo documento lo que quedó afuera: escritura al TMS y envío automático.»

## Por qué cierra

- El pedido literal («agente que escribe en el TMS») no se confunde con el destino (menos llamadas enojadas).
- El mismo recorte se cuenta dos veces: con detalle técnico al compañero, en idioma de operaciones a la gerenta.
- El no de IT no rompe el plan: el plan ya no dependía de esa escritura.
- El «mandale a todos» se rechaza con el riesgo que a *ella* le importa.
- Hay un next step con fecha y un chequeo que ella puede ver.

## Qué se vería flojo

- Aceptar el agente end-to-end en el minuto uno, y recién recortar cuando se cae el permiso.
- Explicarle a la gerenta «un worker con un LLM y un tool-calling loop».
- Prometer escritura al TMS «total, después lo vemos».
- Cerrar sin decir cómo se va a notar el viernes que funcionó.

---

[← Alba Energía](../ejercicios/nivel-4/03-alba-energia-reclamos.md) · [Ronda →](../README.md)
