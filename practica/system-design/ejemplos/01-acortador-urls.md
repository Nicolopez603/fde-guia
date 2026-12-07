[fde](../../../README.md) › [Práctica](../../README.md) › [System design](../README.md) › [Ejemplos](README.md) › **Acortador de URLs**

# Ejemplo resuelto: acortador de URLs

Es el calentamiento de 15 a 20 minutos de la [consigna de nivel 1](../ejercicios/nivel-1/11-acortador-urls.md): un servicio que convierte un link largo en uno corto, como los que se usan en redes sociales. El objetivo es una primera versión mínima (lo que en inglés se llama MVP, *minimum viable product*) que puedas dibujar y defender, no el sistema de una red social gigante.

> [!NOTE]
> **El ejercicio es inventado.** Ningún candidato contó que se lo hayan pedido en una entrevista de FDE. El diagrama de abajo **es la solución**; por eso está en esta página de ejemplos y no en la consigna.

> [!WARNING]
> **La solución está abajo.** Intentá la consigna primero, en 15 a 20 minutos, en voz alta y dibujando, antes de mirar este diseño.

## Qué tiene que hacer la primera versión

**Lo que hace:** recibe una URL larga y devuelve una corta; cuando alguien abre la corta, lo manda a la original; cada código corto (el `abc123` del final, que se llama *slug*) es único.

**Lo que dejo afuera, y lo digo en voz alta:** cuentas de usuario, que el usuario elija su propio código, que los links venzan, estadísticas de visitas, vista previa y código QR. Si el entrevistador quiere alguna, la sumo al final.

**Cómo tiene que comportarse** (son supuestos que digo en voz alta, no datos de una empresa): se van a abrir links muchas más veces de las que se van a crear; un código corto siempre tiene que llevar al mismo destino, nunca a otro; y si me piden un número de pedidos por segundo, lo invento y aclaro que es inventado, en vez de presentarlo como una cifra real.

## Preguntas que le haría al entrevistador, con el supuesto que tomo

- **¿Los links vencen?** En la primera versión, no.
- **¿Hay cuentas de usuario o códigos elegidos por el usuario?** Tampoco, por ahora.
- **¿Se leen más de lo que se crean?** Asumo que muchas más lecturas que creaciones.
- **¿Qué pasa con un link malicioso?** Al principio, un control básico: que empiece con `http` o `https` y que no sea larguísimo. Un filtro de abuso más serio queda para después.
- **¿La redirección es permanente o temporal?** Temporal (código HTTP 302). Una permanente (301) queda guardada en el navegador, y después no podríamos cambiar el destino ni contar visitas si sumamos estadísticas.

## El diseño

```mermaid
flowchart LR
  Crea["Quien acorta<br/>un link"] -->|"POST /shorten"| API["API"]
  API --> Gen["Generador de código<br/>(contador + base62)"]
  Gen --> DB[("Tabla<br/>código → URL")]
  Visita["Quien abre<br/>el link corto"] -->|"GET /s/abc123"| API
  API --> Cache["Caché"]
  Cache -->|"si está"| Visita
  Cache -->|"si no está"| DB
  DB --> Visita
```

Son tres piezas: una API que recibe los pedidos, una tabla que guarda cada código con su URL original y su fecha de creación, y una caché, que es una memoria rápida donde quedan los links más usados para no ir a la base cada vez. En la primera versión no hace falta nada más, ni siquiera una cola de mensajes.

## La API y los datos

- `POST /shorten` recibe `{"url": "https://..."}` y devuelve `{"short_url": "https://host/s/abc123"}`. Antes de guardar controla que la URL empiece bien, que no sea demasiado larga y que el código sea único.
- `GET /s/{codigo}` responde con una redirección temporal (302) a la URL original, o con un 404 («no existe») si el código no está.
- La tabla tiene tres columnas: `slug` (el código, que es la clave principal), `original_url` y `created_at`. Con buscar por código alcanza para la primera versión.

## Qué pasa al crear un link y al abrirlo

**Al crear:** valido la URL, genero un código y lo guardo. Si el código ya existía, genero otro. Crear links pasa pocas veces comparado con abrirlos.

**Al abrir:** busco el código en la caché; si no está, lo busco en la tabla y lo dejo en la caché para la próxima; después redirijo. Si no existe en ningún lado, devuelvo 404 en vez de inventar un destino.

**Cómo genero el código:** con un contador que solo sube (1, 2, 3…) y que después escribo en base 62, es decir, usando los 10 dígitos más las 26 letras minúsculas y las 26 mayúsculas. Así el número 125 se convierte en algo como `21`, y con seis caracteres alcanzan para más de 56.000 millones de links. Lo elijo porque da códigos cortos, de largo parejo, y es fácil de explicar. Otra opción es calcular un *hash* de la URL (una huella que sale siempre igual para el mismo texto); la comparación va en la tabla siguiente.

## Una decisión con costo

| | Contador en base 62 | *Hash* de la URL |
| --- | --- | --- |
| A favor | Códigos cortos y de largo parejo; no se repiten salvo que el contador falle | La misma URL siempre da el mismo código, así que si alguien acorta dos veces el mismo link no se crean dos códigos |
| En contra | Hay que cuidar el contador: que lo maneje un solo servidor, o darle a cada servidor su propio rango de números | Dos URL distintas pueden dar el mismo código si lo recortás, y si no lo recortás los códigos quedan largos |

En 15 a 20 minutos, elegí una opción, decí cuánto cuesta y seguí. No agregues herramientas pesadas como Kafka, un sistema de colas de mensajes, solo para que el diseño suene más sofisticado.

## Si sobra tiempo

En este orden, si el entrevistador te pide más o si terminaste antes:

1. **Códigos elegidos por el usuario:** un campo más, controlar que no estén repetidos y un mensaje de error claro si ya están tomados.
2. **Estadísticas de visitas:** contarlas aparte, sin que la redirección tenga que esperar a que se guarde la visita.
3. **Abuso:** limitar cuántos links puede crear cada usuario por minuto y aceptar solo URL que empiecen con `http` o `https`.
4. **Vencimiento:** un campo `expires_at` con la fecha de vencimiento, y responder 410 («ya no existe») cuando pasó.

No hace falta un agente ni un modelo de lenguaje. Si terminaste diseñando una red social entera, te pasaste de lo que pedía el calentamiento.

---

[← Anterior: Índice de ejemplos](README.md) · [Siguiente → System design](../README.md)

