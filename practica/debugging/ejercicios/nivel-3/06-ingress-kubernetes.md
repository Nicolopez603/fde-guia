[fde](../../../../README.md) › [Práctica](../../../README.md) › [Debugging](../../README.md) › [Nivel 3 — Avanzado](../../README.md#nivel-3) › **06. Ingress**

# Un ingress que no rutea (mismo relato DevOps)

Práctica basada en la segunda parte del mismo proceso DevOps del [ejercicio de leer JSON](../../../dsa/ejercicios/nivel-2/09-parsear-json.md): poner en marcha un *ingress* en Kubernetes, que es la pieza que recibe el tráfico web de afuera y lo dirige al servicio que corresponde dentro del clúster. El archivo de configuración original no está disponible.

## La situación

*Inventado.* En el clúster existe un *Service* (el punto de acceso interno a la aplicación), pero el *Ingress* no le hace llegar el tráfico: devuelve 404 (no encontrado), 502 (error de la puerta de entrada) o directamente no entra nada. Si no tenés un clúster, hacelo en papel o con un archivo YAML de ejemplo y una lista de pasos de diagnóstico.

### Cómo lo ve el cliente

```mermaid
flowchart LR
  User["Tráfico HTTP"] --> Ing["Ingress"]
  Ing -->|"hoy: no rutea\n404 / 502 / no entra"| Svc["Service"]
  Svc --> Pods["Pods / endpoints"]
  Vos["Vos"] -->|"diagnóstico en cadena"| Ing

```

## Qué tenés que hacer

Averiguá por qué el tráfico no llega y proponé el cambio mínimo: puede ser una anotación, la ruta, el nombre del servicio, el certificado (*TLS*) o la clase de *ingress*. Explicá cómo comprobarías que quedó funcionando.

**Tiempo:** 30 a 45 minutos.

## Qué tiene que incluir

- Un diagnóstico en orden, siguiendo el recorrido del tráfico: el dominio y el *host*, la clase de *ingress*, el servicio, los *endpoints* (las direcciones de los contenedores que reciben el tráfico) y los chequeos de salud (*probes*).
- Un arreglo mínimo.
- Si lo hacés en papel, el YAML antes y después.

**Límites:** 30 a 45 minutos. Si no tenés clúster, no hagas de cuenta que lo probaste. No subas al repositorio claves de un clúster real.

## Qué suelen evaluar

El relato solo dice «hacer el deploy de un ingress». En un puesto de FDE con perfil DevOps pesa diagnosticar con método, paso por paso. Mirá la [plantilla](../../README.md).

## Para practicar más

### Preguntas que conviene hacer

- **¿Hay un *Ingress Controller* instalado?** Es el programa que hace funcionar los *ingress*; sin él, la configuración existe pero nadie la aplica.
- **¿Cuál es el síntoma exacto: 404, 502 o que la conexión no responde?** Cada uno apunta a un tramo distinto del recorrido.
- **¿Puedo ver los registros (*logs*) y los *endpoints*?** Sin eso, el diagnóstico es a ciegas.

### Qué te pueden cambiar o repreguntar

- El *Service* apunta a un puerto equivocado.
- Hay dos clases de *ingress* y la tuya no tiene un *controller* que la atienda.

## Para profundizar

Videos que ayudan con esta consigna:

1. **[Kubernetes Ingress in 5 mins](https://www.youtube.com/watch?v=NPFbYpb0I7w&t=223s)** (EN, ~6 min). IBM Technology. Empieza en 03:43 (`t=223s`), capítulo «Ingress». Qué es un Ingress y cómo se relaciona con Service / LoadBalancer, en 5 min. No es el YAML de la consigna.

<details>
<summary>Pistas (no es la solución)</summary>

- Un orden que funciona: el objeto *Ingress* → su clase y su *controller* → las reglas de dominio y ruta → el *Service* → los *endpoints* → la aplicación.
- Con `kubectl describe` y los registros del *controller* suele alcanzar.
- No reescribas toda la configuración.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. El síntoma.
2. Recorrer la cadena paso por paso.
3. El arreglo mínimo.
4. Cómo lo comprobarías (con `curl` y `kubectl describe`).

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** Mismo relato que el [ejercicio 5](../../../dsa/ejercicios/nivel-2/09-parsear-json.md): r/cscareerquestionsEU, 09/10/2026, [hilo](https://www.reddit.com/r/cscareerquestionsEU/comments/1x1nuyb/forward_deployed_engineer_interviews/). «hacer el deploy de un ingress en Kubernetes».

**Lo que reporta la fuente:** Deploy de un ingress en Kubernetes. No hay YAML ni el síntoma exacto.

</details>

---

[← Anterior: Debug con IA](02-debug-con-ia-google.md) · [Siguiente → PIN en un repo](01-pin-repo-atlassian.md)
