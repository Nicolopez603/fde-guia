[Recursos](../README.md) › [Libro FDE](README.md) › **Capítulo 3**

# Capítulo 3 — Discovery y scoping

Paden Gayle, *The Forward Deployed Engineer*, O'Reilly (early release). Título original: «Technical Discovery and Scoping: Writing the Spec for a Customer Who Cannot».

## En 30 segundos

- El cliente no esconde los requisitos: **no los tiene**. Tiene un demo, un dolor y un presupuesto. Las dos respuestas que te dé son evidencia, no la spec.
- El SOW (*statement of work*: el documento de alcance que firman) **es** la spec. Ahí va el *done* que se puede chequear, lo que queda afuera y lo que el cliente tiene que entregar, con fecha.
- Antes de codear, ganá la review con una **prueba en una página**: qué corre dónde, qué datos salen, con qué permisos, qué pasa si falla.
- Empujá para atrás temprano, en términos del destino que *ellos* nombraron, con una alternativa, y dejalo por escrito.
- Elegí la forma **menos autónoma** que llegue: agente, worker, automatización sin modelo, o no software.

**Idea central:** sacá lo que el cliente necesita cuando no puede decírtelo, dejalo firmado de un modo que aguante el mes tres, y recién ahí construí —incluida la opción de no construir nada.

## En esta página

- [Discovery: mirá el trabajo](#discovery-mira-el-trabajo)
- [El SOW es la spec](#el-sow-es-la-spec)
- [La prueba en una página](#la-prueba-en-una-pagina)
- [Cómo hacer pushback](#como-hacer-pushback)
- [Agente, worker o no software](#agente-worker-o-no-software)
- [El clima que no controlás](#el-clima-que-no-controlas)
- [Cómo usarlo en una entrevista](#como-usarlo-en-una-entrevista)
- [Cómo llevarlo a tu experiencia](#como-llevarlo-a-tu-experiencia)

## Discovery: mirá el trabajo

En un producto propio, una spec que se desvía cuesta un sprint. En un engagement, ancla plata, plazo y confianza.

«¿Qué quieren?» te devuelve el demo o lo que dijo su manager en la reunión del presupuesto. Las dos cosas sirven. Ninguna es la spec.

Discovery no es «la parte blanda» de calentamiento. Es reconstruir un sistema que nadie documentó: cabezas que no coinciden, flujos que nadie eligió a propósito, y la brecha entre lo que se dice en una sala y lo que se hace en el escritorio. Sin un ingeniero en esa sala, juntás deseos.

Checklist corto:

- **Preguntá el destino primero.** Cuando esto esté listo, ¿qué querés que sea verdad, en *tu* negocio? Todo lo que venga después se prueba contra esa respuesta.
- **Mirá el trabajo, no solo lo preguntes.** La reunión te da la versión del organigrama. El escritorio, click por click, te da los pasos que la reunión se salteó.
- **Perseguí los artefactos.** La planilla que alguien mantiene a mano, el export del viernes, el dashboard paralelo porque el oficial miente. Un *workaround* (un atajo que llevan años usando) no se mantiene por entusiasmo. Suele estar en manos de quien no decidió comprarte.
- **Desarmá el pedido.** «Queremos un chatbot / que funcione como un agente / lo del demo» es una solución ya armada. ¿Quién lo usaría, para qué pregunta, en vez de hacer qué hoy?
- **Cruzá las versiones.** Nadie tiene la verdad completa. Varios tienen pedazos contradictorios, con total confianza. La *spec* es lo que sobrevive ese cruce.

Ejemplo cotidiano: en la reunión dicen «actualizamos el stock una vez por semana». En el escritorio ves tres chats de WhatsApp, una planilla de un supervisor y un export del viernes. Ese escritorio es la spec de verdad.

## El SOW es la spec

«The statement of work, the SOW, is the spec» (Gayle, cap. 3) — el SOW es la especificación del trabajo. No es el papeleo del equipo de cuentas. Es el único lugar donde lo que averiguaste queda asentado por escrito, acordado y a prueba de lo que el *engagement* le va a tirar encima. Lo firman ellos. Lo escribís vos, también para vos: cada cláusula es una decisión sobre tus próximos meses.

El SOW **no es el contrato**. El MSA (*master service agreement*: el contrato grande) lleva lo legal: responsabilidad, pago, IP. El SOW, abajo, lleva el trabajo: entregables, definición de *done*, exclusiones, dependencias y cómo se manejan los cambios. Casi toda pelea del mes tres es una pelea de SOW.

```mermaid
flowchart LR
  Disc["Discovery\nmirá el trabajo"] --> Alc["Alcance\nSOW que se puede firmar"]
  Alc --> Prueba["Prueba en una página\nantes de codear"]
  Prueba --> Build["Build"]
```

**Done que aguanta** se escribe como un comportamiento que el cliente puede verificar solo. No hitos internos («el pipeline está completo»). No resultados que no controlás («mejora la calidad», «el equipo ahorra tiempo»). Nombrá un rol, una acción y un resultado observable, más qué hace el sistema cuando no sabe. Si no pueden chequearlo sin vos en la sala, no entra.

| Queda flojo | Sí se puede chequear |
| --- | --- |
| «El pipeline de búsqueda está completo» | El lead de soporte hace una clase definida de pregunta y recibe una respuesta sacada de las fuentes acordadas |
| «Mejora la calidad de las respuestas» | En un set nombrado de 50 preguntas reales, quien opera el flujo dice que están bien |
| «El equipo ahorra tiempo» | El export del viernes, que lleva cuatro horas a mano, corre solo y está en la carpeta compartida a las nueve |
| «Maneja los casos raros con gracia» | Si ninguna fuente responde, el sistema lo dice y deriva a una persona nombrada, en vez de adivinar |

**Las exclusiones sostienen más que las inclusiones.** Lo que no se nombra se discute después, y la ambigüedad se resuelve en tu contra. Escribilas.

**Obligaciones del cliente, con fechas.** Acceso, horas de las dos personas que entienden el sistema viejo, una condición declarada de los datos. Y qué le pasa al calendario cuando eso se atrasa — porque se va a atrasar. Si la condición de los datos no se cumple, el alcance se renegocia. No se absorbe en silencio.

Escribilo en el **lenguaje del cliente**. El que firma no va a leer tu código. Si firman rápido, el discovery funcionó. Si dudan, encontraste el malentendido cuando todavía era gratis.

Ejemplo: no es «le renovamos la casa». Es «la cocina queda usable el viernes a las 18, no se toca el baño, y ustedes nos dejan entrar el martes». Eso se puede firmar.

**Tip.** Redactá *antes* de necesitarla una frase, en su vocabulario, que reconoce un pedido nuevo, nombra el SOW, ofrece una *change order* (orden de cambio) y te devuelve al trabajo actual. La vas a precisar un sábado a la noche, en Slack, que es cuando si no la tenés la escribís mal.

## La prueba en una página

El SOW firmado te asegura el *proyecto*, no el acceso al *ambiente*. Quienes operan los sistemas no estaban en esa firma; cuando algo se cae, el alerta les llega a ellos, y de entrada a un software nuevo le dicen que no. Desde donde se sientan, esa reacción es la correcta. El sí se consigue con un diseño, a la altura de quien puede vetarlo, **antes** de construir.

Cinco piezas, en el orden en que un reviewer pregunta:

1. **Diagrama de arquitectura** — qué corre dónde, qué habla con qué, qué entra y sale de su ambiente. No tu despiece interno de módulos.
2. **Flujo y residencia de datos** — qué sale de su perímetro, qué entra a la ventana de contexto, qué se guarda, dónde y por cuánto tiempo. En un deployment de IA, es lo que más se escruta.
3. **Identidad y permisos** — como qué corre, qué puede alcanzar, y por qué cada permiso es el mínimo que todavía sirve.
4. **Modos de falla** — el daño máximo, qué lo limita, cómo se recupera.
5. **Integración y carga** — qué APIs suyas tocás, a qué ritmo, y qué les pasa a *sus* sistemas si el tuyo se porta mal.

Eso convierte una review de semanas en una confirmación. Es el lugar más barato de todo el engagement para equivocarte. Y es el inicio del handover: el sistema se queda y vos no.

**Ajustá el detalle al tipo de empresa.** Una empresa de 50 personas recibe una página (un dossier de banco te hace parecer proceso). Un banco recibe el juego completo, *en su template*. Si hay un comité de arquitectura o un cuestionario de seguridad, el juego completo **antes** de la primera reunión de review.

Ejemplo: antes de romper una pared, una hoja con «el agua va por acá, la luz por allá, y si un caño explota se cierra esta llave». No el plano de cada tornillo.

## Cómo hacer pushback

En el kickoff hay varias agendas correctas y contradictorias: quien paga, quien opera el flujo, seguridad, los usuarios, y un *champion* (quien te abrió la puerta; su crédito interno ahora está atado a tu resultado). El champion vendió una visión a *su* empresa. Los colegas no la eligieron. Tu trabajo empieza donde terminó el de él: vender esa visión a quienes no la eligieron, y recortarla donde estaba sobrevendida.

No construyas para la voz más alta. Traducí **un solo diseño** a lo que cada uno mide: horas y errores para quien paga; qué parte del flujo no cambia, para quien opera; frontera y audit log para seguridad; qué dolor muere en la semana uno, para los usuarios. Si no podés decir el diseño actual con verdad en esas voces, el problema casi nunca es el vocabulario: el diseño le está fallando a alguien.

Tres especies de pedido irreal:

| Tipo | Qué hacés |
| --- | --- |
| No se puede construir (la capacidad no existe a la confiabilidad que el caso pide) | Decirlo, con la razón, por escrito, y ofrecer la versión más cercana que sí se puede |
| No se debería construir (se puede, pero se aleja del destino que ellos nombraron, o es inseguro) | Argumentar desde *su* destino y *sus* datos, y redirigir a la ruta que sí llega |
| No entra en esa fecha ni con ese presupuesto (la más común) | Negociar alcance, tiempo y plata como tres palancas distintas, y dejar el resultado en el SOW |

El no, en secuencia:

```mermaid
sequenceDiagram
  participant S as Stakeholder
  participant F as FDE
  participant W as SOW
  S->>F: Pedido que se sale del alcance
  F->>S: Lo dice temprano, en términos del destino que ellos nombraron
  F->>S: Ofrece una alternativa esta semana, con change order, o en un tramo siguiente
  F->>W: Lo deja por escrito
  W-->>S: El acuerdo sobrevive la reunión
```

Reglas, igual si el pedido vino del cliente o de tu lado:

- **Temprano.** Un no en la semana dos es scoping. El mismo no en la semana nueve parece una excusa.
- **En términos de su meta.** «Esa ruta no llega al destino que nombraste, y por esto.»
- **Con una alternativa.** Un no sin ruta es un obstáculo, y una empresa lo rodea.
- **Dejarlo en el SOW.** Lo que vive solo en una reunión no sobrevive el próximo cambio de organigrama.

## Agente, worker o no software

Regla corta: elegí la forma **menos autónoma** que llegue al destino del cliente. Toda la sala empuja hacia el agente: el demo, la historia de producto de tu empresa, y también vos, porque el agente es lo interesante de construir y el worker parece rutinario. Nadie menciona la factura posterior: guardrails, evals que el cliente crea, supervisar un sistema que toma decisiones en su ambiente.

```mermaid
flowchart TD
  Q1{"¿Podés dibujar el flowchart?"}
  Q1 -->|"Sí: la ruta se puede enumerar"| Q2{"¿Hace falta un modelo?"}
  Q1 -->|"No: cambia de un modo\nque no podés listar"| Ag["Agente\nsabiendo lo que implica"]
  Q2 -->|"Sí: clasificar, extraer,\nresumir dentro de pasos fijos"| Wk["Worker\nel camino lo fijaste vos"]
  Q2 -->|"No"| Q3{"¿Hace falta software?"}
  Q3 -->|"Sí"| Auto["Automatización sin modelo\nun join, un cron, una regla"]
  Q3 -->|"No"| NoSoft["No software\na veces un acuerdo o un reporte"]
```

Preguntá, en ese orden:

1. ¿La ruta cambia en cada caso de un modo que no podés enumerar? Si podés dibujar el flowchart, construí el flowchart.
2. ¿El modelo hace juicio o transformación adentro de pasos fijos? Eso es worker. Decidir qué hacer después es agente — y solo si la pregunta anterior también apunta ahí.
3. ¿Hace falta un modelo? A veces la respuesta es un *join* y un cron. El cliente firmó por «la IA»; vos les debés el resultado.
4. ¿Hace falta software? A veces el problema es un acuerdo que dos equipos nunca hicieron, o un volumen demasiado bajo para mantener un sistema durante años. Decir «para esto no precisás software» es el movimiento de confianza más fuerte del trabajo, y te cuesta alcance facturable.

Ejemplo: si el camino es «llega un pedido → mirá el estado en el sistema → devolveselo al supervisor», no hace falta un agente que invente la ruta cada vez.

## El clima que no controlás

El deadline suele ser una renovación o un cierre fiscal, no el trabajo real. El presupuesto se fijó en una reunión en la que no estabas. Las promesas te preceden. Lo que sí podés mover está **antes de la firma**, con tu equipo de ventas: que te metan al *deal* a tiempo. El no más barato de todo el trabajo es el que se dice antes de que exista la promesa.

Dos polos que fallan: **sobre-prometer** (el pedido más la presión, menos los riesgos que nadie quiere oír: se paga en el mes tres, cuando los datos son peores) y el **sandbag** (prometer tan poco que el deal se lo lleva quien prometió la luna).

Un alcance honesto se reconoce: destino en palabras del cliente; *done* verificables; riesgos con alguien responsable (la condición de los datos, primero); exclusiones; dependencias con fecha. Se lee menos seguro que el *over-promise*. Es el único que sigue siendo verdad en el mes tres, que es cuando se decide la confianza.

## Cómo usarlo en una entrevista

Es el capítulo de **case study** (los primeros 10 minutos, el SOW, las exclusiones). También de **behavioral** («tell me about a time you pushed back») y de **system design** cuando te piden la forma del sistema o la review de seguridad. En **cliente en inglés**, traducir un mismo diseño a varias voces es el ejercicio.

Frases:

- «The customer doesn't have requirements — they have a demo, a pain, and a budget. Both answers are evidence, not the spec.»
- «The SOW is the spec. Done is a behavior they can verify without me in the room.»
- «What we leave out of scope matters more on paper than what we include. Ambiguity later resolves against us.»
- «I'd push back early, in terms of the destination they named, and I'd attach an alternative — then I'd land it in the SOW.»
- «I'd choose the least autonomous shape that still reaches their destination. If I can draw the flowchart, I shouldn't ship an agent.»

## Cómo llevarlo a tu experiencia

Lo más sólido que podés mostrar es el **discovery**: cómo averiguaste qué hacía falta de verdad mirando el trabajo, y no quedándote con el pedido literal. Si tenés un SOW o un documento de alcance real, usalo; si no, practicá con una consigna inventada (por ejemplo el [SOW de una página](../../practica/case-study/ejercicios/nivel-3/11-sow-una-pagina.md)) y no inventes documentación que no existe.

---

[← Capítulo 2](02-el-deployment-stack.md) · [Material →](../README.md)
