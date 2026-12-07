[fde](../README.md) › **Qué es un FDE**

# Qué es un Forward Deployed Engineer

Un **Forward Deployed Engineer (FDE)** es un ingeniero de software que trabaja **pegado al cliente**. Se sienta con quien tiene el problema (muchas veces alguien no técnico), entiende cómo trabaja de verdad, construye o integra la solución en sus sistemas y **se queda a cargo del resultado** hasta que funciona con datos reales.

> «A FDE is nothing more than a customer-facing software engineer.» Kevin Bai (Anthropic, ex Rippling y Palantir), en su charla [FDE 101](https://www.youtube.com/watch?v=KwhgfwOSToQ&t=1016s).

## Por qué existe el rol

Hay productos que se venden solos porque los usan ingenieros (GitHub, Datadog), y otros que se configuran sin ayuda (Slack, Jira). El FDE aparece en el medio: cuando una empresa vende algo **muy técnico a un comprador que no lo es**. Entre el demo y el sistema que funciona en el cliente hay sistemas viejos, datos raros, permisos y compliance. Alguien tiene que cruzar ese hueco, y ese alguien es el FDE.

El término viene de Palantir (hace unos 15 años, «forward deployed» es lenguaje militar) y explotó con las empresas de IA: OpenAI, Anthropic, Google, Sierra, ElevenLabs y muchas más tienen equipos de FDE.

## Qué hace en el día a día

1. **Discovery:** preguntar hasta entender qué duele, quién lo mide y qué no se puede tocar.
2. **Construir:** un prototipo rápido y después algo que aguante producción (integraciones, datos, seguridad).
3. **Medir:** cómo sabés que funciona. En IA, eso son evals.
4. **Hacerse cargo:** quedarse hasta que se use y llevar lo que se repite de vuelta al producto.

```mermaid
flowchart LR
  D["1. Discovery<br/>qué duele y quién lo mide"] --> C["2. Construir<br/>prototipo y producción"]
  C --> M["3. Medir<br/>evals con datos reales"]
  M --> H["4. Hacerse cargo<br/>hasta que se use"]
  H -->|"lo propio de este cliente"| I["Implementación del cliente"]
  H -->|"lo que sirve para varios"| P["Plataforma de la empresa"]
  P -.->|"el próximo cliente arranca con más resuelto"| D
```

Si cada FDE construye todo desde cero para cada cliente, la empresa no tiene una función de FDE: tiene una consultora. Lo propio de un cliente queda en su implementación, y lo que sirve para varios va a la plataforma.

## Las distintas formas de ser FDE

El título es el mismo, pero el trabajo cambia mucho según la empresa. Ninguna fuente del sitio propone una clasificación oficial. Estos cuatro perfiles son una forma de ordenar lo que cuentan las [entrevistas por empresa](../entrevistas/por-empresa.md) y los [videos sobre el rol](../material/README.md#videos-sobre-el-rol), y muchos puestos mezclan dos. En cada perfil se aclara qué sale del material y qué es lectura nuestra.

Los cuatro salen de cruzar dos preguntas que ya están en el material:

- **¿Cuánto es código y cuánto es cliente?** Es una de las preguntas para el entrevistador de la guía de FDE Club. Separa los perfiles 1 y 2.
- **¿*Deployed to whom*, a quién atendés?** Es una de las tres preguntas de Simon Allardice (Accenture). Separa los perfiles 3 y 4.

```mermaid
flowchart TB
  Q1{"¿Cuánto es código<br/>y cuánto es cliente?"}
  Q1 -->|"sobre todo código"| P1["1. Más cerca del código"]
  Q1 -->|"sobre todo cliente"| P2["2. Más cerca de ventas"]
  Q2{"¿A quién atendés?"}
  Q2 -->|"a otras áreas de tu empresa"| P3["3. Producto interno"]
  Q2 -->|"a los clientes que compran tu plataforma"| P4["4. Producto externo"]
```

Un puesto real tiene una respuesta para cada pregunta. Por ejemplo, el FDSE de Palantir es producto externo y, a la vez, más cerca del código.

### 1. Más cerca del código

Pasa la mayor parte del tiempo construyendo: integraciones, agentes y código que entra en los sistemas del cliente. Es un ingeniero de software completo que además habla con el cliente. Es la definición de Kevin Bai: «a customer-facing software engineer».

- **Qué muestra el material:** los procesos de [Palantir](../entrevistas/por-empresa.md#palantir-fdse), [Google](../entrevistas/por-empresa.md#google-fde), [OpenAI](../entrevistas/por-empresa.md#openai-fde), [Sierra](../entrevistas/por-empresa.md#sierra-agent-engineer), [Scale AI](../entrevistas/por-empresa.md#scale-ai), [Atlassian](../entrevistas/por-empresa.md#atlassian) y [C3 AI](../entrevistas/por-empresa.md#c3-ai-senior-fde) tienen código en vivo, diseño de sistemas, búsqueda de errores (debugging) o trabajo para casa en casi todas las rondas. Scale AI, por ejemplo, exige el mismo nivel que para un ingeniero de software común (SWE).
- **Rondas que más pesan:** [DSA / live coding](../practica/dsa/README.md), [system design](../practica/system-design/README.md), [debugging](../practica/debugging/README.md) y [take-home](../practica/take-home/README.md).

### 2. Más cerca de ventas

Acompaña la venta o el arranque de un cliente: conversaciones con la dirección, descubrir casos de uso, pilotos y próximos pasos. Escribe código, pero menos y más orientado a mostrar valor rápido.

- **Qué muestra el material:** en [Wonderful](../entrevistas/por-empresa.md#wonderful), el puesto de *Deployment Strategist* se entrevista con una conversación simulada con la dirección de una empresa: guiarla, explorar casos de uso y proponer próximos pasos. Una variante suma una demo de producto. En [Salesforce](../entrevistas/por-empresa.md#salesforce-agentforce-fde) hay código (Python y SQL fáciles), pero también preguntan cómo convencerías a un cliente y pesa conocer la plataforma que se vende.
- **Lectura nuestra:** Salesforce mezcla este perfil con el anterior. Es el único caso con relatos además de Wonderful, así que hay poca evidencia para este perfil.
- **Rondas que más pesan:** [case study](../practica/case-study/README.md), [cliente en inglés](../practica/cliente-en-ingles/README.md) y [recruiter screening](../practica/recruiter-screening/README.md).

### 3. Producto interno (clientes dentro de la misma empresa)

Trabaja para áreas de su propia empresa, como finanzas, operaciones o atención al cliente. Su «cliente» es otra área, y el objetivo es que adopte una herramienta o un agente.

- **Qué muestra el material:** ninguno de los procesos de entrevista relevados es de un FDE interno: todas son empresas que venden un producto. El perfil sale de la pregunta *Deployed to whom?* («¿desplegado para quién?») de Allardice, que advierte que no todas las organizaciones llaman FDE a lo mismo.
- **Qué encontramos afuera del material (diciembre de 2026):** el perfil existe, sobre todo en empresas grandes que no son tecnológicas. Dos ejemplos públicos:
  - La aseguradora Travelers tiene un equipo central de IA que «presta» ingenieros a los equipos de negocio, como siniestros o suscripción, por un tiempo. Mientras están ahí construyen la solución y le enseñan IA al equipo. Después vuelven al equipo central y suman lo que sirve a la plataforma común. Lo contó Mojgan Lefebvre, su directora de tecnología y operaciones, en [CIO Dive](https://ciodive.com/news/enterprises-seek-help-deploy-ai-complexity-mounts/826043) (agosto de 2026).
  - El banco Truist publicó un aviso para dirigir su función de *Forward Deployed Engineering*, cuyo trabajo es manejar la relación con las líneas de negocio del propio banco en cada despliegue ([aviso](https://freehire.me/jobs/forward-deployed-engineer-truist-bank-3c2honcu)). Es un puesto de jefatura, no de ingeniero, pero muestra que el banco arma un equipo de FDE para adentro.
- **Lo que todavía no sabemos:** no encontramos relatos de candidatos sobre cómo son estas entrevistas, así que no podemos decir qué rondas tienen.
- **Lectura nuestra:** el trabajo se parece mucho al del perfil externo (entender qué necesita un área que no es técnica, construir y dejar algo funcionando), pero el «cliente» no te compra nada: lo que tenés que lograr es que el área quiera usar lo que construiste y que aprenda a hacerlo sola. Para practicar, lo más útil es el [case study](../practica/case-study/README.md), porque vas a tener que descubrir qué necesita esa área.

### 4. Producto externo (clientes de un proveedor)

Es el perfil más conocido y el que más aparece en el material: trabajás en la empresa que vende la plataforma (un modelo, un agente, un software de datos) y la desplegás en los clientes que la compran. Lo que aprendés en un cliente vuelve al producto.

- **Qué muestra el material:** todos los procesos relevados son de este tipo, de Palantir y OpenAI a [DevRev y HappyRobot](../entrevistas/por-empresa.md#devrev-y-happyrobot-relatos-de-latam). Kevin Bai lo explica desde el lado del que vende: hace falta FDE cuando vendés algo muy técnico a un comprador que no lo es, y lo que se generaliza vuelve a la plataforma.
- **Rondas que más pesan:** depende de si el puesto se inclina al perfil 1 o al 2. Estos procesos suelen ser los más largos y mezclan código, diseño y caso de cliente.

> [!WARNING]
> **Ojo con el FDE que no es FDE.** The Pragmatic Engineer (27/03/2026) cuenta el caso de un FDE que renunció a las 4 semanas porque el rol era de «IT services», sin desarrollo. En Argentina, un FDE contó en r/devsarg (08/2026) que su trabajo era de post-venta. Antes de aceptar, usá las preguntas de abajo.

## Cómo leer un aviso de FDE

Tres preguntas para cualquier oferta (Simon Allardice, Accenture):

1. **¿Deployed to whom?** ¿A quién atendés?
2. **¿Forward of what?** ¿Qué producto llevás al cliente?
3. **¿Accountable de qué?** ¿Qué resultado es tuyo?

Y cuatro para hacerle al entrevistador (guía de FDE Club, 11/2026):

1. ¿Qué porcentaje del tiempo es código y cuánto son reuniones con clientes?
2. ¿Con cuántos clientes trabaja a la vez un FDE, y cuánto se viaja?
3. ¿Cómo llega lo que se construye en un cliente al producto? ¿Me das un ejemplo reciente?
4. ¿Cómo se mide el éxito de un FDE acá?

## En qué se diferencia de otros roles

| Rol | Qué hace | La diferencia con un FDE |
| --- | --- | --- |
| Software engineer | Construye el producto | No trabaja con un cliente puntual ni se queda a cargo de su resultado |
| Solutions architect | Diseña la solución para el cliente | Normalmente no la implementa |
| Developer relations | Habla con desarrolladores en general | No despliega nada en un cliente concreto |
| Consultor de IA | Aconseja | No se hace cargo de que funcione en producción |

## Para seguir

- [Glosario](glosario.md): qué significan las palabras en inglés que vas a ver en el sitio y en las entrevistas.
- [Cómo son las entrevistas](../entrevistas/README.md): qué preguntan las empresas y por qué rechazan.
- [Videos sobre el rol](../material/README.md#videos-sobre-el-rol): cinco charlas resumidas, de Anthropic a Google.
- [Libro de O'Reilly](../material/libro-fde-oreilly/README.md): notas de los tres capítulos publicados.

---

[← Inicio](../README.md) · [Glosario →](glosario.md)
