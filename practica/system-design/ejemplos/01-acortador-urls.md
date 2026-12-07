[fde](../../../README.md) › [Práctica](../../README.md) › [System design](../README.md) › [Ejemplos](README.md) › **Acortador de URLs**

# Ejemplo resuelto: acortador de URLs

Calentamiento de 15–20 min, el mismo clásico de la [consigna de nivel 1](../ejercicios/nivel-1/11-acortador-urls.md). Objetivo: un MVP que se pueda dibujar y defender, no un diseño de Twitter.

## En esta página

- [1. Requisitos del MVP](#1-requisitos-del-mvp)
- [2. Preguntas y supuestos](#2-preguntas-y-supuestos)
- [3. Diseño propuesto](#3-diseño-propuesto)
- [4. API y datos](#4-api-y-datos)
- [5. Flujo de escritura y de lectura](#5-flujo-de-escritura-y-de-lectura)
- [6. Un trade-off](#6-un-trade-off)
- [7. Si queda tiempo](#7-si-queda-tiempo)

> [!NOTE]
> **Calentamiento inventado.** No es un enunciado reportado en un loop FDE. El diagrama de abajo **es la solución**; por eso está en `ejemplos/`, no en la consigna.

> [!WARNING]
> **Spoiler.** Intentá la consigna en 15–20 min, en voz alta y con pizarra, antes de mirar este diseño.

## 1. Requisitos del MVP

Funcionales: dada una URL larga, devolver una corta; al visitarla, redirigir a la original; el slug es único.

Dejo afuera del MVP, y lo digo: login, custom alias, expiración, analytics, preview, QR. Si el entrevistador quiere uno, lo sumo al final.

No funcionales (supuestos dichos en voz alta, no datos de una empresa): más lecturas que escrituras; consistencia del mapeo slug → URL (no podemos redirigir a otra parte); un orden de magnitud de QPS lo invento y lo declaro si me lo piden, no lo disfrazo de cifra real.

## 2. Preguntas y supuestos

- ¿Los slugs expiran? → En el MVP, no.
- ¿Login o custom alias? → No en el MVP.
- ¿Lecturas vs. escrituras? → Asumo muchas más lecturas.
- ¿URL maliciosa? → En el MVP, un chequeo básico (esquema http/https, largo máximo); un filtro de abuso queda como follow-up.
- ¿301 o 302? → 302 en el MVP, para poder cambiar el destino o medir después si sumamos analytics.

## 3. Diseño propuesto

```mermaid
flowchart LR
  Crea["Cliente que acorta"] -->|"POST /shorten\nurl larga"| API["API"]
  API --> Gen["Generador de slug\n(contador + base62)"]
  Gen --> DB[("Tabla slug a url")]
  Visita["Quien abre el link"] -->|"GET /s/abc123"| API
  API --> Cache["Cache"]
  Cache -->|"hit"| Visita
  Cache -->|"miss"| DB
  DB --> Visita
```

Tres piezas: una API, una tabla `slug → url` (y la URL original, fecha de alta), un cache en el camino de lectura. Nada de colas en el MVP.

## 4. API y datos

- `POST /shorten` con `{"url": "https://..."}` → `{"short_url": "https://host/s/abc123"}`. Validación: esquema, largo, slug único.
- `GET /s/{slug}` → `302` con `Location` a la URL original, o `404` si no existe.
- Tabla: `slug` (PK), `original_url`, `created_at`. Índice por slug alcanza para el MVP.

## 5. Flujo de escritura y de lectura

**Escritura:** valido la URL, genero un slug, lo inserto; si hay colisión, reintento. El write path es chico comparado con el read path.

**Lectura:** busco en cache; si no está, en la tabla; guardo en cache; redirijo. Si no existe, 404, no invento un destino.

Generador: un **contador monotónico + encoding en base62** (o un ID de la base). Lo elijo en el MVP porque es corto, predecible en largo y fácil de explicar. El hash de la URL también sirve; el trade-off va en el punto siguiente.

## 6. Un trade-off

| | Contador + base62 | Hash de la URL |
| --- | --- | --- |
| Pros | Slugs cortos y de largo estable; sin colisión salvo bug del contador | Mismo URL → mismo slug, fácil de hacer idempotente |
| Contras | Hay que cuidar el contador (un solo escritor o un rango) | Colisiones y slugs más largos o truncados |

En 15–20 min, elijo uno, digo el costo, y no abro Kafka para «ser desacoplado».

## 7. Si queda tiempo

En este orden, si el entrevistador tira un follow-up o si termino antes:

1. Custom alias: un campo extra, unicidad, y un rechazo claro si está tomado.
2. Analytics: un palo de conteo asíncrono; el redirect no espera al write del evento.
3. Abuso: rate limit en `POST /shorten`, lista de esquemas permitidos.
4. Expiración: un `expires_at` y un 410.

No hace falta un agente ni un LLM. Si te vas a un diseño de Twitter, te pasaste de este calentamiento.

---

[← Anterior: Índice de ejemplos](README.md) · [Siguiente → System design](../README.md)

