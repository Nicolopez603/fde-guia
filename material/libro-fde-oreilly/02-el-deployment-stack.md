[Material](../README.md) › [Libro FDE](README.md) › **Capítulo 2**

# Capítulo 2 — El deployment stack

Paden Gayle, *The Forward Deployed Engineer*, O'Reilly (early release). Título original: «The Deployment Stack».

## En 30 segundos

- El *deployment stack* es lo que corrés en la casa del cliente, no el stack que elegirías en tu empresa.
- Todo sistema con un modelo se arma con cuatro cajas (el *working set*): modelo, acciones, conocimiento y *runtime* (dónde corre de verdad).
- El modelo no es un motor común: no da siempre lo mismo, tiene una mochila limitada, se cobra por uso y se equivoca con cara de seguro.
- Costo, *latency* (cuánto tarda) y confiabilidad son números del cliente. Medí antes de bajar de modelo.
- Preferí lo que ya tienen aprobado, aunque sea tosco, antes que un vendor nuevo que se queda meses en compras.

**Idea central:** no empieces por cambiar el modelo. Entendé qué está corriendo, medí qué mueve la factura, y diseñá para el ambiente del cliente.

## En esta página

- [Las cuatro cajas](#las-cuatro-cajas)
- [Propiedades del modelo que cambian el diseño](#propiedades-del-modelo-que-cambian-el-diseño)
- [Costo, latencia y confiabilidad](#costo-latencia-y-confiabilidad)
- [Lo que ya corren y lo que permiten](#lo-que-ya-corren-y-lo-que-permiten)
- [Optimizar cuando la factura no está a tu nombre](#optimizar-cuando-la-factura-no-está-a-tu-nombre)
- [Caso de estudio: la factura](#caso-de-estudio-la-factura)
- [Cómo usarlo en una entrevista](#cómo-usarlo-en-una-entrevista)
- [Cómo llevarlo a tu experiencia](#cómo-llevarlo-a-tu-experiencia)

## Las cuatro cajas

Un *stack* de producto lo elige tu equipo. Un **deployment stack** es lo que corrés adentro del cliente, y elegís mucho menos. Tiene dos mitades: **cuatro funciones que no envejecen** (el *working set*: el juego de piezas con el que el sistema trabaja) y **restricciones que heredás**. Los nombres de productos van a cambiar. Estas cajas, no.

```mermaid
flowchart TD
  Mod["Modelo\nla capacidad de razonar"] --> Sis["El sistema, corriendo\nen el ambiente del cliente"]
  Acc["Acciones\ntoca sus sistemas"] --> Sis
  Con["Conocimiento\nla información justa del cliente"] --> Sis
  Run["Runtime\ndónde corre de verdad"] --> Sis
```

| Caja | Qué es | Qué no olvidar |
| --- | --- | --- |
| **Modelo** | La capacidad de razonar, por API | Es un servicio de afuera *metered*: te cobran por cada llamado; cuesta, tarda y puede fallar. Fijá la versión. Un upgrade «mejor en general» se prueba otra vez con **datos del cliente**. |
| **Acciones** | Cómo una intención se vuelve un llamado a *sus* sistemas, con *sus* permisos | Acá el modelo toca cosas que se pueden romper. Es donde se concentra la review de seguridad. |
| **Conocimiento** | Cómo llega al modelo la información justa del cliente (sus productos, sus siglas internas, sus documentos) | Esta caja no puede ser mejor que los datos que le das. Primero es un problema de gobierno (quién puede ver qué), después de búsqueda. |
| **Runtime** | Dónde corre el código: colas, secretos, logs, reinicios | Nadie lo menciona porque no es nuevo. Es lo primero que mira operations para decidir si tu sistema forma parte de su operación o está colgado ahí, de prestado. |

Ejemplo cotidiano: pensalo como una cocina ajena. El modelo es quien cocina. Las acciones son las manos que abren *su* heladera. El conocimiento es el recetario y las siglas de *su* menú. El runtime es esa cocina de verdad: si el gas no es el tuyo, el plato no sale.

Tres preguntas para cualquier herramienta que te ofrezcan:

1. ¿Qué cajas dice llenar? Casi todas reclaman más de una y destacan en una.
2. ¿Qué le pide al ambiente? Acceso a datos, red, credenciales nuevas: eso es lo que va a cotizar seguridad.
3. ¿Quién lo mantiene cuando vos te vas? Una caja llena con algo que el cliente no puede operar se vacía sola.

## Propiedades del modelo que cambian el diseño

Entendé una propiedad del modelo **solo si te cambia una decisión**. No hace falta saber cómo se entrenó ni el ranking de la semana para ponerlo en producción con cuidado.

```mermaid
flowchart LR
  P1["No determinismo"] --> D1["Validá la salida en código\nantes de que la use otro paso"]
  P2["Ventana de contexto"] --> D2["Ensamblá solo lo que hace falta.\nNo reenvíes la historia entera"]
  P3["Metered billing\nse cobra por cada uso"] --> D3["El costo se fija en el diseño\ny se ve en la factura después"]
  P4["Fluent failure\nfalla con cara de seguro"] --> D4["Cruzá contra la fuente oficial\ny derivá lo que no cierra"]
```

| Propiedad | En criollo | Qué implica en el diseño |
| --- | --- | --- |
| **No determinismo** | La misma pregunta no da siempre la misma respuesta | Validá la salida en código antes de que la consuma el paso de abajo. Los reintentos necesitan una regla: cuál respuesta gana. |
| **Ventana de contexto** | La mochila del modelo: cuánto texto ve de una vez | El ensamblado de contexto es un subsistema de verdad. Si reenviás la transcripción entera, en unas semanas suben costo y latencia, y la calidad se pudre. |
| **Metered billing** | Te cobran por cada uso, como un taxímetro: cada pedazo de texto son *tokens* | Tres decisiones: cuánto contexto lleva cada llamado, cuán larga puede ser la salida, cuántos llamados hay por cada trabajo de verdad (un ticket, un registro). |
| **Fluent failure** | «Models fail fluently» (Gayle, cap. 2) — el modelo se equivoca con la misma seguridad y el mismo formato que cuando acierta | Pedirle «qué tan seguro estás» no alcanza: esa certeza también es texto generado. Cruzá contra la fuente oficial (*source of record*: el sistema que el cliente considera la verdad) y derivá a un humano lo que no pasa el chequeo. Evaluá con **datos del cliente**, no con un ranking público. |

Ejemplo: un mozo que te dice, muy seguro, «su pedido está listo», y te trajo el plato de la mesa de al lado. No hubo una alarma. Por eso no alcanza con confiar en el tono.

Las fallas se concentran donde el input menos se parece a lo que el modelo vio: jerga privada, un PDF con un sello arriba del total, un formato raro.

## Costo, latencia y confiabilidad

Los tres números son del cliente: la factura, los segundos de *sus* usuarios, el incidente en *su* día laboral. Vos hacés el trade-off y te hacés cargo.

- **Costo.** Armá un modelo simple **antes** de que te lo pidan (suelen pedirlo en el mes dos, después de la primera factura): costo por cada trabajo de verdad (un ticket, un registro), una previsión a su volumen, y qué decisiones mueven el número. Entregarlo sin que te lo pidan convierte la sospecha en una restricción compartida.
- **Latencia.** No es un solo número. Importa donde hay un humano esperando. Esas rutas se ingenieran fino. Lo que puede ir de noche puede ser lento. Mover trabajo de la primera categoría a la segunda suele ser la mejor decisión disponible.
- **Confiabilidad.** Ahora tu cadena incluye un servicio de afuera, apilado sobre los sistemas del cliente. Los dos van a tener un mal día. La pregunta es si el sistema **se degrada de forma legible**: colas, un comportamiento definido cuando el modelo no está, y una ruta humana que mantenga la operación. Eso se elige meses antes, no en el medio del incidente.

Publicá esos números por escrito, en el diseño y en el SOW (ver [capítulo 3](03-discovery-y-scoping.md)), antes de que alguno argumente por vos.

## Lo que ya corren y lo que permiten

Un vendor nuevo (un proveedor de afuera) son meses: compras (*procurement*), seguridad, legal. Algo ya aprobado, aunque sea tosco, puede estar en uso en días. En este orden:

1. Usá lo que existe, aunque no lo elegirías.
2. Extendé algo ya aprobado antes de introducir nada nuevo.
3. Si no queda otra, introducí lo más chico y reemplazable.

A veces lo restringido es el **modelo** (lista aprobada, o qué datos pueden ir a qué proveedor). Y el producto de *tu* empresa puede ser el vendor nuevo: un calendario que ignore eso es ficción con una firma.

Donde tu mapa está flaco —casi todo en el mes uno— preferí lo reversible: un conector que se pueda cambiar, un rollout de diez registros antes de diez mil. Logueá los dos lados de cada llamado que cruza la frontera. Esa visibilidad es barata en el diseño e imposible de comprar en el incidente.

Ejemplo: en una casa ajena, no instales una cocina nueva si ya hay una que prende. Primero cociná con lo que hay. Si falta un horno, pedí el más chico que todavía sirva.

## Optimizar cuando la factura no está a tu nombre

Primero **medir**: qué número duele, de quién es, qué paso lo mueve. Después, cuatro palancas (cuatro formas de actuar sobre el costo), de menor a mayor complejidad:

```mermaid
flowchart TD
  Med["Primero: medí qué paso\nmueve la factura"] --> Filt["1. Filtrá antes del modelo\nregla, match exacto, duplicado"]
  Filt --> Reu["2. Reusá el contexto fijo\ninstrucciones y esquemas iguales adelante"]
  Reu --> Tok["3. Gastá menos tokens\nsolo el texto que hace falta"]
  Tok --> RS["4. Right-size\najustá el tamaño del modelo"]
  RS --> Para["Pará cuando el ahorro deja de ser real.\nCada palanca la hereda el cliente"]
```

1. **Filtrar antes del modelo.** Mucho volumen no necesita modelo: un match exacto, una regla, un duplicado. Suele ser la ganancia más grande, con menos complejidad.
2. **Reusar el contexto fijo.** Instrucciones, esquemas, ejemplos estables: dejá ese prefijo idéntico, al frente, para que el proveedor pueda reutilizarlo.
3. **Gastar menos tokens.** Si el consumidor es código, pedí salida estructurada. Que la búsqueda pase los párrafos que hacen falta, no el documento entero. Resumí estado; no reenvíes la historia.
4. **Right-size** (ajustá el tamaño del modelo). El paso más difícil puede pedir el modelo más capaz. Clasificar, ruteo y extracción rutinaria, a menudo no. Esta palanca va al final: suma una capa de decisión.

Pará cuando el ahorro deja de ser real. Cada palanca es complejidad que el cliente hereda cuando te vas.

## Caso de estudio: la factura

Hacia el mes dos de un engagement, el *workload* de enrichment (un trabajo que enriquece registros de noche, y también atiende una ruta con gente esperando) había encarecido la factura. Finanzas la notó. El lead de ingeniería empujó a bajar de modelo en todo el pipeline.

Gayle **no aceptó ese atajo**. Midió.

```mermaid
flowchart TD
  subgraph Antes["Antes: el atajo era bajar de modelo en todos lados"]
    direction LR
    W1["Worker nocturno\nmanda una transcripción\nque crece y nadie lee"] --> M1["Mismo modelo capaz"]
    I1["Ruta interactiva\nun humano espera"] --> M1
    M1 --> Bill1["Factura alta"]
  end
  subgraph Despues["Después: se midió y se tocó el contexto"]
    direction LR
    W2["Worker arma solo\nlo que cada paso precisa"] --> M2["Menos texto de entrada"]
    I2["Ruta interactiva\nse deja como está"] --> M3["El modelo que hace falta"]
    M2 --> Bill2["Factura más baja\nsin sacrificar a quien espera"]
    M3 --> Bill2
  end
  Antes --> Despues
```

Las calls caras venían del worker nocturno, que arrastraba una transcripción creciente que nadie leía. Las calls interactivas —las que les importaban a los usuarios— eran una parte chica de la factura. Lo que había que tocar era el contexto, no el modelo. Rearmó el worker para ensamblar solo lo que cada paso necesitaba, y **dejó** la ruta interactiva en el modelo que hacía falta: un modelo más lento ahí habría costado más en tickets abandonados que lo ahorrado en cómputo.

Cerró con una sesión con el lead: costo por registro a su volumen, los trade-offs que eligió y los que dejó quietos. El ok salió en esa llamada. La factura siguiente fue claramente más baja. (Los números exactos no los copio: importa el patrón. En una entrevista no inventes cifras de un cliente real.)

Ejemplo cotidiano: no empieces por contratar un chef más barato. Primero fijate si el turno de la noche está reenviando, en cada plato, el ticket de toda la semana.

## Cómo usarlo en una entrevista

Es la base de **system design LLM**. Aparece en case study cuando el giro es «el costo se disparó» o «seguridad no nos deja esa base». También en **cliente en inglés**, para explicar un trade-off sin esconderte detrás del modelo.

Frases:

- «The model is a metered external dependency. I pin the version and I re-evaluate upgrades on the customer's data, not on a public benchmark.»
- «I wouldn't start by swapping the model. I'd measure which step dominates the bill, and whose number it is.»
- «Interactive paths get engineered hard. Overnight work can be slow, cheaply.»
- «Models fail fluently — a wrong answer looks exactly like a right one — so I cross-check against a source of record and route misses to a human.»
- «I prefer what they already run, even if it's clunky, over a new vendor that will sit in procurement for months.»

## Cómo llevarlo a tu experiencia

Pensá en un sistema con un modelo de lenguaje que hayas visto o armado: qué entraba al modelo, qué acciones podía tomar, qué conocimiento del cliente necesitaba y dónde corría. Si en una entrevista aparece el costo, hablá del método (medir qué paso domina la factura, no tocar la ruta que el usuario espera, publicar la previsión) y dejá las cifras como pendientes o usá un ejemplo de práctica claramente inventado. **No inventes la cuenta.**

---

[← Capítulo 1](01-el-founder-en-una-empresa-ajena.md) · [Capítulo 3 →](03-discovery-y-scoping.md)
