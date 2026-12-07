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

Si cada FDE construye todo desde cero para cada cliente, la empresa no tiene una función de FDE: tiene una consultora. Lo propio de un cliente queda en su implementación, y lo que sirve para varios va a la plataforma.

## Las distintas formas de ser FDE

El título es el mismo, pero el trabajo cambia mucho según la empresa. Estos cuatro perfiles son una forma de ordenarlo (no es una clasificación oficial, y muchos puestos mezclan dos):

### 1. Más cerca del código

Pasa la mayor parte del tiempo construyendo: integraciones, pipelines de datos, agentes, código que entra en los sistemas del cliente. Es un ingeniero de software completo que además habla con el cliente.

- **Dónde aparece:** Palantir (FDSE), OpenAI, Google, Sierra (Agent Engineer).
- **Señales en el aviso:** «build», «production», lenguajes y stack concretos, take-home técnico.
- **Rondas que más pesan:** [DSA / live coding](../practica/dsa/README.md), [system design](../practica/system-design/README.md), [debugging](../practica/debugging/README.md), [take-home](../practica/take-home/README.md).

### 2. Más cerca de ventas

Acompaña la venta o el arranque de un cliente: demos, pilotos, descubrir casos de uso con la dirección de la empresa y proponer próximos pasos. Escribe código, pero menos y más orientado a mostrar valor rápido. A veces el puesto se llama *Deployment Strategist*, *Solutions Engineer* o *Pre-sales Engineer*.

- **Dónde aparece:** Wonderful (Deployment Strategist), Salesforce (Agentforce FDE), startups de agentes que venden a empresas grandes.
- **Señales en el aviso:** «stakeholders», «executive», «use cases», «ROI», «demos».
- **Rondas que más pesan:** [case study](../practica/case-study/README.md), [cliente en inglés](../practica/cliente-en-ingles/README.md), [recruiter screening](../practica/recruiter-screening/README.md).

### 3. Producto interno (clientes dentro de la misma empresa)

Trabaja para equipos de su propia empresa: finanzas, operaciones, atención al cliente. Su «cliente» es otra área, y el objetivo es que adopte una herramienta o un agente (por ejemplo, un asistente para conciliar facturas). Se parece al trabajo de transformación digital, con más código y más responsabilidad sobre el resultado.

- **Dónde aparece:** empresas grandes (bancos, retail, industria) que arman un equipo interno de IA aplicada.
- **Señales en el aviso:** «internal teams», «business units», «adoption», «enable».
- **Rondas que más pesan:** [case study](../practica/case-study/README.md), [decomposition interview](../practica/decomposition-interview/README.md), [behavioral](../practica/behavioral-star/README.md).

### 4. Producto externo (clientes de un proveedor)

Es el perfil más conocido: trabajás en la empresa que vende la plataforma (un modelo, un agente, un software de datos) y la desplegás en los clientes que la compran. Viajás o te conectás con varias empresas distintas, y lo que aprendés en una vuelve al producto.

- **Dónde aparece:** Palantir, OpenAI, Anthropic, ElevenLabs, DevRev, HappyRobot.
- **Señales en el aviso:** «customers», «deploy our platform», «travel», «feedback to product».
- **Rondas que más pesan:** todas. Estos procesos suelen ser los más largos y mezclan código, diseño y caso de cliente.

> [!WARNING]
> **Ojo con el FDE que no es FDE.** The Pragmatic Engineer (27/03/2026) cuenta el caso de un FDE que renunció a las 4 semanas porque el rol era de «IT services», sin desarrollo. En Argentina, un FDE contó en r/devsarg (08/2026) que su trabajo era de post-venta. Antes de aceptar, usá las preguntas de abajo.

## Cómo leer un aviso de FDE

Tres preguntas para cualquier oferta (Simon Allardice, Accenture):

1. **¿Deployed to whom?** ¿A qué cliente, interno o externo?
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

- [Cómo son las entrevistas](../entrevistas/README.md): qué preguntan las empresas y por qué rechazan.
- [Videos sobre el rol](../material/README.md#videos-sobre-fde): cinco charlas resumidas, de Anthropic a Google.
- [Libro de O'Reilly](../material/libro-fde-oreilly/README.md): notas de los tres capítulos publicados.

---

[← Inicio](../README.md) · [Cómo son las entrevistas →](../entrevistas/README.md)
