[fde](../../../README.md) › [Práctica](../../README.md) › [Take-home](../README.md) › [Ejemplos](README.md) › **Estructura de entrega**

# Ejemplo: estructura de entrega de un take-home chico

Calentamiento de la [consigna](../ejercicios/nivel-1/06-mini-cli.md): un CLI `validate-config` que lee un JSON con `name` (string no vacío) y `retries` (int ≥ 0), sale `0` si es válido y `1` si no, con un mensaje claro en stderr. README, tests, una máquina limpia. 60–90 min.

## En esta página

- [1. Qué entregar](#1-qué-entregar)
- [2. Árbol del repo](#2-árbol-del-repo)
- [3. README modelo (esqueleto)](#3-readme-modelo-esqueleto)
- [4. Comportamiento del CLI](#4-comportamiento-del-cli)
- [5. Tests mínimos](#5-tests-mínimos)
- [6. Self-review de cierre](#6-self-review-de-cierre)

> [!NOTE]
> **Calentamiento inventado.** Esto es la estructura, no un take-home de ElevenLabs o Sierra. No hace falta una API key ni un `.env` en este ejercicio (la consigna lo dice).

> [!WARNING]
> **Spoiler.** Si vas a hacerlo en 60–90 min, hacé tu entrega primero y después compará la estructura.

## 1. Qué entregar

- Un CLI que corre en una máquina limpia, con instrucciones en el README (Python o TypeScript; acá el esqueleto es Python).
- Al menos dos tests: un config válido y uno inválido.
- Mensajes de error en stderr, códigos de salida 0/1.
- Un README que dice cómo instalar, cómo correr, qué se validó, qué quedó afuera, y una decisión que tomaste.
- Nada de secretos, ni un scope que no te pidieron (no es un validador de JSON Schema genérico).

## 2. Árbol del repo

```
validate-config/
  README.md
  pyproject.toml          # o requirements.txt, uno solo
  src/validate_config.py
  tests/test_validate_config.py
  examples/valid.json
  examples/invalid.json
```

No hace falta `.env.example` si no hay secretos. Un `Makefile` es opcional; el README tiene que alcanzar.

## 3. README modelo (esqueleto)

```markdown
# validate-config

CLI que valida un archivo JSON de configuración con `name` (string no vacío)
y `retries` (entero ≥ 0). Exit 0 si es válido, 1 si no.

## Requisitos

Python 3.11+. Sin dependencias de red.

## Cómo correrlo en una máquina limpia

python -m venv .venv
source .venv/bin/activate
pip install -e .
python -m src.validate_config examples/valid.json
python -m src.validate_config examples/invalid.json

## Tests

pip install -e ".[dev]"   # o pytest en requirements-dev
pytest

## Qué valida, y qué no

Valida: archivo existe, JSON parseable, `name` string no vacío, `retries` int ≥ 0.
Fuera de alcance: otros campos, schemas versionados, un daemon.

## Una decisión

Retries tiene que ser un int (no un "0" en string). Lo rechazo con un mensaje
que dice el tipo que llegó. Preferí ser estricto y explícito antes que coercionar.
```

Eso es el tono: cómo correrlo, qué entra, qué no, una decisión. Silver (code quality meta) mira claridad, tests y decisiones, no over-engineering.

## 4. Comportamiento del CLI

| Entrada | Exit | stderr (idea, no un texto sagrado) |
| --- | --- | --- |
| JSON válido | 0 | vacío (o un ok en stdout, si lo documentás; el pedido pide el error en stderr) |
| Archivo inexistente | 1 | no se pudo abrir la ruta |
| JSON roto | 1 | no es JSON válido, con la razón del parser |
| `name` vacío o no string | 1 | `name` tiene que ser un string no vacío |
| `retries` negativo o no int | 1 | `retries` tiene que ser un entero ≥ 0 |

El esqueleto de la función (no es la única implementación válida):

```python
def validate(data: dict) -> list[str]:
    errors = []
    name = data.get("name")
    if not isinstance(name, str) or name.strip() == "":
        errors.append("name must be a non-empty string")
    retries = data.get("retries")
    if not isinstance(retries, int) or isinstance(retries, bool) or retries < 0:
        errors.append("retries must be an integer >= 0")
    return errors
```

(`bool` es subclase de `int` en Python: vale la pena nombrarlo en el README si lo contemplás.)

## 5. Tests mínimos

La consigna pide al menos dos. Mejor, cuatro cortos si llega el tiempo: válido, `name` vacío, `retries` negativo, JSON mal formado (el CLI, no solo la función).

## 6. Self-review de cierre

Antes de entregar, en 10 min, como si fuera la hora de review de un take-home más grande:

- ¿Corre en una máquina limpia siguiendo solo el README?
- ¿Los tests fallan si rompés la validación a propósito?
- ¿Hay un secreto, un `TODO` ruidoso, o un alcance de más?
- ¿Dejaste una decisión escrita?

---

[← Anterior: Índice de ejemplos](README.md) · [Siguiente → Take-home](../README.md)

