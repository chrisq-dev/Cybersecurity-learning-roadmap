---
title: "Bash para ciberseguridad: comandos y scripts para analistas"
description: "Bash para ciberseguridad: lectura de logs, filtros con grep, awk y sed, tuberías, permisos y scripts seguros para automatizar tareas de analista."
level: "inicial"
content_type: "guia"
updated: "2026-12-30"
reviewed: "2026-12-30"
reviewed_against: "GNU Bash Manual, GNU Coreutils y ShellCheck consultados el 2026-12-30"
official_sources:
  - title: "GNU Bash Manual"
    url: "https://www.gnu.org/software/bash/manual/"
  - title: "GNU Coreutils Manual"
    url: "https://www.gnu.org/software/coreutils/manual/"
  - title: "ShellCheck"
    url: "https://www.shellcheck.net/"
related:
  - "linux/COMANDOS-BASICOS"
  - "linux/PROCESOS-SERVICIOS-LOGS"
  - "programacion/PYTHON-SCRIPTS-ANALISTA"
---

# Bash para ciberseguridad: comandos y scripts para analistas

## Objetivo de esta guía

Bash es la interfaz de línea de comandos que encontrarás en la mayoría de servidores Linux y en muchos entornos de analista. Para ciberseguridad no necesitas convertirte en ingeniero de software: necesitas leer archivos de log, filtrar líneas, contar patrones, combinar comandos y encapsular esas tareas en scripts reproducibles. Un analista que sabe usar `grep`, `awk`, `sed`, tuberías y bucles resuelve en minutos tareas que a otros les llevan una tarde.

Esta guía parte de lo esencial y avanza hacia un script de triage de logs de autenticación. El enfoque es defensivo y de laboratorio: trabajaremos con archivos de ejemplo y máquinas propias. Si vienes de cero, repasa primero [Comandos básicos de Linux](../linux/COMANDOS-BASICOS.md) y [Procesos, servicios y logs](../linux/PROCESOS-SERVICIOS-LOGS.md). Cuando termines, la guía de [Python para scripts de analista](PYTHON-SCRIPTS-ANALISTA.md) te mostrará cuándo conviene dar el salto a un lenguaje más estructurado.

## Por qué Bash para un analista

Bash brilla cuando el trabajo es pegar comandos cortos y archivos de texto. Un log es texto: líneas con fecha, host, usuario, IP, mensaje. Puedes responder preguntas como "¿qué IP acumula más intentos fallidos?", "¿qué usuarios intentaron iniciar sesión a las 3 de la mañana?" o "¿qué errores nuevos aparecieron tras el cambio?". Con herramientas estándar instaladas en casi cualquier Linux, esas respuestas salen con una tubería.

También es útil para automatizar tareas repetitivas: revisar el espacio en disco, recopilar una lista de servicios, comprimir y rotar logs, enviar un resumen diario o preparar una carpeta de evidencias. No es el mejor lenguaje para procesar JSON complejo, hacer peticiones HTTP con lógica elaborada o construir interfaces. Para eso suele ser mejor Python. La clave es elegir la herramienta adecuada y no forzar Bash más allá de sus límites.

## Anatomía de un script

Un script de Bash es un archivo de texto con comandos que se ejecutan en orden. Empieza con una línea shebang que indica el intérprete y suele incluir una descripción breve. Ejemplo mínimo:

```bash
#!/usr/bin/env bash
# contar_lineas.sh: cuenta líneas de un archivo y muestra el total.

set -euo pipefail

archivo="${1:?Uso: contar_lineas.sh ARCHIVO}"

if [[ ! -f "$archivo" ]]; then
  echo "Error: '$archivo' no es un archivo regular." >&2
  exit 1
fi

total=$(wc -l < "$archivo")
echo "Líneas en $archivo: $total"
```

Guarda el archivo con extensión `.sh`, revisa que no tenga errores de sintaxis con `bash -n contar_lineas.sh` y ejecútalo con `bash contar_lineas.sh /ruta/al/log`. Si quieres ejecutarlo directamente con `./contar_lineas.sh`, dale permiso de ejecución con `chmod +x`. No uses `chmod 777`: los permisos mínimos suficientes son mejores. Para un script propio, `700` o `755` suele ser razonable; para archivos de evidencias, `600`.

La línea `set -euo pipefail` es una convención muy extendida: detiene el script si falla un comando, si una variable no está definida o si falla cualquier comando dentro de una tubería. Tiene matices: a veces un comando puede fallar y quieres manejarlo con un `if` o `|| true`. No lo pongas por inercia; entiende qué hace y adáptalo a tu caso.

## Variables, argumentos y comillas

Las variables se asignan sin espacios alrededor del signo igual: `nombre="valor"`. Para usarlas, escribe `"$nombre"`. Los argumentos posicionales son `$1`, `$2`, `$3`; `$#` es la cantidad y `"$@"` representa todos los argumentos respetando los espacios.

Las comillas son una de las principales fuentes de errores. Regla práctica: entrecomilla siempre las variables que contengan rutas, nombres o datos externos. Sin comillas, un archivo llamado `mi log.txt` se parte en dos argumentos y un valor con `*` puede expandirse como patrón de archivos.

```bash
archivo="$1"
echo "Archivo: $archivo"
```

Para validar argumentos, usa expansiones como `${1:?mensaje}` o condicionales con `[[ -z "$1" ]]`. No asumas que el usuario escribió bien una ruta ni que el archivo existe. Si tu script va a leer un log, comprueba que sea legible y que no sea un directorio.

## Leer logs con grep, awk, sed, cut, sort y uniq

Estas herramientas forman el núcleo del análisis de texto en Bash. `grep` filtra líneas que coinciden con un patrón; `awk` procesa campos y columnas; `sed` sustituye o edita texto; `cut` extrae columnas simples; `sort` ordena; `uniq` cuenta o elimina repetidos. Se combinan con tuberías `|`.

Supón un log de ejemplo `/var/log/auth.log` con líneas como:

```text
Dec 30 03:12:01 lab sshd[1201]: Failed password for analista from 192.0.2.50 port 51234 ssh2
Dec 30 03:12:05 lab sshd[1202]: Accepted password for analista from 192.0.2.10 port 51235 ssh2
```

Para contar intentos fallidos por IP:

```bash
grep "Failed password" auth.log \
  | awk '{for (i=1; i<=NF; i++) if ($i == "from") print $(i+1)}' \
  | sort | uniq -c | sort -rn
```

La expresión de `awk` recorre los campos y, cuando encuentra la palabra `from`, imprime el siguiente. Es más robusto que asumir una posición fija si el formato cambia ligeramente en el nombre del usuario. En logs con `sudo`, `su` o servidores web el patrón es distinto; siempre inspecciona el archivo real antes de escribir el filtro.

Para ver los errores de un log web y contar códigos HTTP:

```bash
awk '$9 ~ /^[45][0-9][0-9]$/ {print $1, $9, $7}' access.log | sort | uniq -c | sort -rn | head -20
```

`awk` usa `$1` para el primer campo y así sucesivamente. Revisa primero el formato de tu log: los logs combinados de Apache o Nginx suelen tener la IP en `$1`, el código de estado en `$9` y la ruta en `$7`.

Con `sed` puedes normalizar o reemplazar texto: `sed 's/error/ERROR/g'`. Con `cut` extraes campos delimitados: `cut -d: -f1,3 /etc/passwd`. Usa `head` y `less` para revisar muestras antes de procesar archivos grandes. Nunca ejecutes un filtro nuevo sobre datos de producción sin probarlo con una copia.

## Bucles, condiciones y funciones

Un bucle `for` recorre una lista o los archivos de un directorio. Para archivos con espacios, usa comillas y expansión glob:

```bash
for archivo in /var/log/lab/*.log; do
  [[ -e "$archivo" ]] || continue
  echo "Procesando $archivo"
done
```

Las condiciones usan `[[ ... ]]`: `-f` archivo regular, `-d` directorio, `-r` legible, `-z` cadena vacía, `-n` cadena no vacía. Para comparar números usa `(( ... ))` o `-lt`, `-eq`. Ejemplo:

```bash
if [[ $# -ne 1 ]]; then
  echo "Uso: $0 ARCHIVO_DE_LOG" >&2
  exit 2
fi
```

Las funciones agrupan lógica reutilizable:

```bash
contar_ip() {
  awk '{for (i=1; i<=NF; i++) if ($i == "from") print $(i+1)}' "$1" \
    | sort | uniq -c | sort -rn
}
```

Documenta cada función con un comentario breve. Si el script crece más de unas decenas de líneas o necesita estructuras de datos complejas, evalúa pasarlo a Python.

## Validar entradas y manejar códigos de salida

Un script de analista suele recibir rutas y patrones. Si los pasa a otro comando sin validar, puede ejecutar algo que no esperas. No uses `eval` con datos del usuario ni construyas comandos por concatenación de texto. Pasa los valores como argumentos entrecomillados.

El código de salida indica éxito (`0`) o error (distinto de cero). Los scripts deben devolver `0` si terminaron bien y un valor distinto si fallaron. Esto importa cuando otro script o un programador de tareas los ejecuta. Para verificaciones usa `set -e` con cuidado y muestra errores en la salida de error estándar (`>&2`).

Si procesas datos que vienen de un servidor, un correo o un archivo descargado, recuerda que son datos no confiables. No los ejecutes con `bash -c`, no los pases a `eval` y no los uses como nombres de archivo sin sanear. Bash no es un buen entorno para ejecutar contenido externo.

## Ejemplo: script de triage de logs de autenticación

El siguiente script de laboratorio resume intentos fallidos por IP y usuarios afectados. Está pensado para ejecutarse sobre un archivo de ejemplo, no para modificar el log.

```bash
#!/usr/bin/env bash
# triage_auth.sh: resume intentos fallidos en un log tipo auth.log.

set -euo pipefail

if [[ $# -ne 1 ]]; then
  echo "Uso: $0 ARCHIVO_DE_LOG" >&2
  exit 2
fi

log="$1"
[[ -r "$log" ]] || { echo "No se puede leer: $log" >&2; exit 1; }

fallidos=$(grep -c "Failed password" "$log" || true)
echo "Total de intentos fallidos: $fallidos"

echo
echo "Top IPs por intentos fallidos:"
grep "Failed password" "$log" \
  | awk '{for (i=1; i<=NF; i++) if ($i == "from") print $(i+1)}' \
  | sort | uniq -c | sort -rn | head -10

echo
echo "Usuarios con más intentos fallidos:"
grep "Failed password" "$log" \
  | awk '{for (i=1; i<=NF; i++) if ($i == "for") {print $(i+1); break}}' \
  | sort | uniq -c | sort -rn | head -10
```

Pruébalo con un archivo de ejemplo creado en tu laboratorio. Luego modifícalo para guardar la salida en CSV con `printf`, añadir una fecha y comprobar que `shellcheck triage_auth.sh` no señala problemas graves. ShellCheck es un analizador estático que detecta errores comunes de Bash como comillas olvidadas, variables sin usar o construcciones frágiles. Instálalo y ejecútalo sobre todos tus scripts.

## Buenas prácticas y límites

- Escribe scripts pequeños y con una sola responsabilidad.
- Usa nombres descriptivos y comenta el propósito y las suposiciones.
- No guardes contraseñas, tokens ni datos personales en el script.
- Prueba con copias o datos de laboratorio, nunca sobre producción sin coordinación.
- Limita la salida con `head`, `wc` o redirección a archivo.
- Registra la fecha y el origen de los datos cuando generes reportes.
- Si necesitas JSON, CSV complejo, APIs o pruebas unitarias, considera Python.

Bash es una herramienta excelente para el trabajo diario de un analista, pero no es un lenguaje de propósito general moderno. Conocer sus límites también es parte de dominarlo.

## Criterio de Dominio (Autoevaluación)

- ¿Qué hace `set -euo pipefail` y en qué caso puede ser conveniente no usarlo?
- ¿Por qué conviene entrecomillar las variables en Bash?
- ¿Cómo contarías intentos fallidos por IP en un `auth.log` de laboratorio?
- ¿Qué diferencia hay entre `grep`, `awk` y `sed` en el análisis de logs?
- ¿Por qué no debes usar `eval` con datos que vienen de un archivo o un usuario?
- ¿Cuándo pasarías un script de Bash a Python?

## Sigue aprendiendo

- [Comandos básicos de Linux](../linux/COMANDOS-BASICOS.md)
- [Procesos, servicios y logs](../linux/PROCESOS-SERVICIOS-LOGS.md)
- [5 scripts de Python para analistas de seguridad](PYTHON-SCRIPTS-ANALISTA.md)
- [PowerShell para analistas](POWERSHELL-ANALISTAS.md)
