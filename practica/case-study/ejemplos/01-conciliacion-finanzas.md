[fde](../../../README.md) › [Práctica](../../README.md) › [Case study](../README.md) › [Ejemplos](README.md) › **Conciliación en finanzas**

# Walkthrough resuelto: conciliación en finanzas

Caso inventado del repo (estilo de un diseño enterprise con aprobación humana, no un relato de empresa). Cómo recorrerlo en 45 min, con los primeros 10 solo para preguntar.

## En esta página

- [1. El caso, tal como está en el repo](#1-el-caso-tal-como-está-en-el-repo)
- [2. Minutos 0–10: solo preguntas](#2-minutos-0–10-solo-preguntas)
- [3. Restate y alcance del piloto](#3-restate-y-alcance-del-piloto)
- [4. El flujo propuesto](#4-el-flujo-propuesto)
- [5. Decisiones de control](#5-decisiones-de-control)
- [6. Evals y riesgos](#6-evals-y-riesgos)
- [7. Cierre de los 45 min](#7-cierre-de-los-45-min)
- [8. Qué no hacer](#8-qué-no-hacer)

> [!NOTE]
> **Caso de práctica inventado.** El enunciado pide un escenario genérico y nunca datos reales de un empleador. Este walkthrough tampoco los usa. No lo presentes como un diseño que hayas shipeado.

> [!WARNING]
> **Spoiler.** Si vas a practicar el caso en 45 min con timer, hacelo antes de leer el flujo de abajo. El mismo caso aparece como diseño de sistema en [`system-design/ejercicios/nivel-4/10-conciliacion-finanzas.md`](../../system-design/ejercicios/nivel-4/10-conciliacion-finanzas.md); acá el énfasis es el case (preguntas, alcance, decisiones, piloto), no un deep dive de arquitectura.

## 1. El caso, tal como está en el repo

El área de finanzas de una empresa grande de servicios quiere un agente que concilie facturas contra extractos bancarios y proponga asientos contables, y auditoría exige trazabilidad. Límites ya escritos:

- El agente **lee**, arma **borradores** de asientos y **nunca contabiliza solo**.
- Aprobación humana según el monto y ACL por sociedad o área.
- Audit trail de cada decisión y de qué fuentes usó.
- Evals: un set histórico conciliado, precisión por tipo de diferencia y casos adversos.

## 2. Minutos 0–10: solo preguntas

No dibujes el sistema todavía. Preguntas que cierran el caso (adaptadas al enunciado, no a una empresa):

- ¿Qué sistemas son la fuente de verdad de la factura y del extracto? ¿Hay una tercera (ERP, tesorería)?
- ¿Qué es una «conciliación ok» hoy, hecha por una persona? ¿Cuál es la tolerancia (centavos, moneda, fecha)?
- ¿Qué tipos de diferencia ya conocen (faltante, duplicado, fecha, parcial, comisión bancaria)?
- ¿Quién aprueba hoy, y a partir de qué monto? ¿Una sociedad o varias?
- ¿Qué no puede hacer el agente, además de contabilizar? ¿Puede escribir un borrador en el ERP o solo en una cola?
- ¿Qué pasa si no hay match? ¿Quién lo ve, en cuánto tiempo?
- ¿Hay un cierre de mes y un volumen por lote, o entra en streaming?
- ¿Qué es un piloto exitoso, en una frase, sin un número inventado?

Si el entrevistador no tiene un dato, inventás un supuesto **en voz alta** («asumo un cierre mensual, una sociedad, un banco, y lo corrijo si no») y seguís.

## 3. Restate y alcance del piloto

Un restate posible, en voz alta:

> Quieren un agente que lea facturas y extractos, proponga matches y deje un **borrador** de asiento. Una persona aprueba o rechaza, con reglas de monto y de quién puede ver cada sociedad. Cada decisión queda auditada, con las fuentes. El agente no contabiliza solo. Para no diseñar la empresa entera, el piloto es **una sociedad, un banco, un cierre**.

Eso ya es una decisión de case: recorte. El resto se nombra como fase 2.

## 4. El flujo propuesto

```mermaid
flowchart LR
  Facturas["Facturas"] --> Ingest["Ingestión del lote"]
  Extractos["Extractos bancarios"] --> Ingest
  Ingest --> Match["Candidatos de match\n(reglas + IA)"]
  Match --> Draft["Borrador de asiento"]
  Draft --> Humano["Aprobación humana\n(monto + ACL)"]
  Humano -->|"aprueba"| Libro["Libro / ERP"]
  Humano -->|"rechaza o duda"| Cola["Cola de excepciones"]
  Draft --> Audit["Audit trail"]
  Humano --> Audit
  Match --> Audit
```

Orden que conviene contar:

1. **Ingestión.** Un lote por cierre (supuesto declarado). Normalizás moneda, fecha y monto. Si un archivo viene roto, no se «adivina»: va a excepciones.
2. **Candidatos de match.** Primero reglas determinísticas (mismo monto, misma referencia, ventana de fechas). Después, para el resto, un modelo o heurística que propone un candidato **con un score**, no un asiento final.
3. **Borrador.** El agente arma el asiento propuesto y se detiene. Nunca hace el write de contabilización.
4. **Aprobación.** Según monto y ACL (sociedad o área). Si no hay match o el score está por debajo de un umbral, va a la cola, no se «fuerza».
5. **Audit trail.** Qué fuentes vio, qué regla o modelo, qué score, quién aprobó o rechazó, cuándo.

## 5. Decisiones de control

| Decisión | Propuesta en este walkthrough | Por qué |
| --- | --- | --- |
| Write al libro | Solo un humano | Está en el enunciado; no se «agiliza» en el piloto |
| Umbral de monto | Lo pedís; si no viene, un supuesto en voz alta y un valor de piloto, no un número de una empresa | Auditoría lo va a preguntar |
| ACL | Por sociedad (mínimo); área si el entrevistador lo pide | Evita que un analista de A vea B |
| Papel de la IA | Propone candidatos, no decide | Si se equivoca, el humano tiene el borrador y el rastro |
| Fallback | Cola de excepciones con dueño y SLA de revisión (supuesto dicho) | Un agente que se traba en silencio no sirve |

## 6. Evals y riesgos

Evals, como pide el caso, sin cifras inventadas de precisión:

- Un **set histórico ya conciliado** (el «gold» del piloto).
- Precisión **por tipo de diferencia** (faltante, duplicado, parcial, comisión), no un único accuracy.
- Casos adversos: archivo mal formado, moneda distinta, dos facturas que suman un extracto, un extracto sin factura.
- Lo que medís en el piloto: cuántos borradores el humano acepta sin edición, cuántos van a excepciones, cuántos errores de write *no* ocurrieron (porque no hay write autónomo).

Riesgos que conviene nombrar: un falso positivo que el humano aprueba de más (el umbral y el rastro importan); un sesgo a «forzar match»; permisos mal definidos entre sociedades.

## 7. Cierre de los 45 min

Dejá dicho, en una frase cada uno:

1. El restate y el recorte del piloto.
2. El flujo (leer → candidato → borrador → humano → rastro).
3. Qué no hace el agente.
4. Cómo lo evalúan y el primer next step (por ejemplo: armar el set histórico de una sociedad y un cierre, en una fecha).

Si queda tiempo, un giro típico: «el director quiere que el agente escriba el día uno». La respuesta es la misma del [diálogo de evals](../../cliente-en-ingles/ejercicios/nivel-3/04-evals-no-tecnico.md): el día uno es lectura o borrador, no write autónomo.

## 8. Qué no hacer

- Arrancar por un diagrama de microservicios o por un vendor de LLM.
- Usar datos, montos o sistemas de un empleador real (el enunciado lo prohíbe).
- Prometer precisión «alta» sin un set de eval y sin tipos de diferencia.
- Saltar los 10 minutos de preguntas.

---

[← Anterior: Índice de ejemplos](README.md) · [Siguiente → Case study](../README.md)

