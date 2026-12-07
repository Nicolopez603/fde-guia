# 3 casos de práctica para vos

> **Estos tres son casos de práctica inventados.** Los armé copiando la forma de los casos reportados: no son preguntas reales. Practicalos con un timer de 45 minutos, usando los primeros 10 solo para preguntar.

## 1. Decomposition: red de clínicas (estilo Palantir hospital)

*Caso de práctica inventado.*

Una red de 4 clínicas de una ciudad mediana quiere bajar el ausentismo y la espera telefónica. Tiene un sistema de turnos viejo sin API que solo exporta un CSV a la noche, un número de WhatsApp Business y 60 médicos con agendas distintas. ¿Qué construirías? Giro a mitad del caso: IT no da acceso de escritura y la dirección quiere que también se validen las coberturas de obra social.

- Preguntá qué significa «ausentismo», cuánto es hoy y quién lo mide.
- Entidades: paciente, turno, médico, sede y cobertura. Datos con lag de 1 día.
- Primera versión: recordatorios y confirmaciones leyendo el CSV, sin escribir en el sistema.
- Fallas posibles: turnos duplicados, cambios del mismo día y un paciente que responde otra cosa.

## 2. Diseño enterprise: conciliación en finanzas (estilo agente de fraude de Anthropic)

*Caso de práctica inventado.*

> [!WARNING]
> **Spoiler.** Hay un [walkthrough resuelto](../practica/case-study/ejemplos/01-conciliacion-finanzas.md) en la práctica de case study. Cronometrá los 45 min antes de abrirlo.

El área de finanzas de una empresa grande de servicios quiere un agente que concilie facturas contra extractos bancarios y proponga asientos contables, y auditoría exige trazabilidad. Usá un escenario genérico y nunca datos reales de un empleador.

- Límites de acción: el agente lee, arma borradores de asientos y nunca contabiliza solo.
- Aprobación humana según el monto y ACL por sociedad o área.
- Audit trail de cada decisión y de qué fuentes usó.
- Evals: un set histórico conciliado, precisión por tipo de diferencia y casos adversos.

## 3. Cliente simulado, en inglés

*Caso de práctica inventado.*

El director médico te llama enojado: el bot le dio a un paciente una preparación equivocada para un estudio, y quiere apagarlo o que le garantices el 100%. Escuchá y reformulá lo que te dice, reconocé lo que tiene de razón, explicá por qué el 100% no existe y ofrecé opciones: sacar ese tema del bot y derivarlo a un humano, mandar respuestas aprobadas por la clínica y sumar evals de regresión. Cerrá con un próximo paso que tenga fecha.
