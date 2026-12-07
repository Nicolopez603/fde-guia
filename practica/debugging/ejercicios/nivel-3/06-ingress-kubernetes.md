[fde](../../../../README.md) › [Práctica](../../../README.md) › [Debugging](../../README.md) › [Nivel 3 — Avanzado](../../README.md#nivel-3) › **06. Ingress**

# Un ingress que no rutea (mismo relato DevOps)

Práctica inspirada en la segunda parte del mismo loop DevOps: deploy de un ingress en Kubernetes. El manifiesto oficial no está.

**Nivel 3 — Avanzado** · [Ruta de la ronda](../../README.md#nivel-3)

> [!NOTE]
> **Nivel 3 — Avanzado.** Lo que entrena este nivel y el criterio para subir están en el [README de la ronda](../../README.md#niveles).

## En esta página

- [1. Fuente y etiqueta](#1-fuente-y-etiqueta)
- [2. Contexto del cliente](#2-contexto-del-cliente)
- [Para entender la consigna](#para-entender-la-consigna)
- [3. El pedido](#3-el-pedido)
- [4. Requisitos](#4-requisitos)
- [5. Restricciones](#5-restricciones)
- [6. Preguntas que deberías hacer](#6-preguntas-que-deberías-hacer)
- [7. Qué suele evaluar el entrevistador](#7-qué-suele-evaluar-el-entrevistador)
- [8. Giros y repreguntas](#8-giros-y-repreguntas)
- [9. Tiempo](#9-tiempo)
- [Pistas](#pistas-no-es-la-solución)
- [Esquema de respuesta posible](#esquema-de-respuesta-posible-solo-outline)

## 1. Fuente y etiqueta

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** Mismo relato que el [ejercicio 5](../nivel-2/05-parsear-json-devops.md): r/cscareerquestionsEU, 09/10/2026, [hilo](https://www.reddit.com/r/cscareerquestionsEU/comments/1x1nuyb/forward_deployed_engineer_interviews/). «hacer el deploy de un ingress en Kubernetes».

**Lo que reporta la fuente:** Deploy de un ingress en Kubernetes. No hay YAML ni el síntoma exacto.

> [!IMPORTANT]
> El [banco de preguntas](../../../../entrevistas/preguntas-reales.md) aclara que las fuentes reportan **el tema o un resumen**, no el texto oficial de la entrevista, salvo cuando abajo se cita entre comillas lo que sí aparece. **El resto de esta página es una consigna reconstruida / un ejemplo parecido inventado** para practicar. No afirmamos que la empresa haya pedido estos detalles.

## 2. Contexto del cliente

*Inventado.* Un Service existe, pero el Ingress no rutea (404, 502, o no entra tráfico). Si no tenés cluster, hacelo en papel o con un YAML de ejemplo y una checklist de diagnóstico.

## Para entender la consigna

> [!NOTE]
> Los videos son de un **problema parecido**, no el enunciado oficial de una empresa ni de este loop. Si hay diagrama, muestra el escenario como lo ve el cliente (o un ejemplo de entrada/salida), **no la solución**.

### Escenario, como lo ve el cliente

```mermaid
flowchart LR
  User["Tráfico HTTP"] --> Ing["Ingress"]
  Ing -->|"hoy: no rutea\n404 / 502 / no entra"| Svc["Service"]
  Svc --> Pods["Pods / endpoints"]
  Vos["Vos"] -->|"diagnóstico en cadena"| Ing

```

### Videos

1. **[Kubernetes Ingress in 5 mins](https://www.youtube.com/watch?v=NPFbYpb0I7w&t=223s)** (EN, ~6 min). IBM Technology. Empieza en 03:43 (`t=223s`), capítulo «Ingress», verificado en los capítulos del video el 27/11/2026. Qué es un Ingress y cómo se relaciona con Service / LoadBalancer, en 5 min. No es el YAML de la consigna.

## 3. El pedido

Diagnosticá por qué no rutea y proponé el cambio mínimo (anotación, path, service name, TLS, clase de ingress). Explicá cómo lo verificarías.

## 4. Requisitos

Un diagnóstico ordenado (DNS/host, class, service, endpoints, probes) y un fix mínimo. Si es en papel, el YAML antes/después.

## 5. Restricciones

30–45 min. Si no hay cluster, no finjas que lo corriste. Sin secrets de un cluster real en el repo.

## 6. Preguntas que deberías hacer

- ¿Hay un Ingress Controller?
- ¿Cuál es el síntoma (404, 502, timeout)?
- ¿Puedo mirar logs y endpoints?

## 7. Qué suele evaluar el entrevistador

El relato solo nombra el deploy de un ingress. En un FDE DevOps pesa el diagnóstico sistemático. Ver [plantilla](../../README.md).

## 8. Giros y repreguntas

- El Service apunta al port equivocado.
- Hay dos ingress class y el tuyo no tiene controller.

## 9. Tiempo

30–45 min.

<details>
<summary>Pistas (no es la solución)</summary>

- Orden: Ingress object → class/controller → rules/host/path → Service → Endpoints → app.
- kubectl describe y logs del controller suelen alcanzar.
- No reescribas todo el manifiesto.

</details>

<details>
<summary>Esquema de respuesta posible (solo outline)</summary>

1. Sintoma.
2. Recorrer la cadena.
3. Fix mínimo.
4. Cómo lo verificarías (curl, describe).

</details>

---

[← Anterior: Debug con IA](02-debug-con-ia-google.md) · [Siguiente → PIN en un repo](01-pin-repo-atlassian.md)
