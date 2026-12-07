[Recursos](../README.md) › [Libro FDE](README.md) › **Capítulo 2**

# Capítulo 2 — Lo que corrés en el cliente

Paden Gayle, *The Forward Deployed Engineer*, O'Reilly (versión anticipada). Título original: «The Deployment Stack» («El conjunto de piezas de la puesta en marcha»).

## En 30 segundos

- Lo que Gayle llama *deployment stack* es el conjunto de piezas que corrés en la casa del cliente, que no es el mismo que elegirías en tu propia empresa.
- Todo sistema que usa un modelo de IA se arma con cuatro piezas: el modelo, las acciones, el conocimiento y el lugar donde corre.
- El modelo no es una pieza común: no responde siempre lo mismo, puede leer una cantidad limitada de texto por vez, se cobra por uso y se equivoca con total seguridad.
- El costo, la demora y la confiabilidad son números que le importan al cliente. Medí antes de cambiar a un modelo más barato.
- Preferí lo que el cliente ya tiene aprobado, aunque sea tosco, antes que un proveedor nuevo que va a pasar meses en el área de compras.

**Idea central:** no empieces cambiando el modelo. Entendé qué está funcionando, medí qué hace subir la factura y diseñá para el entorno del cliente.

## En esta página

- [Las cuatro piezas](#las-cuatro-piezas)
- [Lo que cambia el diseño cuando hay un modelo](#lo-que-cambia-el-diseno-cuando-hay-un-modelo)
- [Costo, demora y confiabilidad](#costo-demora-y-confiabilidad)
- [Lo que el cliente ya usa y lo que permite](#lo-que-el-cliente-ya-usa-y-lo-que-permite)
- [Ahorrar cuando la factura no está a tu nombre](#ahorrar-cuando-la-factura-no-esta-a-tu-nombre)
- [Caso de estudio: la factura](#caso-de-estudio-la-factura)
- [Cómo usarlo en una entrevista](#como-usarlo-en-una-entrevista)
- [Cómo llevarlo a tu experiencia](#como-llevarlo-a-tu-experiencia)

## Las cuatro piezas

Las herramientas de un producto propio las elige tu equipo. Lo que corrés dentro de un cliente lo elegís mucho menos. Tiene dos partes: **cuatro funciones que no pasan de moda** (Gayle las llama *working set*, el juego de piezas con el que trabaja el sistema) y **las restricciones que heredás** del cliente. Los nombres de los productos van a cambiar; estas cuatro piezas, no.

```mermaid
flowchart TD
  Mod["Modelo<br/>la capacidad de razonar"] --> Sis["El sistema, funcionando<br/>en el entorno del cliente"]
  Acc["Acciones<br/>tocan sus sistemas"] --> Sis
  Con["Conocimiento<br/>los datos justos del cliente"] --> Sis
  Run["Dónde corre<br/>el entorno real"] --> Sis
```

| Pieza | Qué es | Qué no olvidar |
| --- | --- | --- |
| **Modelo** | La capacidad de razonar, que usás a través de una API | Es un servicio externo que se cobra por uso: cada llamada cuesta, tarda y puede fallar. Fijá qué versión usás. Si sale una versión «mejor en general», volvé a probarla con **datos del cliente** antes de cambiar. |
| **Acciones** | Cómo una intención se convierte en un pedido a los sistemas *del cliente*, con los permisos *del cliente* | Acá el modelo toca cosas que se pueden romper, así que es donde más mira el área de seguridad. |
| **Conocimiento** | Cómo le llega al modelo la información justa del cliente: sus productos, sus siglas internas, sus documentos | Esta pieza nunca va a ser mejor que los datos que le des. Primero hay que resolver quién puede ver qué, y recién después cómo buscar. |
| **Dónde corre** (*runtime*) | El lugar donde funciona el código: las colas de tareas, dónde se guardan las claves, los registros y qué pasa si se reinicia | Nadie lo menciona porque no es nuevo. Pero es lo primero que mira el equipo de operaciones para decidir si tu sistema es parte de su operación o algo colgado ahí, de prestado. |

Un ejemplo cotidiano: pensalo como una cocina ajena. El modelo es quien cocina. Las acciones son las manos que abren *su* heladera. El conocimiento es el recetario y las abreviaturas de *su* menú. Dónde corre es la cocina misma: si el gas no funciona, el plato no sale.

Tres preguntas para hacerle a cualquier herramienta que te ofrezcan:

1. **¿Qué piezas dice cubrir?** Casi todas dicen cubrir varias y se destacan en una.
2. **¿Qué le pide al entorno del cliente?** Acceso a datos, a la red, claves nuevas: eso es lo que el área de seguridad va a revisar.
3. **¿Quién la mantiene cuando vos te vas?** Una pieza cubierta con algo que el cliente no sabe operar termina abandonada.

## Lo que cambia el diseño cuando hay un modelo

Conocer una característica del modelo vale la pena **solo si te cambia una decisión**. Para ponerlo en producción con cuidado no hace falta saber cómo se entrenó ni cuál encabeza el ranking de la semana.

```mermaid
flowchart LR
  P1["No responde<br/>siempre igual"] --> D1["Controlá la respuesta<br/>con código"]
  P2["Lee poco texto<br/>por vez"] --> D2["Pasale solo<br/>lo necesario"]
  P3["Se cobra<br/>por uso"] --> D3["El costo se decide<br/>al diseñar"]
  P4["Se equivoca<br/>con seguridad"] --> D4["Compará con la fuente<br/>oficial del cliente"]
```

| Característica | Dicho simple | Qué implica en el diseño |
| --- | --- | --- |
| **No responde siempre igual** (no es determinista) | La misma pregunta puede dar respuestas distintas | Controlá la respuesta con código antes de que la use el paso siguiente. Si reintentás, definí qué respuesta gana. |
| **Lee una cantidad limitada de texto** (la «ventana de contexto») | Es como una mochila: solo entra cierta cantidad de texto por vez | Elegir qué texto le pasás es un trabajo en sí mismo. Si le reenviás la conversación entera cada vez, en unas semanas suben el costo y la demora, y la calidad empeora. |
| **Se cobra por uso** (*metered billing*) | Como un taxímetro: cada pedazo de texto (*token*) cuesta | Hay tres decisiones: cuánto texto lleva cada llamada, qué tan larga puede ser la respuesta y cuántas llamadas hacés por cada tarea real (un reclamo, un registro). |
| **Se equivoca con seguridad** (*fluent failure*) | «Models fail fluently» (Gayle, cap. 2): cuando se equivoca, lo hace con la misma seguridad y el mismo formato que cuando acierta | Preguntarle «¿qué tan seguro estás?» no alcanza, porque esa respuesta también es texto inventado por el modelo. Compará con la fuente oficial (el sistema que el cliente considera la verdad, en inglés *source of record*) y pasale a una persona lo que no coincida. Evaluá con **datos del cliente**, no con un ranking público. |

Por ejemplo: un mozo que te dice, muy seguro, «acá está su pedido», y te trae el plato de la mesa de al lado. No sonó ninguna alarma. Por eso no alcanza con confiar en el tono.

Los errores se juntan donde lo que entra menos se parece a lo que el modelo vio antes: la jerga interna de una empresa, un PDF con un sello encima del total, un formato raro.

## Costo, demora y confiabilidad

Los tres números son del cliente: la factura, los segundos que esperan *sus* usuarios y la caída en *su* día de trabajo. Vos elegís cómo equilibrarlos y respondés por esa elección.

- **Costo.** Armá una cuenta simple **antes** de que te la pidan (suelen pedirla en el segundo mes, después de la primera factura): cuánto cuesta cada tarea real (un reclamo, un registro), cuánto daría con el volumen del cliente y qué decisiones mueven ese número. Si la entregás sin que te la pidan, la sospecha se convierte en un límite que acuerdan entre los dos.
- **Demora.** No es un solo número. Importa donde hay una persona esperando, y esos caminos hay que afinarlos al máximo. Lo que puede correr de noche puede ser lento. Pasar trabajo del primer grupo al segundo suele ser la mejor decisión que tenés a mano.
- **Confiabilidad.** Ahora tu sistema depende de un servicio externo, montado encima de los sistemas del cliente, y los dos van a tener un mal día. La pregunta es si el sistema **falla de una forma que se entienda**: con colas que guardan el trabajo pendiente, un comportamiento definido para cuando el modelo no responde y un camino manual para que la operación siga. Eso se decide meses antes, no en medio de la caída.

Dejá esos números por escrito, en el diseño y en el documento de alcance (ver [capítulo 3](03-discovery-y-scoping.md)), antes de que otro los use para discutir con vos.

## Lo que el cliente ya usa y lo que permite

Sumar un proveedor nuevo lleva meses: compras, seguridad y legales. Algo que ya está aprobado, aunque sea tosco, puede estar funcionando en días. Por eso, en este orden:

1. Usá lo que ya existe, aunque no sea lo que vos elegirías.
2. Ampliá algo ya aprobado antes de sumar algo nuevo.
3. Si no queda otra, sumá lo más chico y fácil de reemplazar.

A veces lo que está restringido es el **modelo**: hay una lista de modelos aprobados, o reglas sobre qué datos pueden ir a qué proveedor. Y el producto de *tu* propia empresa puede ser el proveedor nuevo. Un calendario que no tenga eso en cuenta es una ficción con firma.

Donde todavía conocés poco (y en el primer mes es casi todo), elegí lo que se pueda deshacer: un conector que se pueda cambiar, probar con diez registros antes de pasar a diez mil. Guardá un registro de lo que sale y lo que entra en cada llamada a un sistema externo. Esa visibilidad es barata si la diseñás desde el principio e imposible de conseguir en medio de una falla.

Por ejemplo: en una casa ajena, no instales una cocina nueva si ya hay una que prende. Primero cociná con lo que hay. Si falta un horno, pedí el más chico que sirva.

## Ahorrar cuando la factura no está a tu nombre

Primero **medí**: qué número duele, a quién le duele y qué paso lo mueve. Después hay cuatro formas de bajar el costo (Gayle las llama palancas), de la más simple a la más compleja:

```mermaid
flowchart TD
  Med["Primero: medí qué paso<br/>hace subir la factura"] --> Filt["1. Filtrá antes del modelo<br/>con reglas o coincidencias"]
  Filt --> Reu["2. Reusá lo fijo<br/>al principio del texto"]
  Reu --> Tok["3. Mandá menos texto<br/>solo lo que hace falta"]
  Tok --> RS["4. Ajustá el tamaño<br/>del modelo a la tarea"]
  RS --> Para["Pará cuando el ahorro<br/>deja de ser real"]
```

1. **Filtrar antes del modelo.** Mucho trabajo no necesita un modelo: una coincidencia exacta, una regla o detectar un duplicado. Suele ser el ahorro más grande, con la menor complejidad.
2. **Reusar lo que no cambia.** Las instrucciones, los formatos y los ejemplos fijos van siempre iguales y al principio del texto, para que el proveedor pueda reaprovecharlos y cobrar menos.
3. **Mandar menos texto.** Si la respuesta la va a leer un programa, pedila en un formato fijo y corto. Que la búsqueda le pase al modelo los párrafos que hacen falta, no el documento entero. Mandá un resumen del estado, no toda la historia.
4. **Ajustar el tamaño del modelo** (*right-size*). El paso más difícil puede necesitar el modelo más capaz; clasificar, derivar o extraer datos de rutina, muchas veces no. Esta palanca va al final porque agrega una decisión más al sistema.

Pará cuando el ahorro deja de ser real. Cada palanca es una complejidad que el cliente hereda cuando te vas.

## Caso de estudio: la factura

En el segundo mes de un proyecto, un proceso que completaba datos de registros (corría de noche y además atendía un camino donde había gente esperando) había hecho subir la factura. El área de finanzas lo notó, y el responsable de ingeniería del cliente presionó para pasar a un modelo más barato en todo el sistema.

Gayle **no tomó ese atajo**: primero midió.

```mermaid
flowchart TD
  subgraph Antes["Antes: el atajo era bajar de modelo en todo"]
    direction LR
    W1["Proceso nocturno<br/>con historial gigante"] --> M1["Mismo modelo capaz"]
    I1["Camino con gente<br/>esperando"] --> M1
    M1 --> Bill1["Factura alta"]
  end
  subgraph Despues["Después: se midió y se recortó el texto"]
    direction LR
    W2["Proceso nocturno<br/>solo con lo necesario"] --> M2["Menos texto de entrada"]
    I2["Camino con gente<br/>esperando, sin tocar"] --> M3["El modelo que hace falta"]
    M2 --> Bill2["Factura más baja,<br/>sin hacer esperar a nadie"]
    M3 --> Bill2
  end
  Antes --> Despues
```

Las llamadas caras venían del proceso nocturno, que arrastraba una conversación cada vez más larga que nadie leía. Las llamadas con gente esperando, las que les importaban a los usuarios, eran una parte chica de la factura. Lo que había que cambiar era el texto que se le pasaba al modelo, no el modelo. Gayle rearmó el proceso nocturno para que cada paso recibiera solo lo que necesitaba, y **dejó** el camino con gente esperando en el modelo que hacía falta: un modelo más lento ahí habría costado más en usuarios que abandonan que lo que se ahorraba.

Cerró con una reunión con el responsable de ingeniería: el costo por registro con su volumen, qué decidió cambiar y qué dejó como estaba. La aprobación salió en esa misma llamada, y la factura siguiente fue claramente más baja. (No copiamos los números exactos: lo que importa es el patrón. En una entrevista, no inventes cifras de un cliente real.)

Un ejemplo cotidiano: no empieces por contratar un cocinero más barato. Primero fijate si el turno noche está reimprimiendo, con cada plato, la comanda de toda la semana.

## Cómo usarlo en una entrevista

Es la base del **diseño de sistemas con modelos de lenguaje**. También aparece en el case study cuando el caso cambia a «el costo se disparó» o «seguridad no nos deja usar esa base de datos», y en la ronda de **cliente en inglés**, para explicar por qué elegiste algo sin esconderte detrás del modelo.

Frases:

- *"The model is a metered external dependency. I pin the version and I re-evaluate upgrades on the customer's data, not on a public benchmark."* («El modelo es un servicio externo que se cobra por uso. Fijo la versión y vuelvo a evaluar cada actualización con los datos del cliente, no con un ranking público.»)
- *"I wouldn't start by swapping the model. I'd measure which step dominates the bill, and whose number it is."* («No empezaría cambiando el modelo. Mediría qué paso pesa más en la factura y a quién le importa ese número.»)
- *"Interactive paths get engineered hard. Overnight work can be slow, cheaply."* («Donde hay gente esperando, se afina al máximo. Lo que corre de noche puede ser lento y barato.»)
- *"Models fail fluently — a wrong answer looks exactly like a right one — so I cross-check against a source of record and route misses to a human."* («Los modelos se equivocan con seguridad: una respuesta mal se ve igual que una bien. Por eso comparo con la fuente oficial y le paso a una persona lo que no coincide.»)
- *"I prefer what they already run, even if it's clunky, over a new vendor that will sit in procurement for months."* («Prefiero lo que ya usan, aunque sea tosco, antes que un proveedor nuevo que va a pasar meses en compras.»)

## Cómo llevarlo a tu experiencia

Pensá en un sistema con un modelo de lenguaje que hayas visto o armado: qué le entraba al modelo, qué acciones podía hacer, qué conocimiento del cliente necesitaba y dónde corría. Si en una entrevista sale el tema del costo, hablá del método (medir qué paso pesa más en la factura, no tocar el camino donde espera el usuario y dejar la cuenta por escrito) y dejá los números como algo a calcular, o usá un ejemplo de práctica que digas claramente que es inventado. **No inventes la cuenta.**

---

[← Capítulo 1](01-el-founder-en-una-empresa-ajena.md) · [Capítulo 3 →](03-discovery-y-scoping.md)
