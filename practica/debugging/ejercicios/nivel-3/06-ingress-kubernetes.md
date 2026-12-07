[fde](../../../../README.md) › [Práctica](../../../README.md) › [Debugging](../../README.md) › [Nivel 3 — Avanzado](../../README.md#nivel-3) › **06. Ingress**

# Un ingress que no rutea (mismo relato DevOps)

Práctica inspirada en la segunda parte del mismo loop DevOps: deploy de un ingress en Kubernetes. El manifiesto oficial no está.

**Nivel 3 — Avanzado** · [Ruta de la ronda](../../README.md#nivel-3)

## Contexto del cliente

*Inventado.* Un Service existe, pero el Ingress no rutea (404, 502, o no entra tráfico). Si no tenés cluster, hacelo en papel o con un YAML de ejemplo y una checklist de diagnóstico.

## Para entender la consigna

### Escenario, como lo ve el cliente

```mermaid
flowchart LR
  User["Tráfico HTTP"] --> Ing["Ingress"]
  Ing -->|"hoy: no rutea\n404 / 502 / no entra"| Svc["Service"]
  Svc --> Pods["Pods / endpoints"]
  Vos["Vos"] -->|"diagnóstico en cadena"| Ing

```

### Videos

1. **[Kubernetes Ingress in 5 mins](https://www.youtube.com/watch?v=NPFbYpb0I7w&t=223s)** (EN, ~6 min). IBM Technology. Empieza en 03:43 (`t=223s`), capítulo «Ingress». Qué es un Ingress y cómo se relaciona con Service / LoadBalancer, en 5 min. No es el YAML de la consigna.

## El pedido

Diagnosticá por qué no rutea y proponé el cambio mínimo (anotación, path, service name, TLS, clase de ingress). Explicá cómo lo verificarías.

## Requisitos

Un diagnóstico ordenado (DNS/host, class, service, endpoints, probes) y un fix mínimo. Si es en papel, el YAML antes/después.

## Restricciones

30–45 min. Si no hay cluster, no finjas que lo corriste. Sin secrets de un cluster real en el repo.

## Preguntas que deberías hacer

- ¿Hay un Ingress Controller?
- ¿Cuál es el síntoma (404, 502, timeout)?
- ¿Puedo mirar logs y endpoints?

## Qué suele evaluar el entrevistador

El relato solo nombra el deploy de un ingress. En un FDE DevOps pesa el diagnóstico sistemático. Ver [plantilla](../../README.md).

## Giros y repreguntas

- El Service apunta al port equivocado.
- Hay dos ingress class y el tuyo no tiene controller.

## Tiempo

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

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** Mismo relato que el [ejercicio 5](../../../dsa/ejercicios/nivel-2/09-parsear-json.md): r/cscareerquestionsEU, 09/10/2026, [hilo](https://www.reddit.com/r/cscareerquestionsEU/comments/1x1nuyb/forward_deployed_engineer_interviews/). «hacer el deploy de un ingress en Kubernetes».

**Lo que reporta la fuente:** Deploy de un ingress en Kubernetes. No hay YAML ni el síntoma exacto.

</details>

---

[← Anterior: Debug con IA](02-debug-con-ia-google.md) · [Siguiente → PIN en un repo](01-pin-repo-atlassian.md)
