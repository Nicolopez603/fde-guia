[Recursos](../README.md) › [Libro FDE](README.md) › **Capítulo 1**

# Capítulo 1 — El founder en una empresa ajena

Paden Gayle, *The Forward Deployed Engineer*, O'Reilly (early release). Título original: «The Founder Inside Someone Else's Company».

## En 30 segundos

- Un FDE (*Forward Deployed Engineer*) se hace cargo del resultado de punta a punta, pero en la casa de otro.
- Te paga tu empresa. El día a día es adentro del cliente. Cuando esos dos tiran para lados distintos, decidís vos.
- El cliente compró un demo, no una lista de requisitos. Tu trabajo empieza por sacar lo que de verdad necesitan.
- Cinco trabajos se abren y no se cierran del todo: averiguar, recortar, construir, poner en marcha y cuidar la relación.
- No es lo mismo que un *solutions architect* (diseña y se va), un *AI engineer* de una empresa (pone sistemas en producción en su propia casa) o un consultor (deja un informe).

**Idea central:** te hacés cargo del resultado como lo haría un founder: descubrís, recortás, construís, lo ponés en producción y das la cara, pero en un lugar que no controlás. Gayle lo llama *founder's posture*: «full ownership of an outcome on ground you do not own» — te hacés cargo del resultado en un lugar que no es tuyo (cap. 1).

## En esta página

- [Qué posee el rol](#qué-posee-el-rol)
- [El triángulo](#el-triángulo)
- [Las etapas de un engagement](#las-etapas-de-un-engagement)
- [Tres tipos, la misma estructura](#tres-tipos-la-misma-estructura)
- [FDE frente a los vecinos](#fde-frente-a-los-vecinos)
- [Cómo usarlo en una entrevista](#cómo-usarlo-en-una-entrevista)
- [Cómo llevarlo a tu experiencia](#cómo-llevarlo-a-tu-experiencia)

## Qué posee el rol

El título se usa para cosas distintas: un *sales engineer* con un agente, soporte que viaja, un programador sentado cerca del cliente. El recorte útil no es la lista de skills. Es **de qué te hacés cargo**.

El FDE entra al ambiente del cliente, averigua qué tiene que existir, lo construye, lo pasa por seguridad, lo pone en producción y responde si funciona. Eso es el encargo del rol, lo diga o no el aviso.

Ejemplo cotidiano: te llaman para que, el día de la apertura, la cocina de un restaurante ajeno esté sirviendo de verdad. La cocina, el personal y el permiso sanitario no son tuyos. El resultado de esa noche, sí.

**Criterio (*taste*).** Reproducir el pedido ahora es casi gratis. Lo difícil es tener clara la solución que debería existir y defenderla bajo presión. El pedido literal casi siempre es lo más rápido; no siempre es lo correcto. Dos fallas típicas: llevar la contra por deporte, o ceder enseguida —con tono experto— apenas te empujan. El ancla es el destino real del cliente, no lo que pidieron esta semana.

Ejemplo: te piden un letrero de neón enorme. El destino que ellos nombraron es «que entre más gente a la tienda». El letrero puede no ser el camino. Decirlo no es pelear: es anclarte a lo que ellos quieren que sea verdad.

**Por qué la IA no mató el rol.** Escribir código se abarató. El valor quedó en lo que el código no decide: qué construir, qué rechazar, qué hay debajo del pedido, si es seguro contra datos ajenos, quién responde cuando falla. Una idea mala ya no muere en una estimación de seis meses. El demo de lo equivocado se ve tan bien como el de lo correcto. Ese filtro ahora es una persona.

La vara de contratación, en una frase: alguien que entrarías a un equipo de ingeniería fuerte **y** que pondrías solo en una sala con el cliente más importante. Quien lleva la sala pero no llega a producción se descubre en la segunda semana.

## El triángulo

Te paga el *vendor* (tu empresa: la de IA o la plataforma). El día a día es adentro del cliente. Los tres vértices —empleador, cliente, tu juicio— casi siempre están alineados y nunca son idénticos. Cuando tiran para lados distintos, el trabajo es decidir.

El cliente no te contrató. Igual, su confianza decide si algo sale, y su renovación es cómo te mide tu empleador.

Ejemplo: te paga una constructora, pero trabajás en la casa de otra familia. Si la familia pide una pared que la constructora no puede sostener, alguien tiene que decirlo a tiempo. Ese alguien sos vos.

## Las etapas de un engagement

Un *engagement* es el trabajo con un cliente, de punta a punta. Gayle lo recorre como *engagement arc*: las etapas se abren en este orden. **Ninguna se cierra del todo:**

```mermaid
flowchart TD
  Disc["1. Discovery\nAveriguá qué tiene que existir"] --> Scope["2. Alcance\nUn compromiso que puedan firmar"]
  Scope --> Build["3. Build\nAgentes o workers a medida"]
  Build --> Dep["4. Deploy\nQue corra en su ambiente,\ncuando vos no estás"]
  Dep --> Rel["5. Relación\nEmpieza antes y dura más\nque el proyecto"]
  Rel -.->|"ninguno se cierra"| Disc
```

1. **Discovery.** El cliente compró un demo, no una spec. Lo que necesitan está en cabezas que no coinciden y en flujos que nadie escribió.
2. **Alcance (*scope*).** Esa comprensión se vuelve un compromiso por escrito (el SOW: el documento de trabajo que firman; se desarrolla en el [capítulo 3](03-discovery-y-scoping.md)). El número y el plazo suelen acordarse antes de conocer del todo el ambiente.
3. **Build.** El centro: software a medida, contra sus sistemas.
4. **Deploy.** Que funcione en tu laptop no cuenta. Hay que entrar a sus paredes, pasar seguridad y que corra cuando no estás mirando. Acá se gana o se pierde la mayoría de los engagements.
5. **La relación.** No tiene fecha de inicio. Se gana de a poco y se gasta de a mucho.

En una semana se intercalan. No hay *handoff*: no le pasás el problema a otro y te desentendés. «Alguien debería» termina en vos. No significa hacerlo todo con tus manos. Significa que lo sostenés hasta que cierra.

Ejemplo: no es «te dejo los planos de la cocina y me voy». Es quedarte hasta que esa cocina sirve, en *su* local, con *su* gente.

## Tres tipos, la misma estructura

| Tipo | Dónde | Qué se siente primero |
| --- | --- | --- |
| Labs de IA | Sobre modelos de frontera, en clientes grandes | El vértice del empleador: el deal también demuestra la plataforma, con tu nombre |
| Empresas de producto | La plataforma de tu compañía más lo que el producto no cubre | El vértice del cliente: compraron un resultado, no un prototipo |
| Estilo Palantir clásico (consultoras) | A veces la plataforma ni es de tu empleador | Tu propio vértice: das la cara por un sistema que nadie del triángulo construyó |

En los tres, la estructura es la misma: **de qué te hacés cargo**, **de quién es el ambiente** y **quién da la cara** (vos).

## FDE frente a los vecinos

```mermaid
flowchart TD
  Prob["El cliente tiene un problema"] --> SA["Solutions architect"]
  Prob --> Con["Consultant"]
  Prob --> AI["AI engineer in-house"]
  Prob --> FDE["FDE"]
  SA --> SA2["Diseña y cierra el deal.\nSi se cae al mes 3, ya está en otra cuenta"]
  Con --> Con2["Deja un documento o un prototipo\ny se va antes de producción"]
  AI --> AI2["Lo pone en producción,\npero en el código\nde su propia empresa"]
  FDE --> FDE2["Entra al ambiente del cliente,\nconstruye y se queda\nhasta que funciona ahí"]
```

| Rol | Qué comparte con el FDE | Dónde se corta |
| --- | --- | --- |
| **Solutions architect** | Diseño de cara al cliente, diagrama, demo | Se mide en el deal y en el diseño. Cuando el sistema se cae al mes tres, ya está en otra cuenta |
| **AI engineer in-house** | El oficio de poner sistemas en producción | Trabaja en un código propio, con contexto acumulado y a quién preguntarle. El FDE entra sin eso |
| **Consultant** | El diagnóstico | Entrega un documento o un prototipo y se va antes de producción |

En un engagement de verdad, el cliente va a intentar achicarte a cada uno de esos vecinos: un deck en vez de un build, un backlog que no es el engagement, «gracias, lo implementa mi equipo». Notarlo y no aceptar que te achiquen el rol es parte del trabajo.

**Agente, worker y el resto.** Un **agente** usa el modelo para decidir el próximo paso mientras corre: el modelo es el conductor. Un **worker** tiene un camino fijo; el modelo es un componente adentro de pasos que vos escribiste. A veces la respuesta correcta es automatización sin modelo, o no construir software: eso está en el [capítulo 3](03-discovery-y-scoping.md).

El demo pregunta: «¿puede el modelo hacer *esta clase* de cosa?». El deployment pregunta: «¿puede correr *acá*?» — su modelo de datos, sus permisos, su flujo, su tolerancia al fallo.

**Es su ambiente, el resultado es tuyo.** (*Their turf, your outcome.*) Datos, sistemas, seguridad, organigrama: son del cliente. El resultado, no. Quien pelea por cambiarles el piso gasta la confianza. Quien se pone pasivo espera un ticket que el cliente no puede armar. El tercer camino: aceptar el ambiente como es y sostener el resultado igual. Hacerte cargo sin tener el control: ahí se corta la analogía con el founder (el founder sí tiene el control).

## Cómo usarlo en una entrevista

Sirve sobre todo en **recruiter / Why FDE**, **behavioral** (hacerte cargo de punta a punta, no hay *handoff*) y **cliente en inglés**. En case y system design, usalo para no achicarte a «te armo un diagrama y me voy».

Frases (ensayalas con un caso tuyo, no como recitado):

- «I own the outcome end to end — discovery through go-live — on ground I don't control.»
- «The customer bought a demo, not a spec. My job starts by extracting what they actually need.»
- «I'm not here to reproduce the ask one-to-one. The literal ask is always the fastest path; it isn't always the right one.»
- «There's no handoff. If something is blocking the outcome, I stay on it until it closes.»
- «An agent decides its próximo paso at runtime; a worker runs a route I fixed at design time.»

## Cómo llevarlo a tu experiencia

Buscá en tu historial un trabajo donde te hayas hecho cargo de un resultado en un ambiente que no controlabas (el sistema, los datos y las reglas eran del cliente o de otro equipo). Recorré las etapas del *engagement* con ese caso y marcá en cuáles estuviste vos, y qué pasó después de salir a producción. Si no tenés un episodio así, armá uno de práctica y decí que es inventado. No agregues cifras ni detalles que no puedas respaldar.

---

[← Índice](README.md) · [Capítulo 2 →](02-el-deployment-stack.md)
