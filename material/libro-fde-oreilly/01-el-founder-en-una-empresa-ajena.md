[Recursos](../README.md) › [Libro FDE](README.md) › **Capítulo 1**

# Capítulo 1 — El fundador en una empresa ajena

Paden Gayle, *The Forward Deployed Engineer*, O'Reilly (versión anticipada). Título original: «The Founder Inside Someone Else's Company» («El fundador dentro de la empresa de otro»).

## En 30 segundos

- Un FDE (*Forward Deployed Engineer*) se hace cargo de un resultado de principio a fin, pero en la casa de otro.
- Te paga tu empresa, pero tu día a día transcurre dentro del cliente. Cuando esos dos lados tiran para lugares distintos, decidís vos.
- El cliente compró una demo, no una lista de requisitos. Tu trabajo empieza por averiguar qué necesita de verdad.
- Hay cinco tareas que se abren y nunca se cierran del todo: averiguar, recortar, construir, poner en marcha y cuidar la relación.
- No es lo mismo que un arquitecto de soluciones (diseña y se va), un ingeniero de IA de la propia empresa (pone sistemas en producción, pero en su casa) o un consultor (deja un informe).

**Idea central:** te hacés cargo del resultado como lo haría el fundador de una empresa: averiguás, recortás, construís, lo ponés en producción y das la cara, pero en un lugar que no controlás. Gayle lo llama *founder's posture* («la postura del fundador»): «full ownership of an outcome on ground you do not own», es decir, hacerte cargo por completo de un resultado en un terreno que no es tuyo (cap. 1).

## En esta página

- [De qué se hace cargo el rol](#de-que-se-hace-cargo-el-rol)
- [El triángulo](#el-triangulo)
- [Las etapas del trabajo con un cliente](#las-etapas-del-trabajo-con-un-cliente)
- [Tres tipos de empresa, la misma estructura](#tres-tipos-de-empresa-la-misma-estructura)
- [El FDE frente a roles parecidos](#el-fde-frente-a-roles-parecidos)
- [Cómo usarlo en una entrevista](#como-usarlo-en-una-entrevista)
- [Cómo llevarlo a tu experiencia](#como-llevarlo-a-tu-experiencia)

## De qué se hace cargo el rol

El título se usa para cosas muy distintas: un ingeniero de preventa que muestra un agente, gente de soporte que viaja, un programador que se sienta cerca del cliente. Para entender el rol no sirve mirar la lista de habilidades. Sirve preguntarse **de qué te hacés cargo**.

El FDE entra al entorno del cliente, averigua qué tiene que existir, lo construye, consigue que lo aprueben los de seguridad, lo pone en producción y responde por si funciona. Ese es el encargo del rol, lo diga o no el aviso.

Un ejemplo cotidiano: te llaman para que, la noche de la inauguración, la cocina de un restaurante ajeno esté sirviendo de verdad. La cocina, el personal y la habilitación sanitaria no son tuyos. El resultado de esa noche, sí.

**El criterio.** Hoy hacer exactamente lo que piden es casi gratis, porque escribir código se abarató. Lo difícil es tener clara la solución que debería existir y defenderla cuando te presionan. Gayle lo llama *taste* («buen gusto» o criterio). Lo que piden al pie de la letra suele ser lo más rápido, pero no siempre es lo correcto. Hay dos errores típicos: llevar la contra por deporte, o ceder enseguida, con tono de experto, apenas te empujan. Lo que te sostiene es el objetivo real del cliente, no lo que pidió esta semana.

Por ejemplo: te piden un cartel de neón enorme. El objetivo que ellos mismos nombraron es «que entre más gente a la tienda». El cartel puede no ser el camino. Decirlo no es pelear: es atarte a lo que ellos quieren lograr.

**Por qué la IA no mató el rol.** Escribir código se abarató, pero el valor quedó en lo que el código no decide: qué construir, qué rechazar, qué hay detrás del pedido, si es seguro usarlo con datos de otro y quién responde cuando falla. Antes, una mala idea moría sola cuando alguien estimaba que llevaba seis meses. Ahora la demo de lo equivocado se ve tan bien como la de lo correcto, así que ese filtro tiene que ser una persona.

Lo que buscan al contratar, en una frase: alguien que sumarías a un equipo fuerte de ingeniería **y** que dejarías solo en una sala con el cliente más importante. Quien maneja bien la sala pero no llega a poner nada en producción queda en evidencia en la segunda semana.

## El triángulo

Te paga tu empresa, la que vende la plataforma o el modelo de IA (en inglés, el *vendor* o proveedor). Pero tu día a día transcurre dentro del cliente. Los tres vértices (tu empleador, el cliente y tu propio criterio) casi siempre están alineados, pero nunca son idénticos. Cuando tiran para lados distintos, tu trabajo es decidir.

El cliente no te contrató a vos. Aun así, su confianza decide si algo sale, y que renueve el contrato es la forma en que tu empleador mide tu trabajo.

Por ejemplo: te paga una constructora, pero trabajás en la casa de otra familia. Si la familia pide una pared que la estructura no puede sostener, alguien tiene que decirlo a tiempo. Ese alguien sos vos.

## Las etapas del trabajo con un cliente

En inglés, todo el trabajo con un cliente, de principio a fin, se llama *engagement*, y Gayle llama *engagement arc* al recorrido de sus etapas. Las etapas se abren en este orden, pero **ninguna se cierra del todo**:

```mermaid
flowchart TD
  Disc["1. Averiguar<br/>qué tiene que existir"] --> Scope["2. Recortar<br/>un alcance que se pueda firmar"]
  Scope --> Build["3. Construir<br/>agentes o procesos a medida"]
  Build --> Dep["4. Poner en marcha<br/>que ande sin vos mirando"]
  Dep --> Rel["5. La relación<br/>empieza antes y dura más"]
  Rel -.->|"ninguna se cierra"| Disc
```

1. **Averiguar** (en inglés, *discovery*). El cliente compró una demo, no una especificación. Lo que necesita está repartido en cabezas que no coinciden y en formas de trabajar que nadie escribió.
2. **Recortar el alcance** (*scope*). Lo que entendiste se convierte en un compromiso por escrito: el SOW (*statement of work*), el documento que firman y que define el trabajo. Se explica en el [capítulo 3](03-discovery-y-scoping.md). El precio y el plazo suelen acordarse antes de conocer del todo cómo funciona el cliente.
3. **Construir** (*build*). Es el centro: software a medida, conectado a los sistemas del cliente.
4. **Poner en marcha** (*deploy*). Que funcione en tu computadora no cuenta. Tiene que entrar en sus sistemas, pasar los controles de seguridad y funcionar cuando no estás mirando. Acá se gana o se pierde la mayoría de los proyectos.
5. **La relación.** No tiene fecha de inicio. La confianza se gana de a poco y se pierde de golpe.

En una misma semana estas etapas se mezclan. Y no existe el momento de pasarle el problema a otro y desentenderte (en inglés, el *handoff*): si algo «alguien debería hacerlo», termina siendo tuyo. Eso no significa hacer todo con tus manos. Significa que lo sostenés hasta que se resuelve.

Por ejemplo: no es «te dejo los planos de la cocina y me voy». Es quedarte hasta que esa cocina sirve, en *su* local, con *su* gente.

## Tres tipos de empresa, la misma estructura

| Tipo de empresa | Con qué trabajás | Qué lado del triángulo se siente primero |
| --- | --- | --- |
| Laboratorios de IA | Los modelos más avanzados, en clientes grandes | Tu empleador: cada contrato también sirve para mostrar la plataforma, y tu nombre queda asociado |
| Empresas de producto | La plataforma de tu empresa, más lo que el producto no cubre | El cliente: compró un resultado, no un prototipo |
| Estilo Palantir clásico, o consultoras | A veces ni siquiera la plataforma es de tu empleador | Tu propio criterio: das la cara por un sistema que nadie del triángulo construyó |

En los tres casos la estructura es la misma: **de qué te hacés cargo**, **de quién es el entorno** y **quién da la cara** (vos).

## El FDE frente a roles parecidos

```mermaid
flowchart TD
  Prob["El cliente tiene un problema"] --> SA["Arquitecto de soluciones"]
  Prob --> Con["Consultor"]
  Prob --> AI["Ingeniero de IA interno"]
  Prob --> FDE["FDE"]
  SA --> SA2["Diseña y cierra la venta;<br/>después pasa a otro cliente"]
  Con --> Con2["Deja un informe o prototipo<br/>y se va antes de producción"]
  AI --> AI2["Pone en producción,<br/>pero en su propia empresa"]
  FDE --> FDE2["Construye en el cliente<br/>y se queda hasta que anda"]
```

| Rol | Qué comparte con el FDE | Dónde se separa |
| --- | --- | --- |
| **Arquitecto de soluciones** (*solutions architect*) | Diseña de cara al cliente: diagramas y demos | Lo miden por la venta y el diseño. Si el sistema se cae al tercer mes, ya está trabajando con otro cliente |
| **Ingeniero de IA interno** (*AI engineer in-house*) | El oficio de poner sistemas en producción | Trabaja con el código de su propia empresa, con contexto acumulado y gente a quien preguntarle. El FDE entra sin nada de eso |
| **Consultor** | El diagnóstico | Entrega un informe o un prototipo y se va antes de que llegue a producción |

En un proyecto real, el cliente va a intentar llevarte hacia cada uno de esos roles: «haceme una presentación en vez de construirlo», «anotalo en la lista de pendientes», «gracias, de acá lo implementa mi equipo». Darte cuenta y no aceptar que te achiquen el rol es parte del trabajo.

**Agente, proceso fijo y el resto.** Un **agente** usa el modelo para decidir el próximo paso mientras está funcionando: el modelo maneja. Un **proceso fijo** (Gayle lo llama *worker*) sigue un camino que vos escribiste, y el modelo es solo una pieza dentro de esos pasos. A veces la respuesta correcta es automatizar sin ningún modelo, o directamente no construir software; eso se ve en el [capítulo 3](03-discovery-y-scoping.md).

La demo responde «¿el modelo puede hacer *este tipo* de cosa?». La puesta en producción responde «¿puede funcionar *acá*?», con los datos, los permisos, la forma de trabajar y la tolerancia a errores de este cliente.

**El terreno es de ellos, el resultado es tuyo** (*their turf, your outcome*). Los datos, los sistemas, la seguridad y el organigrama son del cliente. El resultado, no. Quien se pelea para cambiarles las reglas gasta la confianza. Quien se queda quieto espera un pedido formal que el cliente no sabe armar. El tercer camino es aceptar el entorno como es y sostener el resultado igual. Hacerte cargo sin tener el control: ahí se termina la comparación con el fundador, porque el fundador sí tiene el control.

## Cómo usarlo en una entrevista

Sirve sobre todo en la **llamada con el reclutador** («¿por qué FDE?»), en las **preguntas de comportamiento** (hacerte cargo de principio a fin, sin pasarle el problema a otro) y en la ronda de **cliente en inglés**. En el case study y en diseño de sistemas, usalo para no quedarte en «te dibujo un diagrama y me voy».

Frases para ensayar con un caso tuyo, no para recitar:

- *"I own the outcome end to end — discovery through go-live — on ground I don't control."* («Me hago cargo del resultado de principio a fin, desde averiguar qué hace falta hasta ponerlo en marcha, en un terreno que no controlo.»)
- *"The customer bought a demo, not a spec. My job starts by extracting what they actually need."* («El cliente compró una demo, no una especificación. Mi trabajo empieza por averiguar qué necesita de verdad.»)
- *"I'm not here to reproduce the ask one-to-one. The literal ask is always the fastest path; it isn't always the right one."* («No estoy para copiar el pedido tal cual. El pedido literal siempre es el camino más rápido, pero no siempre el correcto.»)
- *"There's no handoff. If something is blocking the outcome, I stay on it until it closes."* («No le paso el problema a otro. Si algo traba el resultado, me quedo encima hasta que se resuelve.»)
- *"An agent decides its next step at runtime; a worker runs a route I fixed at design time."* («Un agente decide su próximo paso mientras funciona; un proceso fijo sigue un camino que yo definí al diseñarlo.»)

## Cómo llevarlo a tu experiencia

Buscá en tu historia laboral un trabajo en el que te hayas hecho cargo de un resultado en un entorno que no controlabas: el sistema, los datos y las reglas eran del cliente o de otro equipo. Recorré las cinco etapas con ese caso, marcá en cuáles estuviste y contá qué pasó después de que salió a producción. Si no tenés un episodio así, armá uno de práctica y aclará que es inventado. No agregues números ni detalles que no puedas respaldar.

---

[← Índice](README.md) · [Capítulo 2 →](02-el-deployment-stack.md)
