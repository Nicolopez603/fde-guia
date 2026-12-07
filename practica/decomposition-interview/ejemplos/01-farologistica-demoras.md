[fde](../../../README.md) › [Práctica](../../README.md) › [Decomposition interview](../README.md) › [Ejemplos](README.md) › **FaroLogística**

# Ejemplo resuelto: avisos de demora (FaroLogística)

Así podría verse una respuesta **fuerte** al [ejercicio de nivel 3](../ejercicios/nivel-3/02-farologistica-demoras.md), en 45 minutos. Es un ejemplo de práctica, no el enunciado oficial de ninguna empresa.

> [!WARNING]
> **La solución está abajo.** Hacé el ejercicio con reloj antes de leer esto.

> [!NOTE]
> **El caso es inventado.** FaroLogística no es un cliente real, y el ejemplo no usa datos de ningún sistema real.

## Minutos 0 a 15: el entrevistador hace de compañero de equipo

El compañero pide un agente que le escriba al cliente y que actualice el TMS, que es el sistema donde la empresa de logística maneja sus envíos (*transport management system*). Una respuesta fuerte **no arranca por el agente**: arranca por lo que se quiere lograr y por cómo se trabaja hoy.

Preguntas que vale la pena hacer, con las respuestas que permite el guion del ejercicio:

- **¿Cómo se enteran hoy de una demora?** Por un archivo que exportan del sistema y por chats con los choferes. El aviso al cliente sale recién cuando llega el supervisor.
- **¿Qué se puede hacer con el TMS?** Se puede leer. Escribir en él **todavía no está aprobado**, aunque el compañero quiera incluirlo.
- **¿Cuándo duele más?** Los viernes, cuando se llena el centro de atención telefónica. No hay un número de llamadas: con «el centro de atención se queja todos los viernes» alcanza.
- **¿Por dónde se avisa?** No hay ningún canal nuevo aprobado; WhatsApp y el teléfono ya se usan a mano.

Una forma de repetir el problema con tus palabras, en voz alta:

«Lo que queremos lograr esta semana es que haya menos llamadas de clientes enojados antes del viernes, no "un agente que escribe en el TMS". Hoy el aviso llega tarde o no llega. Yo haría una prueba piloto que solo lea: detectar las demoras con lo que ya se puede leer, armar un borrador del aviso y que el supervisor lo mande. Escribir en el TMS queda afuera hasta que lo apruebe el área de sistemas.»

Con el compañero podés hablar de cómo se construye:

- Una lista de «posibles demoras», armada con el archivo exportado o con una consulta de solo lectura al TMS.
- Un borrador, no un envío automático. Si el dato no cierra (por ejemplo, el chofer no confirmó o hay dos horarios distintos), el aviso no sale.
- Una forma de comprobar que funciona que operaciones también pueda ver: tomar un grupo chico de demoras de la semana y contar cuántas tuvieron un aviso a tiempo y correcto, y cuántas igual terminaron en una llamada que se podría haber evitado. No hace falta un laboratorio.

```mermaid
flowchart LR
  TMS["TMS, solo lectura<br/>(archivo o consulta)"] --> Cola["Lista de<br/>posibles demoras"]
  Cola --> Borrador["Borrador<br/>del aviso"]
  Borrador --> Humano["El supervisor<br/>revisa y lo manda"]
  Humano --> Chequeo["Control: ¿llegó a tiempo<br/>y estaba bien?"]
```

## El recorte

| Esta semana | Más adelante (si sistemas lo aprueba) |
| --- | --- |
| Leer las demoras, armar el borrador y que lo mande una persona | Escribir en el TMS, y recién ahí hablar de automatizar más |
| Un canal que ya usan (teléfono o WhatsApp) | Un canal nuevo |
| Un grupo chico de casos para controlar la calidad | Una evaluación más formal, con más casos |

## Minutos 18 a 45: el entrevistador hace de cliente, y el caso cambia

Ahora hablás con la gerenta de operaciones, así que cambiás la forma de hablar. No le expliques el archivo exportado ni el modelo: le contás lo mismo en sus términos.

«Esta semana no vamos a tener un agente que le hable solo al cliente ni que modifique el TMS. Lo que vamos a lograr es que, cuando un envío se atrase, tu supervisor reciba un borrador del aviso listo para mandar. El viernes deberíamos ver menos llamadas del tipo "nadie me avisó". Si un dato no está claro, el aviso no sale: preferimos una llamada de más antes que un mensaje equivocado.»

**Primer cambio: sistemas dice que no a escribir en el TMS.** Una respuesta floja es «lo hacemos igual, es un ratito» o rehacer todo el diseño. Una respuesta fuerte es: «Eso confirma el recorte: la prueba de esta semana ya era de solo lectura. El TMS queda como está, y lo que queremos lograr sigue siendo lo mismo: menos llamadas enojadas el viernes.»

**Segundo cambio: la gerenta pide *"text every customer automatically"*** («mandales un mensaje automático a todos los clientes»). Una respuesta floja es aceptar para quedar bien. Una fuerte se apoya en lo que a *ella* le importa: «Si mandamos todo automático con los datos que hoy están en chats y en un archivo exportado, vamos a mandar avisos equivocados. Esas quejas también terminan en el centro de atención, y son peores. Dejemos al supervisor en el medio esta semana. Si el control del viernes sale bien, el próximo paso puede ser que intervenga menos, pero no sacarlo de golpe.»

**El cierre, con un próximo paso concreto:** «Mañana revisamos el archivo con tu supervisor y elegimos el primer grupo de demoras para probar. El jueves arrancamos una prueba chica. El viernes miramos juntos los resultados: cuántos avisos llegaron a tiempo, cuántos salieron mal, y si el centro de atención notó menos llamadas de "nadie me avisó". Yo dejo por escrito lo que quedó afuera: escribir en el TMS y el envío automático.»

## Por qué funciona

- **No confunde el pedido con el objetivo.** El pedido era «un agente que escribe en el TMS»; el objetivo es tener menos llamadas enojadas.
- **Cuenta el mismo recorte dos veces:** con detalle técnico al compañero y en el idioma de operaciones a la gerenta.
- **El «no» de sistemas no rompe el plan**, porque el plan ya no dependía de escribir en el TMS.
- **Rechaza el «mandales a todos» con el riesgo que le importa a la gerenta**, no con un argumento técnico.
- **Termina con un próximo paso con fecha** y un control que la gerenta puede ver.

## Qué sonaría flojo

- Aceptar en el primer minuto un agente que haga todo de punta a punta, y recién recortar cuando se cae el permiso.
- Explicarle a la gerenta que vas a armar «un worker con un LLM y un tool-calling loop», es decir, jerga técnica que no le dice nada.
- Prometer que se va a escribir en el TMS «total, después lo vemos».
- Cerrar sin decir cómo se va a notar el viernes si funcionó.

---

[← Alba Energía](../ejercicios/nivel-4/03-alba-energia-reclamos.md) · [Ronda →](../README.md)
