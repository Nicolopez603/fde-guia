[fde](../../../README.md) › [Práctica](../../README.md) › [Take-home](../README.md) › [Ejemplos](README.md) › **Estructura de entrega**

# Ejemplo: cómo organizar la entrega de un trabajo para casa chico

Es el calentamiento de la [consigna](../ejercicios/nivel-1/06-mini-cli.md). Hay que armar un programa de línea de comandos (un CLI, *command-line interface*: algo que se corre desde la terminal) llamado `validate-config`. El programa lee un archivo JSON y controla dos campos: `name`, que tiene que ser un texto no vacío, y `retries`, que tiene que ser un número entero igual o mayor que cero. Si el archivo está bien, el programa termina con código de salida `0`; si no, termina con `1` y muestra un mensaje claro en la salida de errores (*stderr*). Además pide un README, pruebas automáticas, y que funcione en una computadora recién preparada. Tenés de 60 a 90 minutos.

> [!NOTE]
> **El ejercicio es inventado.** Esto muestra cómo organizar la entrega, no es el trabajo para casa de ElevenLabs ni de Sierra. Tampoco necesitás una clave de API ni un archivo `.env` con secretos: la consigna lo aclara.

> [!WARNING]
> **La solución está abajo.** Si vas a hacerlo en 60 a 90 minutos, hacé tu entrega primero y después compará cómo la organizaste.

## Qué entregar

- El programa, que tiene que andar en una computadora recién preparada siguiendo solo las instrucciones del README. Puede ser en Python o en TypeScript; acá el esqueleto está en Python.
- Al menos dos pruebas: una con un archivo válido y otra con uno inválido.
- Los mensajes de error en la salida de errores y los códigos de salida 0 y 1.
- Un README que diga cómo instalarlo, cómo correrlo, qué controla, qué quedó afuera y una decisión que tomaste.
- Nada de secretos, y nada que no te hayan pedido: no es un validador de JSON que sirva para cualquier archivo.

## Cómo se ven las carpetas del repositorio

```
validate-config/
  README.md
  pyproject.toml          # o requirements.txt, pero uno solo
  src/validate_config.py
  tests/test_validate_config.py
  examples/valid.json
  examples/invalid.json
```

No hace falta un `.env.example` (el archivo que muestra qué secretos configurar) porque no hay secretos. Un `Makefile` con atajos es opcional: el README solo tiene que alcanzar.

## Un README de ejemplo

```markdown
# validate-config

Programa de línea de comandos que controla un archivo JSON de configuración:
`name` tiene que ser un texto no vacío y `retries` un entero mayor o igual a 0.
Termina con código 0 si el archivo es válido y con 1 si no.

## Requisitos

Python 3.11 o más nuevo. No necesita conexión a internet.

## Cómo correrlo en una computadora recién preparada

python -m venv .venv
source .venv/bin/activate
pip install -e .
python -m src.validate_config examples/valid.json
python -m src.validate_config examples/invalid.json

## Pruebas

pip install -e ".[dev]"   # o instalar pytest desde requirements-dev.txt
pytest

## Qué controla y qué no

Controla: que el archivo exista, que sea un JSON válido, que `name` sea un texto
no vacío y que `retries` sea un entero mayor o igual a 0.
Queda afuera: otros campos, versiones del formato y correrlo como servicio.

## Una decisión

`retries` tiene que ser un número entero; el texto "0" no vale. Lo rechazo con un
mensaje que dice qué tipo de dato llegó. Preferí ser estricto y claro antes que
convertir el dato por mi cuenta.
```

Ese es el tono: cómo correrlo, qué incluye, qué no y una decisión explicada. En un trabajo para casa se mira que sea claro, que tenga pruebas y que las decisiones estén justificadas, no que esté sobrediseñado.

## Cómo se comporta el programa

| Entrada | Código de salida | Mensaje de error (orientativo, no tiene que ser textual) |
| --- | --- | --- |
| JSON válido | 0 | Ninguno. Si querés, un «ok» en la salida normal, siempre que lo documentes |
| El archivo no existe | 1 | No se pudo abrir el archivo |
| El JSON está roto | 1 | No es un JSON válido, con el motivo que da Python al leerlo |
| `name` vacío o que no es texto | 1 | `name` tiene que ser un texto no vacío |
| `retries` negativo o que no es entero | 1 | `retries` tiene que ser un entero mayor o igual a 0 |

Así puede verse la función que controla los datos (no es la única forma válida):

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

Un detalle que vale la pena contar en el README: en Python, `True` y `False` cuentan como números enteros (`bool` es un tipo particular de `int`). Por eso la función los descarta aparte; si no, `"retries": true` pasaría como válido.

## Pruebas mínimas

La consigna pide al menos dos. Si te alcanza el tiempo, mejor cuatro cortas: un archivo válido, `name` vacío, `retries` negativo y un JSON mal escrito. Esta última conviene probarla corriendo el programa entero, no solo la función.

## Revisión final

Antes de entregar, tomate 10 minutos para revisar como si fueras quien va a corregir:

- ¿Anda en una computadora recién preparada siguiendo solo el README?
- ¿Las pruebas fallan si rompés el control a propósito? Si no fallan, no están probando nada.
- ¿Quedó algún secreto, algún comentario `TODO` que distrae, o algo que no te pidieron?
- ¿Dejaste escrita al menos una decisión con su porqué?

---

[← Anterior: Índice de ejemplos](README.md) · [Siguiente → Take-home](../README.md)

