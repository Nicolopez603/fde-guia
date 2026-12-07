[Recursos](../README.md) › [Libro FDE](README.md) › **Capítulo 3**

# Capítulo 3 — Averiguar y recortar el alcance

Paden Gayle, *The Forward Deployed Engineer*, O'Reilly (versión anticipada). Título original: «Technical Discovery and Scoping: Writing the Spec for a Customer Who Cannot» («Relevamiento técnico y alcance: escribir la especificación para un cliente que no puede»).

## En 30 segundos

- El cliente no te esconde los requisitos: **no los tiene**. Tiene una demo que le gustó, un problema que le duele y un presupuesto. Lo que te diga sirve como pista, pero no es la especificación.
- El SOW (*statement of work*, el documento de alcance que firman) **es** la especificación. Ahí van la definición de «terminado» que se pueda comprobar, lo que queda afuera y lo que el cliente tiene que aportar, con fechas.
- Antes de programar, conseguí la aprobación técnica con una **propuesta de una página**: qué corre dónde, qué datos salen, con qué permisos y qué pasa si algo falla.
- Cuando tengas que decir que no, hacelo temprano, apoyándote en el objetivo que el cliente mismo nombró, con una alternativa, y dejalo por escrito.
- Elegí la solución **menos autónoma** que alcance: un agente, un proceso fijo, una automatización sin modelo o directamente nada de software.

**Idea central:** averiguá lo que el cliente necesita cuando no puede decírtelo, dejalo firmado de una forma que aguante hasta el tercer mes, y recién ahí construí. Eso incluye la opción de no construir nada.

## En esta página

- [Averiguar: mirá cómo trabajan](#averiguar-mira-como-trabajan)
- [El documento de alcance es la especificación](#el-documento-de-alcance-es-la-especificacion)
- [La propuesta de una página](#la-propuesta-de-una-pagina)
- [Cómo decir que no](#como-decir-que-no)
- [Agente, proceso fijo o nada de software](#agente-proceso-fijo-o-nada-de-software)
- [Lo que no controlás](#lo-que-no-controlas)
- [Cómo usarlo en una entrevista](#como-usarlo-en-una-entrevista)
- [Cómo llevarlo a tu experiencia](#como-llevarlo-a-tu-experiencia)

## Averiguar: mirá cómo trabajan

En un producto propio, una especificación que se desvía te cuesta un par de semanas. Con un cliente, compromete plata, plazos y confianza.

Si preguntás «¿qué quieren?», te van a contestar con la demo o con lo que dijo su jefe en la reunión de presupuesto. Las dos cosas sirven, pero ninguna es la especificación.

Averiguar (en inglés, *discovery*) no es la «parte blanda» antes de lo importante. Es reconstruir un sistema que nadie documentó: personas que piensan distinto, formas de trabajar que nadie eligió a propósito y la distancia entre lo que se dice en una reunión y lo que se hace en el escritorio. Si no hay alguien técnico en esa reunión, lo único que se junta son deseos.

Lista corta:

- **Preguntá primero por el objetivo.** «Cuando esto esté listo, ¿qué querés que sea cierto en tu negocio?» Todo lo que venga después se compara con esa respuesta.
- **Mirá cómo trabajan, no te quedes con preguntar.** La reunión te da la versión del organigrama. Sentarte al lado de alguien y ver cada clic te muestra los pasos que la reunión se salteó.
- **Buscá los «parches».** La planilla que alguien actualiza a mano, el archivo que exportan los viernes, el tablero paralelo que armaron porque el oficial no sirve. Un atajo que se usa hace años (en inglés, *workaround*) no se mantiene por gusto, y suele estar en manos de alguien que no decidió contratarte.
- **Desarmá el pedido.** «Queremos un chatbot», «que funcione como un agente» o «lo de la demo» son soluciones ya armadas. Preguntá quién lo usaría, para responder qué y en lugar de hacer qué cosa hoy.
- **Cruzá las versiones.** Nadie tiene la verdad completa: varias personas tienen pedazos que se contradicen, y cada una está muy segura. La especificación es lo que sobrevive a ese cruce.

Un ejemplo cotidiano: en la reunión dicen «actualizamos el stock una vez por semana». En el escritorio ves tres chats de WhatsApp, la planilla de un supervisor y un archivo que exportan los viernes. Ese escritorio es la especificación real.

## El documento de alcance es la especificación

«The statement of work, the SOW, is the spec» (Gayle, cap. 3): el documento de alcance es la especificación del trabajo. No es un trámite del área comercial. Es el único lugar donde lo que averiguaste queda por escrito, acordado y protegido de todo lo que va a pasar durante el proyecto. Lo firma el cliente, pero lo escribís vos, y también para vos: cada cláusula es una decisión sobre tus próximos meses.

El SOW **no es el contrato**. El contrato marco (MSA, *master service agreement*) cubre lo legal: responsabilidades, pagos y propiedad intelectual. El SOW, que cuelga de ese contrato, cubre el trabajo: qué se entrega, cuándo se considera terminado, qué queda afuera, qué depende del cliente y cómo se manejan los cambios. Casi todas las peleas del tercer mes son peleas sobre el SOW.

```mermaid
flowchart LR
  Disc["Averiguar<br/>mirando el trabajo"] --> Alc["Alcance<br/>un SOW firmable"]
  Alc --> Prueba["Propuesta de una página<br/>antes de programar"]
  Prueba --> Build["Construir"]
```

**Un «terminado» que aguante** se escribe como algo que el cliente puede comprobar solo. No sirven los hitos internos («el sistema de búsqueda está completo») ni los resultados que no dependen de vos («mejora la calidad», «el equipo ahorra tiempo»). Nombrá a una persona por su rol, una acción y un resultado que se pueda ver, y qué hace el sistema cuando no sabe la respuesta. Si no lo pueden comprobar sin vos en la sala, no va.

| Queda flojo | Se puede comprobar |
| --- | --- |
| «El sistema de búsqueda está completo» | La responsable de soporte hace un tipo definido de pregunta y recibe una respuesta sacada de las fuentes acordadas |
| «Mejora la calidad de las respuestas» | Sobre un conjunto acordado de 50 preguntas reales, quien usa el sistema todos los días dice que las respuestas están bien |
| «El equipo ahorra tiempo» | El archivo de los viernes, que hoy lleva cuatro horas a mano, se genera solo y está en la carpeta compartida a las nueve |
| «Maneja bien los casos raros» | Si ninguna fuente tiene la respuesta, el sistema lo dice y deriva a una persona con nombre, en lugar de adivinar |

**Lo que queda afuera protege más que lo que entra.** Lo que no se nombra se discute después, y la duda siempre se resuelve en tu contra. Escribilo.

**Lo que tiene que aportar el cliente, con fechas.** Acceso a los sistemas, horas de las dos personas que entienden el sistema viejo y un estado mínimo de los datos. Y qué pasa con el calendario si eso se atrasa, porque se va a atrasar. Si los datos no llegan en el estado acordado, el alcance se vuelve a negociar; no se absorbe en silencio.

Escribilo **con las palabras del cliente**. Quien firma no va a leer tu código. Si firman rápido, la etapa de averiguar funcionó. Si dudan, encontraste el malentendido cuando todavía no costaba nada.

Por ejemplo: no es «le renovamos la casa». Es «la cocina queda lista para usar el viernes a las 18, el baño no se toca y ustedes nos dejan entrar el martes». Eso se puede firmar.

**Un consejo.** Escribí de antemano, con el vocabulario del cliente, una respuesta para cuando llegue un pedido nuevo: que lo reconozca, recuerde lo que dice el SOW, ofrezca una orden de cambio (*change order*, el trámite para sumar trabajo con su costo) y vuelva al trabajo en curso. La vas a necesitar un sábado a la noche, por Slack, y si no la tenés escrita, la vas a escribir mal.

## La propuesta de una página

El SOW firmado te asegura el *proyecto*, pero no el acceso a los *sistemas*. Las personas que operan esos sistemas no estuvieron en la firma; cuando algo se rompe, la alarma les suena a ellas, y lo primero que le dicen a un software nuevo es que no. Desde su lugar, esa reacción es la correcta. El sí se consigue con un diseño pensado para quien puede vetarlo, y **antes** de construir.

Son cinco partes, en el orden en que las pregunta quien revisa:

1. **Diagrama de arquitectura:** qué corre dónde, qué se comunica con qué y qué entra y sale de los sistemas del cliente. No el detalle interno de tu código.
2. **Recorrido de los datos:** qué sale del perímetro del cliente, qué texto le llega al modelo, qué se guarda, dónde y por cuánto tiempo. En un proyecto con IA, es lo que más se revisa.
3. **Identidad y permisos:** con qué usuario corre el sistema, a qué puede acceder y por qué cada permiso es el mínimo que sirve.
4. **Qué pasa cuando falla:** cuál es el peor daño posible, qué lo limita y cómo se recupera.
5. **Conexiones y carga:** qué APIs del cliente usás, con qué frecuencia y qué les pasa a *sus* sistemas si el tuyo se porta mal.

Con eso, una revisión de semanas se convierte en una confirmación. Es el momento más barato de todo el proyecto para equivocarte. Y es el comienzo de la entrega final, porque el sistema se queda y vos no.

**Ajustá el nivel de detalle a la empresa.** Una empresa de 50 personas recibe una página; un expediente al estilo de un banco te haría parecer pura burocracia. Un banco recibe el juego completo, *en su propio formato*. Si hay un comité de arquitectura o un cuestionario de seguridad, mandá el juego completo **antes** de la primera reunión de revisión.

Por ejemplo: antes de romper una pared, una hoja que diga «el agua va por acá, la luz por allá, y si revienta un caño se cierra esta llave». No el plano de cada tornillo.

## Cómo decir que no

En la reunión de arranque del proyecto hay varios intereses válidos que se contradicen: el de quien paga, el de quien usa el sistema todos los días, el de seguridad, el de los usuarios y el de tu «padrino» adentro del cliente (en inglés, *champion*: la persona que te abrió la puerta y cuyo prestigio interno ahora depende de tu resultado). El padrino le vendió una idea a *su* empresa, pero sus compañeros no la eligieron. Tu trabajo empieza donde terminó el suyo: convencer a los que no eligieron esa idea, y recortarla donde se prometió de más.

No construyas para el que habla más fuerte. Contá **un mismo diseño** en los términos que mide cada uno: horas y errores para quien paga; qué parte de su trabajo no cambia, para quien lo usa todos los días; los límites del sistema y el registro de auditoría, para seguridad; qué problema desaparece en la primera semana, para los usuarios. Si no podés contar el diseño con honestidad en todos esos términos, el problema casi nunca son las palabras: el diseño le está fallando a alguien.

Hay tres tipos de pedido que no se pueden cumplir:

| Tipo | Qué hacer |
| --- | --- |
| No se puede construir: la tecnología no llega a la confiabilidad que el caso necesita | Decirlo con la razón y por escrito, y ofrecer la versión más cercana que sí se puede |
| No se debería construir: se puede, pero aleja al cliente de su objetivo o es inseguro | Argumentar desde *su* objetivo y *sus* datos, y proponer el camino que sí llega |
| No entra en ese plazo ni en ese presupuesto (el caso más común) | Negociar alcance, tiempo y plata como tres cosas separadas, y dejar el acuerdo en el SOW |

Cómo se dice que no, paso a paso:

```mermaid
sequenceDiagram
  participant S as Cliente
  participant F as FDE
  participant W as SOW
  S->>F: Pide algo fuera del alcance
  F->>S: Lo dice temprano, atado a su objetivo
  F->>S: Ofrece una alternativa
  F->>W: Lo deja por escrito
  W-->>S: El acuerdo sobrevive a la reunión
```

Las reglas valen tanto si el pedido viene del cliente como si viene de tu propia empresa:

- **Temprano.** Un no en la segunda semana es parte de definir el alcance. El mismo no en la novena parece una excusa.
- **Atado a su objetivo.** «Ese camino no llega a lo que nombraste como objetivo, y te explico por qué.»
- **Con una alternativa:** hacerlo esta semana con una orden de cambio, o dejarlo para una etapa siguiente. Un no sin otro camino es un obstáculo, y la empresa lo va a esquivar.
- **Por escrito en el SOW.** Lo que solo se dijo en una reunión no sobrevive al próximo cambio de organigrama.

## Agente, proceso fijo o nada de software

La regla corta: elegí la forma **menos autónoma** que llegue al objetivo del cliente. Todo en la sala empuja hacia el agente: la demo, el discurso de producto de tu empresa y también vos, porque el agente es lo interesante de construir y el proceso fijo parece rutinario. Nadie menciona lo que viene después: los controles para que no haga daño, las evaluaciones que el cliente tiene que mantener y supervisar un sistema que toma decisiones dentro de su empresa.

```mermaid
flowchart TD
  Q1{"¿Podés dibujar<br/>el camino paso a paso?"}
  Q1 -->|"Sí"| Q2{"¿Hace falta un modelo?"}
  Q1 -->|"No: cambia de formas<br/>que no podés listar"| Ag["Agente, sabiendo<br/>lo que implica"]
  Q2 -->|"Sí: para clasificar,<br/>extraer o resumir"| Wk["Proceso fijo<br/>con el modelo adentro"]
  Q2 -->|"No"| Q3{"¿Hace falta software?"}
  Q3 -->|"Sí"| Auto["Automatización<br/>sin modelo"]
  Q3 -->|"No"| NoSoft["Nada de software:<br/>un acuerdo o un reporte"]
```

Preguntate, en este orden:

1. **¿El camino cambia en cada caso de formas que no podés listar?** Si podés dibujar el diagrama de pasos, construí ese diagrama.
2. **¿El modelo solo opina o transforma algo dentro de pasos fijos?** Eso es un proceso fijo (Gayle lo llama *worker*). Si el modelo decide qué hacer después, es un agente, y solo si la pregunta anterior también te llevó ahí.
3. **¿Hace falta un modelo?** A veces alcanza con cruzar dos tablas y programar una tarea que corra sola cada noche. El cliente firmó pensando en «la IA», pero lo que le debés es el resultado.
4. **¿Hace falta software?** A veces el problema es un acuerdo que dos equipos nunca hicieron, o un volumen tan bajo que no justifica mantener un sistema durante años. Decir «para esto no necesitás software» es lo que más confianza genera en este trabajo, aunque te haga perder trabajo para facturar.

Por ejemplo: si el camino es «llega un pedido, se mira su estado en el sistema y se le avisa al supervisor», no hace falta un agente que invente el camino cada vez.

## Lo que no controlás

El plazo suele venir de una renovación de contrato o de un cierre contable, no del trabajo real. El presupuesto se definió en una reunión en la que no estabas. Las promesas llegaron antes que vos. Lo que sí podés mover está **antes de la firma**, con tu equipo de ventas: pedir que te sumen a la negociación a tiempo. El no más barato de todo el trabajo es el que se dice antes de que exista la promesa.

Hay dos extremos que fallan. **Prometer de más:** sumar el pedido y la presión, y dejar afuera los riesgos que nadie quiere escuchar; se paga en el tercer mes, cuando los datos resultan peores de lo esperado. **Prometer de menos** (en inglés, *sandbagging*): prometer tan poco que el contrato se lo lleva otro que prometió la luna.

Un alcance honesto se reconoce porque tiene el objetivo en palabras del cliente, definiciones de «terminado» que se pueden comprobar, riesgos con un responsable (empezando por el estado de los datos), lo que queda afuera y lo que depende del cliente, con fechas. Suena menos seguro que una promesa exagerada, pero es el único que sigue siendo cierto en el tercer mes, que es cuando se decide la confianza.

## Cómo usarlo en una entrevista

Es el capítulo del **case study**: los primeros 10 minutos de preguntas, el documento de alcance y lo que queda afuera. También sirve para las **preguntas de comportamiento** (*"tell me about a time you pushed back"*, «contame de una vez que le dijiste que no a alguien») y para **diseño de sistemas**, cuando te piden la forma del sistema o cómo pasaría la revisión de seguridad. En **cliente en inglés**, contar un mismo diseño en los términos de cada persona es justamente el ejercicio.

Frases:

- *"The customer doesn't have requirements — they have a demo, a pain, and a budget. Both answers are evidence, not the spec."* («El cliente no tiene requisitos: tiene una demo, un problema y un presupuesto. Lo que dice es una pista, no la especificación.»)
- *"The SOW is the spec. Done is a behavior they can verify without me in the room."* («El documento de alcance es la especificación. Terminado es algo que pueden comprobar sin mí en la sala.»)
- *"What we leave out of scope matters more on paper than what we include. Ambiguity later resolves against us."* («Por escrito, lo que dejamos afuera importa más que lo que incluimos. Después, la duda se resuelve en nuestra contra.»)
- *"I'd push back early, in terms of the destination they named, and I'd attach an alternative — then I'd land it in the SOW."* («Diría que no temprano, atado al objetivo que ellos nombraron, con una alternativa, y lo dejaría en el documento de alcance.»)
- *"I'd choose the least autonomous shape that still reaches their destination. If I can draw the flowchart, I shouldn't ship an agent."* («Elegiría la forma menos autónoma que igual llegue a su objetivo. Si puedo dibujar el diagrama de pasos, no debería entregar un agente.»)

## Cómo llevarlo a tu experiencia

Lo más sólido que podés mostrar es cómo **averiguaste** qué hacía falta de verdad mirando cómo trabajaba la gente, en vez de quedarte con el pedido literal. Si tenés un documento de alcance real, usalo; si no, practicá con un ejercicio inventado (por ejemplo, el [documento de alcance de una página](../../practica/case-study/ejercicios/nivel-3/11-sow-una-pagina.md)) y no inventes documentos que no existen.

---

[← Capítulo 2](02-el-deployment-stack.md) · [Material →](../README.md)
