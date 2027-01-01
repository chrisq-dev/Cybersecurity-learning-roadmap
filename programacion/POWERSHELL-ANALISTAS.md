---
title: "PowerShell para analistas: comandos y automatización básica"
description: "PowerShell para analistas: objetos, cmdlets, filtros, eventos de Windows y scripts básicos para investigar alertas sin salir de la terminal."
level: "inicial"
content_type: "guia"
updated: "2026-12-30"
reviewed: "2026-12-30"
reviewed_against: "Microsoft PowerShell documentation y guía de eventos de Windows consultadas el 2026-12-30"
official_sources:
  - title: "PowerShell Documentation"
    url: "https://learn.microsoft.com/en-us/powershell/"
  - title: "PowerShell 101"
    url: "https://learn.microsoft.com/en-us/powershell/scripting/learn/ps101/00-introduction"
  - title: "Get-WinEvent"
    url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.diagnostics/get-winevent"
  - title: "Windows Event Log"
    url: "https://learn.microsoft.com/en-us/windows/win32/wes/windows-event-log"
related:
  - "windows-ad/POWERSHELL-EVENTOS"
  - "windows-ad/FUNDAMENTOS-WINDOWS-AD"
  - "programacion/BASH-SEGURIDAD"
---
# PowerShell para analistas: comandos y automatización básica

## Objetivo de esta Guía

Aprender a usar PowerShell como analista de seguridad: consultar procesos, servicios, conexiones y eventos de Windows, filtrar objetos con tuberías y encapsular comprobaciones repetitivas en scripts claros y seguros. La guía está pensada para quien trabaja o practica en entornos Windows y quiere investigar alertas sin salir de la terminal, usando únicamente equipos propios, de laboratorio o con autorización explícita.

## Por qué PowerShell para analistas

Si trabajas en un entorno con Windows, tarde o temprano vas a necesitar revisar quién inició sesión, qué proceso se ejecutó, qué servicio se instaló o qué conexión de red está abierta. Puedes hacerlo con la interfaz gráfica, el Visor de eventos y el Administrador de tareas, pero esa vía es lenta, difícil de repetir y casi imposible de documentar con precisión. PowerShell resuelve ese problema: es una consola y un lenguaje de scripting que permite consultar el sistema, filtrar la información y dejar el procedimiento escrito para que otra persona lo ejecute igual que tú.

PowerShell viene instalado de serie en Windows y también existe como herramienta multiplataforma en su versión moderna, PowerShell 7. Para un analista de seguridad su valor principal es que accede de forma directa a fuentes nativas del sistema: registros de eventos, procesos, servicios, conexiones TCP, tareas programadas, objetos de Active Directory y, con los módulos adecuados, a plataformas externas. Todo eso se puede combinar en una sola tubería y exportar a CSV o JSON para adjuntarlo como evidencia.

Esta guía no pretende convertirte en desarrollador. Busca que puedas leer una alerta, abrir una terminal, escribir comandos de solo lectura, entender qué te devuelven y automatizar las comprobaciones que repites cada día. Todos los ejemplos están pensados para ejecutarse en un equipo propio, en un laboratorio o en un entorno sobre el que tengas autorización explícita. Si trabajas con PowerShell en Windows y quieres profundizar en el análisis de eventos, complementa esta lectura con [PowerShell y eventos de Windows](../windows-ad/POWERSHELL-EVENTOS.md).

## Cmdlets y objetos: pensar en datos, no en texto

El vocabulario básico de PowerShell son los *cmdlets* (se pronuncia «comand-let»). Son comandos integrados que siguen el patrón Verbo-Sustantivo: `Get-Process`, `Get-Service`, `Get-ChildItem` o `Get-WinEvent`. El verbo indica la acción, casi siempre `Get` para consultar, `Set` para modificar, `New` para crear, `Remove` para eliminar, `Start` y `Stop` para controlar. El sustantivo indica sobre qué actúan. Si conoces un cmdlet, puedes adivinar muchos otros, y `Get-Command` te ayuda a descubrir qué está disponible.

La diferencia más importante frente a una consola tradicional es que PowerShell no trabaja principalmente con texto, sino con objetos. Cuando ejecutas `Get-Process`, no recibes una tabla de letras: recibes una colección de objetos, uno por proceso, y cada objeto tiene propiedades como `Id`, `ProcessName`, `Path`, `Company` o `CPU`. En pantalla se muestra una tabla porque PowerShell formatea los objetos para que sean legibles, pero debajo siguen siendo datos estructurados que puedes filtrar, ordenar y recorrer.

Puedes comprobar esa diferencia con dos comandos de exploración. `Get-Help` explica cómo se usa un cmdlet, y `Get-Member` muestra qué tipo de objeto tienes delante y qué propiedades y métodos contiene:

```powershell
Get-Help Get-WinEvent -Examples
Get-Process | Get-Member
```

Con `Get-Help NombreDelCmdlet -Online` abres la documentación oficial actualizada, siempre que el equipo tenga acceso a internet. Para trabajo sin conexión, `-Examples` y `-Parameter` suelen ser suficientes. `Get-Member` es el comando que más veces vas a repetir cuando explores: antes de filtrar por una propiedad, comprueba que esa propiedad existe y cómo se llama exactamente.

Un primer ejemplo de lo anterior: si quieres saber qué servicios están detenidos, no necesitas recortar texto con herramientas externas. Pides los objetos de servicio y filtras por su propiedad `Status`:

```powershell
Get-Service | Where-Object Status -eq 'Stopped'
```

La tabla siguiente resume el cambio de mentalidad entre una consola de texto clásica y PowerShell:

| Tarea | Enfoque de texto (estilo Bash) | Enfoque de PowerShell |
| --- | --- | --- |
| Listar procesos | `ps aux` y leer columnas | `Get-Process` y leer propiedades |
| Filtrar | `grep`, `awk`, `cut` | `Where-Object` sobre propiedades |
| Elegir campos | `awk '{print $1,$2}'` | `Select-Object Prop1, Prop2` |
| Agrupar y contar | `sort` y `uniq -c` | `Group-Object` y `Measure-Object` |
| Resultado | Líneas de texto | Objetos reutilizables |

## La tubería: filtrar, seleccionar, ordenar y agrupar

La tubería o *pipeline* es el mecanismo que conecta un cmdlet con el siguiente mediante el símbolo `|`. El resultado del primero se pasa al segundo como objetos, no como texto. Esto permite construir consultas legibles que se leen de izquierda a derecha, como una frase: obtén esto, quédate con aquello, ordena y muestra.

Los cmdlets que más vas a usar en análisis son cuatro. `Where-Object` filtra objetos según una condición. `Select-Object` elige propiedades, limita la cantidad de resultados o añade columnas calculadas. `Sort-Object` ordena por una o varias propiedades. `Group-Object` agrupa por un valor y cuenta cuántos elementos hay en cada grupo. A ellos se suman `Measure-Object`, que calcula totales, medias, máximos y mínimos, y `ForEach-Object`, que ejecuta una acción por cada elemento.

```powershell
# Servicios que no están en ejecución, ordenados por nombre
Get-Service | Where-Object Status -ne 'Running' | Sort-Object Name

# Cinco procesos que más CPU han consumido, solo con las columnas útiles
Get-Process | Sort-Object CPU -Descending | Select-Object -First 5 ProcessName, Id, CPU

# Conexiones establecidas agrupadas por proceso
Get-NetTCPConnection -State Established |
    Group-Object OwningProcess |
    Sort-Object Count -Descending |
    Select-Object -First 10
```

La sintaxis de `Where-Object` admite dos formas. La abreviada, `Where-Object Propiedad -eq Valor`, es cómoda para una sola comparación. La de bloque de script, `Where-Object { $_.Propiedad -eq Valor }`, permite condiciones compuestas con `-and`, `-or`, paréntesis y operadores como `-like` (comodines), `-match` (expresión regular) o `-contains`. Dentro del bloque, `$_` representa el objeto actual de la tubería. Los operadores de comparación de PowerShell no son los mismos que en otros lenguajes: se escriben con guion (`-eq`, `-ne`, `-gt`, `-lt`, `-ge`, `-le`) y no distinguen mayúsculas de minúsculas salvo que añadas el prefijo `c`, como `-ceq`.

Dos detalles prácticos evitan confusión. Primero, los resultados se muestran por pantalla con un formato que a veces oculta propiedades; si necesitas ver todo, envía la salida a `Format-List *` o mejor aún guárdala en CSV. Segundo, la tubería puede devolver nada sin que sea un error: si ningún servicio cumple el filtro, la salida estará vacía. Que no aparezca nada es información, pero conviene saber distinguirlo de un fallo del comando. Para eso está la variable `$?` y el parámetro `-ErrorAction`, que verás más adelante.

## Variables, condiciones y bucles

Una variable en PowerShell se declara con el símbolo `$` y no necesita tipo explícito: `$equipo = 'SRV-LAB-01'`. Puede guardar un número, una cadena, una fecha, un objeto o una colección. Las cadenas simples (`'texto'`) no interpretan variables; las dobles (`"texto $variable"`) sí lo hacen. Para saber de qué tipo es un valor, usa `$valor.GetType().Name`.

Las condiciones tienen la forma `if`, `elseif` y `else`. Un uso típico en un script de análisis es comprobar si un fichero existe antes de leerlo o si un comando devolvió resultados antes de contar:

```powershell
$ruta = 'C:\evidencia\eventos.csv'
if (Test-Path -Path $ruta) {
    $filas = Import-Csv -Path $ruta
    Write-Output "Registros cargados: $($filas.Count)"
} else {
    Write-Warning "No existe el archivo: $ruta"
}
```

Los bucles más frecuentes son `foreach`, que recorre una colección, y `ForEach-Object`, que opera dentro de la tubería. `while` repite mientras se cumpla una condición y exige más cuidado para no quedarse atrapado. Un patrón habitual es recorrer una lista de equipos o de usuarios autorizados y ejecutar una consulta por cada uno:

```powershell
$usuarios = 'analista1', 'analista2', 'soporte1'
foreach ($usuario in $usuarios) {
    $cuenta = Get-LocalUser -Name $usuario -ErrorAction SilentlyContinue
    if ($null -eq $cuenta) {
        Write-Output "$usuario no existe en este equipo"
    } else {
        Write-Output "$usuario habilitado: $($cuenta.Enabled)"
    }
}
```

Para crear tus propios registros estructurados, `[PSCustomObject]` es la herramienta más útil. Te permite armar una fila con columnas nombradas y exportarla como si fuera una fila de hoja de cálculo. Esto será la base de cualquier informe que generes desde PowerShell.

## Funciones y módulos: reutilizar sin copiar y pegar

Cuando un bloque de comandos se repite, conviene convertirlo en función. Una función se define con la palabra `function`, un nombre en formato Verbo-Sustantivo y, si quieres validación de parámetros, un bloque `param()`. El atributo `[CmdletBinding()]` añade comportamientos propios de los cmdlets, como parámetros comunes y manejo de errores estándar.

```powershell
function Get-ResumenDisco {
    [CmdletBinding()]
    param(
        [Parameter(Mandatory)]
        [string]$Equipo
    )
    Get-CimInstance -ClassName Win32_LogicalDisk -Filter "DriveType=3" |
        Select-Object @{Name = 'Equipo'; Expression = { $Equipo }},
                      DeviceID,
                      @{Name = 'LibreGB'; Expression = { [math]::Round($_.FreeSpace / 1GB, 2) }},
                      @{Name = 'TotalGB'; Expression = { [math]::Round($_.Size / 1GB, 2) }}
}
```

La notación `@{Name = ...; Expression = { ... }}` crea una propiedad calculada en `Select-Object`, una técnica muy práctica para presentar resultados legibles. Si quieres que `Get-Help` documente tu función, añade comentarios basados en ayuda (comentarios `.SYNOPSIS`, `.DESCRIPTION`, `.PARAMETER`, `.EXAMPLE`) justo antes de la definición.

Los módulos son paquetes de funciones, cmdlets y archivos relacionados. Un módulo sencillo puede ser un archivo `.psm1` en una carpeta con el mismo nombre del módulo, ubicada en la ruta de módulos del usuario (`$env:USERPROFILE\Documents\PowerShell\Modules` en PowerShell 7 o `...\WindowsPowerShell\Modules` en Windows PowerShell 5.1). Con `Import-Module` lo cargas en la sesión y con `Get-Command -Module NombreDelModulo` listas lo que expone. La regla de seguridad es simple: importa solo módulos propios, firmados o descargados de fuentes oficiales; un módulo es código que se ejecuta con tus permisos.

## Archivos, CSV y JSON

El análisis rara vez termina en la pantalla. Los datos suelen venir de un CSV, un JSON o un archivo de texto, y el resultado debe quedar guardado para revisión posterior. PowerShell incluye cmdlets nativos para todo ello. `Import-Csv` lee filas como objetos cuyas propiedades son los encabezados. `Export-Csv` hace lo contrario; usa `-NoTypeInformation` para no añadir la línea de tipo que estropea el archivo para otras herramientas y `-Encoding utf8` cuando haya tildes o caracteres especiales.

```powershell
$servicios = Get-Service | Where-Object Status -eq 'Stopped' |
    Select-Object Name, DisplayName, Status
$servicios | Export-Csv -Path .\servicios_detenidos.csv -NoTypeInformation -Encoding utf8

$json = $servicios | ConvertTo-Json -Depth 3
$json | Set-Content -Path .\servicios_detenidos.json -Encoding utf8

$recuperado = Get-Content .\servicios_detenidos.json -Raw | ConvertFrom-Json
```

`Get-Content` lee archivos de texto línea por línea; con `-Raw` devuelve todo el contenido como una sola cadena, algo necesario antes de pasarlo a `ConvertFrom-Json`. Para escribir, `Set-Content` reemplaza el archivo y `Add-Content` añade al final. Evita `Out-File` para datos que vayas a procesar después, porque aplica formato de pantalla y puede truncar columnas. En scripts, construye las rutas con `Join-Path` y `$PSScriptRoot` en lugar de escribirlas a mano, así el script funciona se ejecute desde donde se ejecute.

Los archivos de log en texto plano se examinan con `Select-String`, el equivalente de `grep`, que devuelve objetos con la línea, el número de línea y la coincidencia. Para logs estructurados en CSV o JSON, en cambio, es mucho mejor importarlos y filtrar por propiedades que tratarlos como texto. Esa decisión —¿tengo datos estructurados o texto libre?— determina si usas `Where-Object` o `Select-String`, y equivocarte en ella hace que pierdas tiempo o que interpretes mal los resultados.

## Eventos de Windows con Get-WinEvent

El registro de eventos de Windows (*Windows Event Log*) almacena lo que ocurre en el sistema en cada uno de sus canales o *logs*: `System`, `Application`, `Security`, y los registros de aplicaciones como PowerShell, Sysmon o el proveedor de antivirus. Cada evento tiene un identificador numérico (*Event ID*), un proveedor, una fecha, un nivel y un bloque de datos específico del evento. Microsoft documenta la estructura y el formato subyacente en la referencia del registro de eventos de Windows, y PowerShell la expone mediante `Get-WinEvent`.

El primer comando que debes probar en un laboratorio es `Get-WinEvent -ListLog *` para ver qué canales existen y cuáles están habilitados. Luego, para consultar eventos concretos, lo más limpio es usar `-FilterHashtable`, que acepta una tabla con claves como `LogName`, `ProviderName`, `Id`, `Level`, `StartTime`, `EndTime` o `Keywords`. El filtrado se hace en el servicio de eventos, así que es mucho más rápido que traer miles de eventos y filtrarlos después con `Where-Object`.

```powershell
# Errores del sistema en las últimas 24 horas
Get-WinEvent -FilterHashtable @{
    LogName   = 'System'
    Level     = 2
    StartTime = (Get-Date).AddHours(-24)
} -MaxEvents 50

# Inicios de sesión fallidos del canal de seguridad (requiere permisos de administrador)
Get-WinEvent -FilterHashtable @{
    LogName = 'Security'
    Id      = 4625
} -MaxEvents 20 -ErrorAction SilentlyContinue
```

Ten en cuenta dos comportamientos documentados: leer el canal `Security` exige pertenecer a un grupo con privilegios sobre ese registro, y `Get-WinEvent` genera un error cuando la consulta no encuentra ningún evento. Por eso el ejemplo anterior usa `-ErrorAction SilentlyContinue`; en un script conviene comprobar si el resultado está vacío o capturar el error de forma explícita para no confundir «no hay eventos» con «no tengo permiso».

Una alternativa es `-FilterXPath`, que usa el lenguaje XPath sobre la estructura XML del evento. Sirve para condiciones que la tabla hash no cubre directamente, como combinar datos del sistema con datos de usuario:

```powershell
Get-WinEvent -LogName Security -FilterXPath "*[System[EventID=4625]]" -MaxEvents 10
```

La siguiente tabla reúne identificadores que un analista de Windows consulta con frecuencia. No es una lista exhaustiva y los eventos de proceso, como el 4688, solo aparecen con la línea de comandos si la política de auditoría correspondiente está habilitada.

| Evento | Canal | Qué indica | Por qué suele interesar |
| --- | --- | --- | --- |
| 4624 | Security | Inicio de sesión exitoso | Ver tipo de inicio de sesión, usuario y origen |
| 4625 | Security | Inicio de sesión fallido | Fuerza bruta, contraseñas caducadas, cuentas mal escritas |
| 4688 | Security | Creación de proceso | Ejecución de binarios y, si está configurado, su línea de comandos |
| 4720 | Security | Cuenta de usuario creada | Posible persistencia o alta no autorizada |
| 4728 | Security | Miembro añadido a grupo global | Elevación de privilegios |
| 7045 | System | Servicio instalado | Persistencia mediante servicios |
| 1102 | Security | Registro de auditoría borrado | Intento de ocultar actividad |
| 1 (Sysmon) | Microsoft-Windows-Sysmon/Operational | Proceso creado | Telemetría detallada de procesos si Sysmon está desplegado |

Cuando ya tienes los eventos, `$evento.Properties` contiene los datos en el orden que define ese Event ID. Para el 4625, por ejemplo, la propiedad 5 suele ser el nombre de usuario de destino y la 19 la dirección IP de origen. Esa posición depende del evento y de la versión de Windows, así que no la des por fija: revisa el XML con `$evento.ToXml()` antes de construir un script que dependa de índices. Una forma más robusta es leer los nodos `EventData` por su atributo `Name` cuando estén presentes.

## Procesos, servicios y conexiones de red

Para investigar una alerta de endpoint, PowerShell ofrece varias fotografías instantáneas del equipo. `Get-Process` muestra los procesos en ejecución con identificador, nombre, uso de CPU y memoria; `Get-CimInstance Win32_Process` añade datos como la línea de comandos y el proceso padre, muy útiles para reconstruir un árbol de ejecución, aunque la línea de comandos de procesos de otros usuarios puede requerir privilegios. `Get-Service` lista los servicios y su estado, y `Get-CimInstance Win32_Service` aporta la ruta del binario y el tipo de inicio.

```powershell
Get-Process | Sort-Object CPU -Descending | Select-Object -First 10 ProcessName, Id, CPU, Path

Get-CimInstance Win32_Process |
    Where-Object { $_.CommandLine -match 'powershell|cmd\.exe' } |
    Select-Object ProcessId, ParentProcessId, Name, CommandLine

Get-NetTCPConnection -State Established |
    Select-Object LocalAddress, LocalPort, RemoteAddress, RemotePort, OwningProcess
```

`Get-NetTCPConnection` muestra las conexiones TCP y el identificador del proceso propietario (`OwningProcess`), que puedes cruzar con `Get-Process -Id` para saber qué binario mantiene cada conexión. En un laboratorio, una rutina sencilla consiste en listar procesos con su ruta, comprobar la firma digital del binario con `Get-AuthenticodeSignature` y revisar si su ruta está fuera de las carpetas habituales. Ninguna de estas señales demuestra por sí sola un compromiso: un proceso puede ser legítimo y aun así parecer raro. Sirven para construir contexto, no para cerrar una investigación.

## Scripting seguro: ExecutionPolicy, validación y permisos

La política de ejecución (*ExecutionPolicy*) de PowerShell controla qué scripts puede cargar la consola: `Restricted` no permite ninguno, `AllSigned` exige firma digital, `RemoteSigned` permite locales sin firma y exige firma a los descargados de internet, y `Bypass` no aplica ninguna restricción. Es importante entender que no es una frontera de seguridad frente a un atacante: su objetivo es evitar ejecuciones accidentales. Por eso Microsoft recomienda combinarla con controles como AppLocker, Windows Defender Application Control o el modo de lenguaje restringido cuando se necesita una defensa real.

Para tu propio equipo, una configuración razonable es `RemoteSigned` en el ámbito del usuario actual, y desbloquear con `Unblock-File` un script de confianza que hayas descargado de una fuente oficial, después de revisar su contenido. Nunca ejecutes algo como `Invoke-Expression (Invoke-WebRequest ...)` o su abreviatura `irm ... | iex`: descarga y ejecuta código arbitrario sin mostrarte qué contiene. Si un procedimiento pide eso, detente y pregunta.

```powershell
Get-ExecutionPolicy -List
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned

# Revisar un script antes de ejecutarlo
Get-Content .\script_descargado.ps1
Get-AuthenticodeSignature .\script_descargado.ps1
```

Otras reglas para scripts de analista: empieza siempre con comandos de solo lectura; valida los parámetros con `[ValidateSet()]`, `[ValidatePattern()]` o `[ValidateNotNullOrEmpty()]`; no guardes contraseñas, tokens ni claves en el código; no construyas comandos dinámicos con texto que venga de un log o de un usuario; y limita la cantidad de datos que procesas para no llenar el disco ni bloquear el equipo. Si una tarea requiere modificar el sistema, como detener un servicio o eliminar una tarea programada, sepárala en otro script y documéntala como acción de respuesta con autorización.

## Ejemplo práctico: resumir eventos y procesos sospechosos

Supongamos que en un laboratorio hemos recibido una alerta por muchos inicios de sesión fallidos contra un equipo Windows. El objetivo no es «actualizar», sino responder tres preguntas: qué cuentas concentran los fallos, desde qué direcciones IP y en qué franja horaria. El script siguiente lee el canal de seguridad local de las últimas 24 horas, selecciona los eventos 4625, construye objetos limpios y los agrupa. Está pensado para ejecutarse con derechos de administrador en un equipo propio.

```powershell
# Resumen de inicios de sesión fallidos (4625) en las últimas 24 horas
$desde = (Get-Date).AddHours(-24)

$fallos = Get-WinEvent -FilterHashtable @{
        LogName   = 'Security'
        Id        = 4625
        StartTime = $desde
    } -ErrorAction SilentlyContinue |
    ForEach-Object {
        [PSCustomObject]@{
            Fecha = $_.TimeCreated
            Usuario = $_.Properties[5].Value
            Origen  = $_.Properties[19].Value
            Equipo  = $_.Properties[13].Value
            Tipo    = $_.Properties[10].Value
        }
    }

if (-not $fallos) {
    Write-Output 'Sin eventos 4625 en el periodo o sin permisos para leer el canal Security.'
    return
}

$fallos | Group-Object Usuario, Origen |
    Sort-Object Count -Descending |
    Select-Object -First 15 Count, Name

$fallos | Export-Csv -Path .\fallos_4625.csv -NoTypeInformation -Encoding utf8
```

La segunda parte del análisis mira los procesos en ejecución y marca los que se ejecutan desde rutas temporales o de usuario, un patrón que merece revisión en un laboratorio:

```powershell
$rutasRevisar = 'C:\Users\\', 'C:\Windows\Temp', 'C:\ProgramData\\'

Get-CimInstance Win32_Process |
    Where-Object {
        $ruta = $_.ExecutablePath
        $ruta -and ($rutasRevisar | Where-Object { $ruta -like $_ })
    } |
    Select-Object ProcessId, ParentProcessId, Name, ExecutablePath |
    Export-Csv -Path .\procesos_rutas_revisar.csv -NoTypeInformation -Encoding utf8
```

El resultado no es un veredicto. Un instalador legítimo puede ejecutarse desde `Temp` y un proceso malicioso puede vivir en `System32`. Lo que hace el script es reducir el ruido y producir dos archivos CSV que puedes adjuntar al caso. Antes de confiar en él, pruébalo con eventos y procesos que conozcas, comprueba que los índices de propiedades corresponden a tu versión de Windows y ajusta los filtros a la línea base del equipo. Si trabajas con Active Directory, el siguiente paso natural es consultar cuentas y grupos con los cmdlets del módulo correspondiente, tema que se trata en [Fundamentos de Windows y Active Directory](../windows-ad/FUNDAMENTOS-WINDOWS-AD.md).

## Cómo documentar un script

Un script que solo entiendes tú sirve a medias. Documentar en PowerShell es barato si usas la ayuda basada en comentarios que `Get-Help` ya sabe leer, y se completa con un archivo README corto cuando el script se comparte. La ayuda debe responder qué hace el script, qué parámetros acepta, qué permisos necesita, qué archivo produce y dos o tres ejemplos de uso.

Además de la ayuda, registra en el README la versión de PowerShell probada, si funciona en Windows PowerShell 5.1 y en PowerShell 7, las suposiciones sobre el entorno (por ejemplo, «requiere leer el canal Security») y un ejemplo de salida. No incluyas nombres reales de usuarios, direcciones IP internas, rutas con datos de clientes ni volcados de eventos completos en repositorios públicos. Si vas a automatizar algo recurrente, versiona el script en un repositorio privado o en el lugar que defina tu organización, con una nota de cambio por versión.

## Límites de PowerShell y diferencias con Bash

PowerShell es excelente en Windows, pero no es la herramienta adecuada para todo. Arrancar una sesión tiene más coste que una utilidad nativa pequeña, la sintaxis puede resultar densa al principio y el modelo de permisos no te da acceso a lo que el sistema no te concede. En Linux y macOS, PowerShell 7 funciona bien, aunque muchas fuentes nativas están orientadas a herramientas de línea de comandos tradicionales. Si tu trabajo diario es sobre Linux, [Bash para seguridad](../programacion/BASH-SEGURIDAD.md) será probablemente tu punto de partida.

| Aspecto | PowerShell | Bash |
| --- | --- | --- |
| Unidad de trabajo | Objetos (.NET) | Texto y archivos |
| Sintaxis de filtros | `Where-Object`, propiedades | `grep`, `awk`, `sed`, tuberías de texto |
| Registro de eventos de Windows | `Get-WinEvent` nativo | No dispone de acceso nativo |
| Ecosistema principal | Windows, Active Directory, Microsoft 365 | Linux, Unix, servidores y contenedores |
| Permisos y alcance | Depende del usuario y del sistema de archivos | Depende del usuario y del sistema de archivos |

También conviene recordar que PowerShell puede invocar herramientas externas (`.exe`), pero su salida llega como texto y no como objetos. Es útil para lanzar utilidades que ya conoces, aunque pierdes las ventajas de filtrar por propiedades. Y si la consulta es masiva, piensa en el origen: para revisar millones de eventos es mejor un SIEM o una exportación indexada que recorrer el registro de un equipo en vivo. PowerShell es para el equipo individual, el salto a un conjunto de servidores administrados y la automatización de comprobaciones concretas.

En resumen, un analista que domine PowerShell gana tres cosas: velocidad para responder preguntas sobre un equipo Windows, reproducibilidad para que otro analista repita su consulta y evidencia ordenada para documentar un triage. Ese es el nivel que persigue esta guía, y la forma de alcanzarlo es practicar con comandos de solo lectura en un laboratorio propio antes de tocar nada que importe.

## Criterio de Dominio (Autoevaluación)

1. ¿Puedes explicar con tus palabras qué diferencia hay entre filtrar líneas de texto y filtrar objetos en una tubería de PowerShell?
2. ¿Sabes usar `Get-Member` para descubrir qué propiedades tiene el resultado de un cmdlet antes de escribir un filtro?
3. ¿Qué devuelve `Get-WinEvent -FilterHashtable` cuando no hay eventos coincidentes y cómo lo distinguirías de un error de permisos?
4. ¿Por qué `ExecutionPolicy` no debe considerarse una medida de seguridad suficiente y qué controles lo complementan?
5. ¿Qué eventos de Windows usarías para revisar inicios de sesión fallidos, creación de cuentas y creación de procesos, y qué limitaciones tiene cada uno?
6. ¿Cómo documentarías y guardarías un script de análisis para que otra persona obtenga el mismo resultado mañana?

## Sigue aprendiendo

- [PowerShell y eventos de Windows](../windows-ad/POWERSHELL-EVENTOS.md): eventos de seguridad y PowerShell aplicados al análisis.
- [Fundamentos de Windows y Active Directory](../windows-ad/FUNDAMENTOS-WINDOWS-AD.md): el entorno donde viven las cuentas, los grupos y los eventos.
- [Bash para seguridad](../programacion/BASH-SEGURIDAD.md): la mirada complementaria desde Linux y la línea de comandos.
