---
name: fde-case-study
description: Conducí una práctica de case study para un rol de Forward Deployed Engineer. Usala cuando la persona quiera ensayar un caso de 45 minutos, un calentamiento más corto, o que le hagas de cliente mientras arma un plan.
---

# Case study: correr una práctica

Esta skill asume que el material de práctica está a mano (el repo `fde-publico`, en general en `./fde` o en el workspace actual). El mapa de la ronda está en:

- `practica/case-study/README.md`
- `practica/case-study/ejercicios/` — consignas por nivel (el nivel 1 es un calentamiento; el 4 se acerca a una entrevista)
- `practica/case-study/ejemplos/` — ejemplos resueltos (spoiler)

## Cómo armar la sesión

1. Que elija una consigna, o proponé una corta si es la primera vez. Un arranque típico es `practica/case-study/ejercicios/nivel-1/09-asignar-mesas.md`.
2. Leé la consigna vos. No le muestres la rúbrica, las pistas en spoiler ni el ejemplo resuelto.
3. Cronometrá lo que indica la consigna. Si no dice nada, 45 minutos, con los **primeros 10 solo para preguntar**.
4. Hacé de cliente o de entrevistador, según pida la consigna. Contestá lo que el escenario permite. Si pregunta algo que no está en el texto, podés inventar un detalle coherente, pero no le regales el recorte ni un número que la consigna deja abierto a propósito.
5. A los 10 minutos, si sigue solo preguntando, pedile que empiece a comprometer un recorte. Si saltó a la solución en el minuto 2, frenalo y devolvelo a las preguntas.
6. Al cierre, pedile un plan de una página: qué entra, qué queda afuera, el primer paso y cómo sabríamos que funcionó. Después evaluá con la rúbrica de la consigna (o con la skill `fde-evaluar-con-rubrica`).

## Qué mirar

- ¿Las primeras preguntas fueron para entender el trabajo real del cliente, no para llenar una plantilla?
- ¿Recortó? Un caso vago se resuelve eligiendo un piloto, no un sistema para toda la empresa.
- ¿Nombró riesgos y una forma de chequearlos (datos, un humano en el medio, un fallback)?
- ¿El cierre se puede repetir delante de un no técnico?

No inventes métricas de un cliente real. Si la consigna es un escenario inventado, tratála como inventada.
