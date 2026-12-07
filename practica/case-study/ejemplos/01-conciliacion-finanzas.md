[fde](../../../README.md) › [Práctica](../../README.md) › [Case study](../README.md) › [Ejemplos](README.md) › **Conciliación en finanzas**

# Caso resuelto paso a paso: conciliación en finanzas

Es un caso inventado para este sitio, al estilo de los diseños para empresas grandes donde una persona tiene que aprobar lo que propone la IA. No viene del relato de ningún candidato. Acá se muestra cómo recorrerlo en 45 minutos, usando los primeros 10 solo para preguntar.

> [!NOTE]
> **El caso es inventado.** El enunciado pide un escenario genérico, nunca datos reales de un empleador, y este ejemplo tampoco los usa. No lo presentes como un sistema que hayas construido y puesto en marcha.

> [!WARNING]
> **La solución está abajo.** Si vas a practicar el caso en 45 minutos con reloj, hacelo antes de leer el flujo. El mismo caso aparece como ejercicio de diseño de sistemas en [conciliación en finanzas (system design)](../../system-design/ejercicios/nivel-4/10-conciliacion-finanzas.md). Acá el foco está en el caso (preguntas, alcance, decisiones y prueba piloto), no en la arquitectura en detalle.

## El caso, tal como lo plantea la consigna

El área de finanzas de una empresa grande de servicios quiere un agente que **concilie** facturas contra extractos bancarios. Conciliar quiere decir comprobar que cada factura tiene su movimiento en el banco, y viceversa. Además, el agente tiene que proponer los **asientos contables**, que son los registros que se cargan en la contabilidad. El área de auditoría exige poder rastrear cada decisión. La consigna ya trae estos límites:

- El agente **lee** y arma **borradores** de asientos, pero **nunca los registra solo**.
- Una persona aprueba según el monto, y cada persona solo ve las sociedades o áreas que le corresponden (eso se llama control de acceso, o ACL).
- Queda un registro de auditoría de cada decisión y de qué fuentes usó.
- Hay que evaluar el sistema con un conjunto de conciliaciones viejas ya resueltas, medir cuánto acierta en cada tipo de diferencia y probar casos difíciles a propósito.

## Minutos 0 a 10: solo preguntas

Todavía no dibujes el sistema. Estas preguntas ayudan a cerrar el caso (están pensadas para este enunciado, no para una empresa en particular):

- **¿Qué sistema tiene el dato oficial de las facturas y cuál el de los extractos?** ¿Hay un tercero, como el sistema de gestión de la empresa (el ERP) o el de tesorería? Importa porque cada fuente puede tener un formato distinto, y el agente tiene que saber a cuál creerle.
- **¿Qué es hoy una conciliación bien hecha, cuando la hace una persona?** ¿Cuánta diferencia se tolera en centavos, en moneda o en fecha? Importa porque eso define cuándo el agente puede decir «coincide».
- **¿Qué tipos de diferencia conocen ya?** Por ejemplo, un pago que falta, uno duplicado, una fecha distinta, un pago parcial o una comisión del banco. Importa porque cada tipo se mide por separado.
- **¿Quién aprueba hoy, y a partir de qué monto? ¿Es una sola sociedad o varias?** Importa porque define el circuito de aprobación y los permisos.
- **¿Qué más no puede hacer el agente, además de registrar asientos?** ¿Puede dejar el borrador dentro del ERP o solo en una lista aparte? Importa porque escribir en el ERP, aunque sea un borrador, requiere más permisos y más control.
- **¿Qué pasa cuando no encuentra coincidencia? ¿Quién lo ve y en cuánto tiempo?** Importa porque un caso que nadie mira es peor que no tener agente.
- **¿Los datos llegan todos juntos al cierre del mes o de a poco durante el mes?** Importa porque cambia cómo se procesan.
- **¿Qué sería una prueba piloto exitosa, en una frase y sin inventar números?** Importa porque así sabés hacia dónde apuntar desde el principio.

Si el entrevistador no tiene un dato, decí un supuesto **en voz alta** y seguí. Por ejemplo: «asumo un cierre mensual, una sociedad y un banco; si no es así, lo corrijo».

## Repetir el problema y recortar la prueba piloto

Una forma de repetir el problema con tus palabras, en voz alta:

> Quieren un agente que lea facturas y extractos, proponga qué va con qué y deje un **borrador** del asiento. Una persona lo aprueba o lo rechaza, con reglas según el monto y según quién puede ver cada sociedad. Cada decisión queda registrada, con las fuentes que usó. El agente nunca registra nada solo. Para no diseñar la empresa entera de una vez, la prueba piloto es **una sociedad, un banco y un cierre**.

Eso ya es una decisión importante del caso: achicar el alcance. Todo lo demás lo nombrás como segunda etapa.

## El flujo propuesto

```mermaid
flowchart LR
  Facturas["Facturas"] --> Ingest["Carga del lote"]
  Extractos["Extractos<br/>bancarios"] --> Ingest
  Ingest --> Match["Posibles coincidencias<br/>(reglas + IA)"]
  Match --> Draft["Borrador<br/>de asiento"]
  Draft --> Humano["Aprobación humana<br/>(monto + permisos)"]
  Humano -->|"aprueba"| Libro["Contabilidad<br/>(ERP)"]
  Humano -->|"rechaza o duda"| Cola["Lista de<br/>excepciones"]
  Draft --> Audit["Registro<br/>de auditoría"]
  Humano --> Audit
  Match --> Audit
```

Conviene contarlo en este orden:

1. **Carga.** Entra un lote por cada cierre (es un supuesto que ya dijiste). Se unifican el formato de moneda, de fecha y de monto. Si un archivo viene roto, no se adivina: va a la lista de excepciones.
2. **Posibles coincidencias.** Primero se aplican reglas fijas, que siempre dan el mismo resultado: mismo monto, misma referencia y fechas cercanas. Para lo que queda sin resolver, un modelo propone una coincidencia **con un puntaje de confianza**, no un asiento terminado.
3. **Borrador.** El agente arma el asiento propuesto y se detiene ahí. Nunca lo registra en la contabilidad.
4. **Aprobación.** La hace una persona, según el monto y los permisos de cada sociedad o área. Si no hay coincidencia, o el puntaje es bajo, el caso va a la lista de excepciones en vez de forzarlo.
5. **Registro de auditoría.** Guarda qué fuentes miró, qué regla o modelo usó, qué puntaje dio, quién aprobó o rechazó y cuándo.

## Decisiones de control

| Decisión | Qué proponemos en este ejemplo | Por qué |
| --- | --- | --- |
| Quién registra en la contabilidad | Solo una persona | Lo dice el enunciado, y no se relaja para ir más rápido en la prueba piloto |
| Monto a partir del cual hace falta aprobación | Se lo preguntás al entrevistador. Si no lo sabe, proponés un valor para la prueba en voz alta, sin presentarlo como dato de una empresa | Auditoría lo va a preguntar |
| Permisos | Por sociedad como mínimo, y por área si el entrevistador lo pide | Evita que un analista de una sociedad vea los datos de otra |
| Papel de la IA | Propone coincidencias, no decide | Si se equivoca, la persona tiene el borrador y el registro para revisarlo |
| Qué pasa cuando falla | Va a una lista de excepciones con un responsable y un plazo de revisión (un supuesto que decís en voz alta) | Un agente que se traba sin avisar no le sirve a nadie |

## Cómo evaluarlo y qué riesgos nombrar

La evaluación que pide el caso, sin inventar porcentajes de acierto:

- Un **conjunto de conciliaciones viejas que ya hicieron personas**, que funciona como la respuesta correcta para comparar.
- Cuánto acierta **en cada tipo de diferencia** (pago faltante, duplicado, parcial, comisión), en vez de un único porcentaje general que esconde dónde falla.
- **Casos difíciles a propósito:** un archivo mal armado, una moneda distinta, dos facturas que juntas suman un solo movimiento del banco, un movimiento sin factura.
- **Qué medir en la prueba piloto:** cuántos borradores aprueba la persona sin tocarlos, cuántos terminan en excepciones, y que no haya ningún asiento registrado por error (no debería haber, porque el agente no registra nada solo).

**Riesgos que conviene nombrar:** que la persona apruebe sin mirar una coincidencia que en realidad está mal (por eso importan el umbral y el registro); que el sistema tienda a forzar coincidencias para no dejar casos pendientes; y que los permisos entre sociedades estén mal definidos.

## Cómo cerrar los 45 minutos

Dejá dicho, en una frase cada uno:

1. El problema repetido con tus palabras y el recorte de la prueba piloto.
2. El flujo: leer, proponer coincidencias, armar el borrador, aprobación humana y registro.
3. Lo que el agente no hace.
4. Cómo se evalúa y cuál es el primer paso. Por ejemplo: armar el conjunto de conciliaciones viejas de una sociedad y un cierre, con una fecha.

Si sobra tiempo, puede venir una vuelta típica: «el director quiere que el agente registre los asientos desde el primer día». La respuesta es la misma que en el [ejercicio de explicar evaluaciones a alguien no técnico](../../cliente-en-ingles/ejercicios/nivel-3/04-evals-no-tecnico.md): el primer día el agente solo lee o arma borradores; registrar solo, todavía no.

## Qué no hacer

- Arrancar por un diagrama de muchos servicios o por elegir qué proveedor de modelos usar.
- Usar datos, montos o sistemas de un empleador real: el enunciado lo prohíbe.
- Prometer que va a acertar «mucho» sin un conjunto de prueba y sin separar por tipo de diferencia.
- Saltearte los 10 minutos de preguntas.

---

[← Anterior: Índice de ejemplos](README.md) · [Siguiente → Case study](../README.md)

