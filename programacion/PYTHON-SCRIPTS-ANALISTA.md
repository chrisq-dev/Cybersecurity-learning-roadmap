---
title: "5 scripts de Python para analistas de seguridad"
description: "Cinco scripts de Python para analistas: parsear logs, extraer IOCs, revisar cabeceras, consultar APIs y generar reportes reproducibles y seguros."
level: "inicial"
content_type: "guia"
updated: "2026-12-30"
reviewed: "2026-12-30"
reviewed_against: "Documentación oficial de Python 3 y requests consultada el 2026-12-30"
official_sources:
  - title: "Python 3 Documentation"
    url: "https://docs.python.org/3/"
  - title: "Python csv module"
    url: "https://docs.python.org/3/library/csv.html"
  - title: "Python json module"
    url: "https://docs.python.org/3/library/json.html"
  - title: "Requests Documentation"
    url: "https://requests.readthedocs.io/en/latest/"
related:
  - "programacion/FUNDAMENTOS-PYTHON-SEGURIDAD"
  - "programacion/LOGS-JSON-CSV-APIS"
  - "programacion/BASH-SEGURIDAD"
---
# 5 scripts de Python para analistas de seguridad

## Objetivo de esta Guía

Construir cinco scripts de Python útiles para el día a día de un analista: resumir logs de acceso, extraer indicadores, revisar cabeceras, consultar una API y generar un reporte reproducible. Cada script se explica paso a paso, con énfasis en validar los datos de entrada, manejar errores y no exponer secretos. Todos los ejemplos se practican con archivos propios o de laboratorio.

## Cómo estructurar scripts de analista

Un analista de seguridad no escribe programas para venderlos: escribe herramientas pequeñas que le ahorran tiempo y reducen errores en tareas repetitivas. Revisar un archivo de log de acceso, sacar indicadores de un correo, comprobar cabeceras, consultar un servicio de reputación o preparar un reporte son tareas que se hacen muchas veces y que casi siempre terminan igual: con alguien copiando resultados entre pestañas. Python permite convertir esas tareas en scripts cortos, legibles y reproducibles.

La idea de esta guía es práctica. Vamos a construir cinco scripts independientes, cada uno de entre treinta y sesenta líneas, con bibliotecas estándar y, en un caso, con `requests`. No necesitas dominar programación avanzada; sí necesitas entender qué entra, qué sale y qué puede salir mal. Si vienes de cero, repasa primero [Python básico: primeros scripts para seguridad](PYTHON-BASICO.md) y [Fundamentos de Python para seguridad](FUNDAMENTOS-PYTHON-SEGURIDAD.md). Si ya escribes scripts y quieres profundizar en el tratamiento de datos, [Logs, JSON, CSV y APIs](LOGS-JSON-CSV-APIS.md) amplía lo que veremos aquí.

Todos los ejemplos se ejecutan sobre archivos propios o de laboratorio. Los datos de los ejemplos usan direcciones de documentación y dominios reservados. No apuntes los scripts a sistemas ajenos, no proceses datos personales reales en tu equipo personal y no pegues tokens en el código.

### La estructura mínima que conviene repetir

Casi todos los scripts de estas características comparten un esqueleto. Primero se importan las bibliotecas. Después se definen constantes y funciones pequeñas, cada una con una sola responsabilidad. Al final hay un bloque `main()` que lee argumentos, llama a las funciones y escribe el resultado. La guarda `if __name__ == "__main__":` hace que el script se ejecute solo cuando lo lanzas directamente, algo importante si más adelante quieres importar una función desde otro script.

Un detalle que marca la diferencia entre un script de juguete y uno fiable es el manejo de errores. Si el archivo no existe, si una línea está corrupta o si una API responde con un error, el script debe decirlo con claridad y terminar de forma controlada, no reventar con una traza ilegible. En esta guía verás tres mecanismos para eso: `argparse` para los argumentos, `logging` para los mensajes y `try`/`except` para los fallos previsibles.

### La regla de los datos que no son de confianza

Todo archivo que entra a un script de análisis hay que tratarlo como dato no confiable. Un log puede contener líneas gigantes, caracteres de control, secuencias que parecen comandos o texto diseñado para romper tu expresión regular. Por eso: limita el tamaño de lectura, aplica expresiones regulares acotadas, no uses `eval()` ni `exec()` sobre contenido leído, no construyas comandos de shell con texto del archivo y no ejecutes ni abras adjuntos. Estas reglas se aplican igual a logs, correos, cabeceras HTTP y respuestas de una API.

## Script 1: resumir un log de acceso web

El primer script lee un log de acceso en formato combinado, como el que genera un servidor web, y resume qué direcciones IP aparecen más y qué códigos de error se repiten. El formato combinado separa los campos con espacios, pero la ruta y el agente de usuario pueden contener espacios, así que no conviene partirlo con `split()`: una expresión regular con grupos nombrados es más legible y robusta.

```python
import argparse
import re
from collections import Counter
from pathlib import Path

LINEA = re.compile(
    r'(?P<ip>\S+) \S+ \S+ \[(?P<fecha>[^\]]+)\] '
    r'"(?P<metodo>[A-Z]+) (?P<ruta>\S+) [^"]*" '
    r'(?P<estado>\d{3}) (?P<bytes>\d+|-)'
)

def analizar(ruta: Path):
    ips, errores = Counter(), Counter()
    validas = 0
    with ruta.open(encoding="utf-8", errors="replace") as archivo:
        for linea in archivo:
            m = LINEA.match(linea)
            if not m:
                continue
            validas += 1
            ips[m["ip"]] += 1
            if m["estado"].startswith(("4", "5")):
                errores[(m["ip"], m["estado"])] += 1
    return validas, ips, errores

def main():
    p = argparse.ArgumentParser(description="Resumen de un log de acceso web")
    p.add_argument("log", type=Path, help="Archivo de log en formato combinado")
    p.add_argument("--top", type=int, default=10, help="Cuantas entradas mostrar")
    args = p.parse_args()
    if not args.log.is_file():
        raise SystemExit(f"No existe el archivo: {args.log}")
    validas, ips, errores = analizar(args.log)
    print(f"Lineas validas: {validas}")
    print("IPs con mas actividad:")
    for ip, n in ips.most_common(args.top):
        print(f"  {ip:40} {n}")
    print("IPs con mas errores 4xx/5xx:")
    for (ip, estado), n in errores.most_common(args.top):
        print(f"  {ip:40} {estado} {n}")

if __name__ == "__main__":
    main()
```

Puntos clave del código. `Counter` cuenta ocurrencias sin que tengas que llevar la cuenta a mano. La expresión regular usa `re.match` anclado al inicio de la línea, así que las líneas que no cumplen el formato se ignoran y se cuentan solo las válidas. `errors="replace"` evita que un byte corrupto detenga la lectura. Y el diccionario `errores` usa una tupla `(ip, estado)` como clave, lo que permite separar, por ejemplo, un 401 de un 500.

Qué interpretar y qué no: una IP con muchos 404 puede ser un escáner o un buscador; una con muchos 401 o 403 puede indicar intentos de acceso o simplemente usuarios que escriben mal la contraseña. El script cuenta, no concluye. Si necesitas ver el detalle de una IP concreta, añade un filtro `--ip` y muestra las líneas correspondientes. Para logs que no están en este formato, como logs JSON de un proxy o de WAF, el enfoque cambia: se carga cada línea con `json.loads` y se accede a los campos por nombre. Puedes ver ese caso en [Logs, JSON, CSV y APIs](LOGS-JSON-CSV-APIS.md).

## Script 2: extraer y normalizar indicadores (IOCs)

El segundo script recibe un archivo de texto, por ejemplo el cuerpo de un correo sospechoso o unas notas de investigación, y extrae direcciones IP, dominios y hashes. La parte importante no es la extracción, sino la normalización: convertir todo a minúsculas, descartar IP privadas o reservadas, quitar duplicados y ordenar el resultado para que dos ejecuciones distintas produzcan el mismo archivo. Eso es lo que hace que el IOC sea útil y comparable.

```python
import csv
import ipaddress
import json
import re
from pathlib import Path

IP = re.compile(r"\b(?:\d{1,3}\.){3}\d{1,3}\b")
DOMINIO = re.compile(
    r"\b(?:[a-z0-9]"
    r"(?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}\b",
    re.IGNORECASE,
)
HASH = re.compile(r"\b(?:[a-f0-9]{64}|[a-f0-9]{40}|[a-f0-9]{32})\b", re.IGNORECASE)
DOMINIOS_IGNORADOS = {"example.com", "ejemplo.com"}

def extraer(texto: str):
    ips = set()
    for candidata in IP.findall(texto):
        try:
            direccion = ipaddress.ip_address(candidata)
        except ValueError:
            continue
        if not (direccion.is_private or direccion.is_loopback
                or direccion.is_reserved or direccion.is_multicast):
            ips.add(str(direccion))
    dominios = {d.lower().rstrip(".") for d in DOMINIO.findall(texto)}
    dominios -= DOMINIOS_IGNORADOS
    hashes = {h.lower() for h in HASH.findall(texto)}
    return ips, dominios, hashes

def guardar(ips, dominios, hashes, salida_csv: Path, salida_json: Path):
    filas = ([("ip", v) for v in sorted(ips)] +
             [("dominio", v) for v in sorted(dominios)] +
             [("hash", v) for v in sorted(hashes)])
    with salida_csv.open("w", newline="", encoding="utf-8") as f:
        escritor = csv.writer(f)
        escritor.writerow(["tipo", "valor"])
        escritor.writerows(filas)
    salida_json.write_text(
        json.dumps({"ip": sorted(ips), "dominio": sorted(dominios),
                    "hash": sorted(hashes)}, indent=2, ensure_ascii=False),
        encoding="utf-8")

texto = Path("muestra.txt").read_text(encoding="utf-8", errors="replace")
ips, dominios, hashes = extraer(texto)
guardar(ips, dominios, hashes, Path("iocs.csv"), Path("iocs.json"))
print(f"IP: {len(ips)} | Dominios: {len(dominios)} | Hashes: {len(hashes)}")
```

La biblioteca `ipaddress` valida cada candidata y clasifica su rango, algo mucho más fiable que una expresión regular sola. El módulo `csv` escribe las comillas y los saltos de línea según el estándar cuando el valor los necesita, y `json.dumps` con `ensure_ascii=False` conserva las tildes. Fíjate en que las claves del JSON y las filas del CSV salen ordenadas: eso permite comparar dos ejecuciones con `diff` y detectar si apareció un indicador nuevo.

Límites que debes conocer. La expresión regular de dominios también puede capturar nombres de archivo con extensión, como `informe.pdf`, o fragmentos de direcciones de correo. Por eso conviene revisar siempre la salida antes de usarla y, si el volumen es alto, filtrar por una lista de extensiones de archivo conocidas o validar contra una lista de dominios permitidos. Los hashes identifican contenido, no malicia: un SHA-256 de un documento legítimo es un indicador válido, pero no significa nada por sí solo. Y si el texto viene con indicadores «desarmados» (por ejemplo `hxxp://` o `[.]`), tendrás que normalizarlos antes de extraerlos, con una función explícita que documente esa transformación.

## Script 3: revisar cabeceras de correo o HTTP

El tercer script abre un correo guardado como `.eml` y muestra las cabeceras que más se consultan en un análisis: remitente visible, `Reply-To`, `Return-Path`, asunto, número de saltos `Received`, resultados de autenticación y nombres de adjuntos. No descarga nada, no abre enlaces y no ejecuta adjuntos; solo lee el archivo con la biblioteca estándar `email`.

```python
from email import policy
from email.parser import BytesParser
from email.utils import parseaddr
from pathlib import Path

def dominio_de(valor: str) -> str:
    _, direccion = parseaddr(valor or "")
    return direccion.rpartition("@")[2].lower()

def revisar(ruta: Path) -> dict:
    with ruta.open("rb") as f:
        msg = BytesParser(policy=policy.default).parse(f)
    recibidos = msg.get_all("Received", [])
    autenticacion = msg.get_all("Authentication-Results", [])
    return {
        "from": str(msg.get("From", "")),
        "dominio_from": dominio_de(str(msg.get("From", ""))),
        "reply_to": str(msg.get("Reply-To", "")),
        "dominio_reply_to": dominio_de(str(msg.get("Reply-To", ""))),
        "return_path": str(msg.get("Return-Path", "")),
        "asunto": str(msg.get("Subject", "")),
        "saltos_received": len(recibidos),
        "autenticacion": [str(a) for a in autenticacion],
        "adjuntos": [parte.get_filename() for parte in msg.iter_attachments()],
    }

info = revisar(Path("correo_reportado.eml"))
for clave, valor in info.items():
    print(f"{clave}: {valor}")
```

Este script no emite un veredicto; te da los datos para emitirlo. Una diferencia entre el dominio de `From` y el de `Reply-To` es una señal que merece revisión, pero muchas listas de correo legítimas la usan. La ausencia de `Authentication-Results` puede deberse a que el archivo se exportó sin las cabeceras que añade el servidor receptor, no a que el correo no esté autenticado. Los resultados `spf`, `dkim` o `dmarc` que aparezcan en esa cabecera describen el mensaje tal como llegó a tu servidor, no una verdad absoluta sobre el remitente. El análisis completo de esta materia corresponde a la guía de [análisis de phishing](../email-security/ANALISIS-PHISHING.md).

Una precaución importante: `get_filename()` devuelve el nombre declarado por el remitente y puede contener rutas o caracteres extraños. No uses ese valor para construir una ruta en disco. Si necesitas guardar un adjunto, hazlo en un directorio aislado y con un nombre generado por ti, nunca con el nombre que propone el correo. Y si solo quieres revisar cabeceras HTTP, el enfoque es aún más sencillo: guarda la respuesta cruda en un archivo de texto y procesa las líneas hasta la primera línea en blanco, separando cada cabecera por el primer signo de dos puntos.

## Script 4: consultar una API con tokens, límites y errores

El cuarto script consulta una API HTTP. Es el más delicado porque implica credenciales, red y un servicio que puede fallar o limitar tu volumen de peticiones. El patrón que se muestra usa `requests.Session` para reutilizar la conexión, lee el token de una variable de entorno, aplica tiempos de espera y reintenta de forma acotada cuando recibe errores temporales.

```python
import os
import time
import requests

BASE = "https://api.example.com/v1"  # Sustituye por la URL autorizada de tu proveedor

def crear_sesion() -> requests.Session:
    token = os.environ.get("API_TOKEN")
    if not token:
        raise SystemExit("Define la variable de entorno API_TOKEN")
    sesion = requests.Session()
    sesion.headers.update({
        "Authorization": f"Bearer {token}",
        "Accept": "application/json",
        "User-Agent": "analista-scripts/1.0",
    })
    return sesion

def consultar(sesion, ruta, params=None, intentos=3):
    for intento in range(intentos):
        try:
            r = sesion.get(BASE + ruta, params=params, timeout=(5, 15))
        except requests.Timeout:
            time.sleep(2 ** intento)
            continue
        if r.status_code == 429:
            espera = float(r.headers.get("Retry-After", 2 ** intento))
            time.sleep(min(espera, 60))
            continue
        if r.status_code >= 500:
            time.sleep(2 ** intento)
            continue
        r.raise_for_status()
        return r.json()
    raise RuntimeError(f"Sin respuesta valida tras {intentos} intentos: {ruta}")

# Uso de ejemplo (solo contra una API que tengas autorización de consultar)
# sesion = crear_sesion()
# datos = consultar(sesion, "/indicadores", params={"valor": "192.0.2.10"})
# print(datos)
```

Hay varias decisiones de diseño que conviene entender. El token se lee de `API_TOKEN`, que puedes definir en tu terminal con `export API_TOKEN=...` o en PowerShell con `$env:API_TOKEN = "..."`, y nunca se escribe en el archivo. `timeout=(5, 15)` separa el tiempo máximo de conexión y el de lectura: sin timeout, una petición puede quedarse colgada indefinidamente. El reenvío solo se aplica a errores de red, tiempos de espera, respuestas 429 y errores 5xx, con una espera creciente y un máximo de intentos. Los errores 4xx distintos de 429, como un 401 por token inválido o un 404, no se reintentan: se lanza la excepción con `raise_for_status()`.

Respeta siempre las condiciones de uso de la API y sus límites de volumen. Si el servicio devuelve `Retry-After`, respétalo; si no lo hace, la espera exponencial acotada es una aproximación razonable. Para muchos indicadores, consulta en lote si la API lo permite en lugar de hacer una petición por elemento, y guarda los resultados en caché local para no repetir consultas. Y no envíes a la API datos confidenciales de tu organización ni indicadores de clientes sin comprobar antes la política interna y los términos del proveedor. En un laboratorio, practica primero contra un servidor local propio, como el que se describe en [Laboratorio web con Juice Shop](../laboratorios/LAB-WEB-JUICE-SHOP.md), o contra una API de pruebas que hayas montado tú.

## Script 5: generar un reporte en Markdown y CSV

El último script toma una lista de hallazgos en JSON, por ejemplo la salida de los scripts anteriores o las notas estructuradas de un triage, y genera dos entregables: una tabla en Markdown para leer y un CSV para filtrar en una hoja de cálculo. La idea es que el reporte se regenere siempre desde los datos, no que se edite a mano y se desincronice.

```python
import csv
import json
from pathlib import Path

CAMPOS = ("id", "titulo", "severidad", "activo", "estado")

def cargar(ruta: Path) -> list[dict]:
    datos = json.loads(ruta.read_text(encoding="utf-8"))
    if not isinstance(datos, list):
        raise ValueError("El JSON debe contener una lista de hallazgos")
    return datos

def celda(valor) -> str:
    return str(valor if valor is not None else "").replace("|", "\\|").replace("\n", " ")

def generar_markdown(hallazgos: list[dict]) -> str:
    lineas = ["# Reporte de hallazgos", "", "| ID | Titulo | Severidad | Activo | Estado |",
              "| --- | --- | --- | --- | --- |"]
    for h in hallazgos:
        lineas.append("| " + " | ".join(celda(h.get(c)) for c in CAMPOS) + " |")
    return "\n".join(lineas) + "\n"

def generar_csv(hallazgos: list[dict], destino: Path) -> None:
    with destino.open("w", newline="", encoding="utf-8") as f:
        escritor = csv.DictWriter(f, fieldnames=CAMPOS, extrasaction="ignore")
        escritor.writeheader()
        escritor.writerows(hallazgos)

hallazgos = cargar(Path("hallazgos.json"))
Path("reporte.md").write_text(generar_markdown(hallazgos), encoding="utf-8")
generar_csv(hallazgos, Path("reporte.csv"))
print(f"Hallazgos incluidos: {len(hallazgos)}")
```

El escape de la barra vertical (`|`) y de los saltos de línea evita que un título con ese carácter rompa la tabla Markdown. `extrasaction="ignore"` hace que las columnas adicionales del JSON no detengan la escritura del CSV. Fíjate también en `newline=""` al abrir el CSV: es la forma recomendada por la documentación de Python para que el módulo `csv` controle los finales de línea y no aparezcan filas en blanco. En un caso real, valida que los campos esperados existan y que la severidad pertenezca a un conjunto conocido antes de publicar el reporte.

## Buenas prácticas: argumentos, registro y secretos

Los cinco scripts anteriores se pueden mejorar con hábitos sencillos. Empieza por `argparse` en lugar de leer rutas escritas a mano: hace que el uso del script sea explícito, genera ayuda automática con `--help` y convierte el tipo de dato, como `Path` o `int`. Añade `logging` en vez de `print` cuando el script vaya a crecer o a ejecutarse de forma programada; con `logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")` obtienes fecha, nivel y mensaje, y puedes enviarlo a un archivo.

No escribas secretos en el código ni en archivos que subas a un repositorio. Usa variables de entorno, el llavero del sistema o un gestor de secretos de tu organización, y añade al `.gitignore` los archivos `.env`, las salidas con datos reales y los entornos virtuales. Valida las entradas: comprueba que una ruta existe y es un archivo, limita el tamaño que vas a leer, define un número máximo de líneas o de elementos y controla los tiempos de espera de red. No ejecutes contenido no confiable: nada de `eval`, `exec`, `pickle.loads` sobre archivos ajenos ni `subprocess` con `shell=True` y texto proveniente de un log.

Trabaja siempre dentro de un entorno virtual para no mezclar dependencias entre proyectos. En Windows y Linux los pasos son equivalentes:

```text
python -m venv .venv
.venv\Scripts\activate        (Windows PowerShell)
source .venv/bin/activate     (Linux o macOS)
pip install requests
pip freeze > requirements.txt
```

Cuando el script dependa de una biblioteca, fija la versión en `requirements.txt` y anota por qué la usas. La biblioteca estándar cubre más de lo que parece: `ipaddress`, `csv`, `json`, `email`, `re`, `pathlib`, `argparse`, `logging` y `collections` resuelven los cinco scripts sin instalar nada. Añade dependencias cuando aporten algo claro, como `requests` para HTTP, y revisa que tengan mantenimiento y licencia compatible. Si viajas a un entorno sin internet, esos cinco scripts siguen funcionando igual salvo la consulta a la API.

## Cómo documentar y compartir los scripts

Un script propio se entiende hoy; dentro de tres meses, no. Dedica un README corto por script o por carpeta con cinco apartados: qué problema resuelve, qué necesita (versión de Python, dependencias, variables de entorno), cómo se ejecuta con un ejemplo, qué salida produce y qué limitaciones tiene. Añade en el propio archivo una cadena de documentación al inicio que explique lo mismo en dos o tres líneas, y comentarios solo donde el código no sea evidente por sí mismo.

Si publicas en GitHub, no subas nunca datos reales de incidentes, volcados de correo, tokens ni direcciones internas. Prepara datos de ejemplo anonimizados con los rangos de documentación (`192.0.2.0/24`, `198.51.100.0/24`, `203.0.113.0/24`) y dominios como `example.com` o `lab.local`. Incluye un archivo `.gitignore` y, si es posible, una licencia. Un buen repositorio de portafolio no es el que tiene más líneas, sino el que otra persona puede clonar, entender y ejecutar en cinco minutos. Para ideas sobre qué proyectos publicar, consulta [Proyectos de portafolio](../empleabilidad/PROYECTOS-PORTAFOLIO.md).

## Límites y cuándo usar librerías

Python no es la respuesta a todo. Para procesar un archivo de decenas de miles de líneas, un script como los anteriores tarda poco y es perfecto. Para cientos de millones de eventos necesitas un SIEM, un motor de búsqueda o un motor de procesamiento distribuido, no un bucle en Python. Para tareas de sistema muy simples, un comando de PowerShell o de [Bash para seguridad](BASH-SEGURIDAD.md) puede ser más directo. La elección razonable depende del volumen, de la frecuencia y de quién va a mantener el código.

Tampoco es buena idea tratar de parsear formatos complejos a mano si existe una biblioteca mantenida que ya lo hace: correos MIME, CSV con comillas, JSON con fechas, XML con espacios de nombres o protocolos de red. La biblioteca estándar y las bibliotecas de confianza reducen errores y vulnerabilities de parsing. Eso sí, mantén actualizadas las dependencias y revisa qué permites instalar en el equipo desde el que analizas. Un `pip install` de un paquete desconocido es también una decisión de seguridad.

Con esto tienes un punto de partida realista: cinco herramientas pequeñas, un conjunto de hábitos para que sean seguras y reproducibles, y un criterio claro para saber cuándo un script casero ya no es suficiente. El siguiente paso es adaptar uno de ellos a una necesidad tuya, probarlo con datos de laboratorio y documentarlo.

## Criterio de Dominio (Autoevaluación)

1. ¿Por qué conviene tratar los logs y los correos como datos no confiables, y qué prácticas concretas aplicas para hacerlo?
2. ¿Qué ventaja aporta `ipaddress` frente a una expresión regular simple al extraer direcciones IP?
3. ¿Cómo evitarías hardcodear un token de API y qué harías si una petición recibe un error 429?
4. ¿Por qué el script de cabeceras no debería usar el nombre de adjunto que propone el correo para guardar archivos?
5. ¿Qué diferencia hay entre generar el reporte desde JSON y editar el reporte a mano, y por qué importa para la reproducibilidad?
6. ¿En qué casos un script de Python deja de ser la herramienta adecuada y qué alternativa usarías?

## Sigue aprendiendo

- [Fundamentos de Python para seguridad](FUNDAMENTOS-PYTHON-SEGURIDAD.md): bases del lenguaje aplicadas a tareas defensivas.
- [Logs, JSON, CSV y APIs](LOGS-JSON-CSV-APIS.md): tratamiento de datos estructurados y consumo de servicios.
- [Bash para seguridad](BASH-SEGURIDAD.md): el enfoque de línea de comandos en Linux para tareas complementarias.
