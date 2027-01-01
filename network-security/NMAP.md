---
title: "Nmap desde cero: escaneo de redes para aprender y defenderte"
description: "Nmap desde cero: cómo descubrir hosts, escanear puertos y servicios, interpretar resultados y usar la herramienta de forma legal y defensiva."
level: "inicial"
content_type: "guia"
updated: "2026-12-30"
reviewed: "2026-12-30"
reviewed_against: "Documentación oficial de Nmap y NIST SP 800-115 consultada el 2026-12-30"
official_sources:
  - title: "Nmap Reference Guide"
    url: "https://nmap.org/book/man.html"
  - title: "Nmap Network Scanning"
    url: "https://nmap.org/book/"
  - title: "NIST SP 800-115: Technical Guide to Information Security Testing and Assessment"
    url: "https://csrc.nist.gov/pubs/sp/800/115/final"
related:
  - "network-security/WIRESHARK"
  - "network-security/FIREWALLS-IDS-IPS"
  - "redes-cisco/FUNDAMENTOS-REDES"
  - "red-team/RECONOCIMIENTO-ENUMERACION"
---

# Nmap desde cero: escaneo de redes para aprender y defenderte

## Objetivo de esta guía

Nmap es una herramienta de descubrimiento de redes que permite responder preguntas muy concretas: qué hosts están activos, qué puertos escuchan, qué servicios se anuncian detrás de esos puertos y qué versiones aproximadas están respondiendo. Es utilizada por administradores para inventariar infraestructura, por defensores para verificar qué está expuesto y por equipos autorizados de pruebas de penetración para planear su evaluación.

Esta guía la enfoca en dos direcciones. Primero aprenderás a usar Nmap con criterio en un laboratorio propio. Después verás cómo interpretar los resultados desde el lado defensivo, porque un escaneo no es solo una técnica ofensiva: también es una forma de auditar tu propia superficie de ataque.

La regla legal es simple: escanea solo redes y equipos que te pertenecen o para los que tienes autorización por escrito. Un barrido de puertos contra sistemas ajenos puede violar leyes, políticas de proveedores y términos de servicio, incluso si solo busca información. En esta guía usarás rangos de documentación como `192.0.2.0/24` y máquinas virtuales propias. Para entender la ética completa de una evaluación, consulta [Reconocimiento y enumeración](../red-team/RECONOCIMIENTO-ENUMERACION.md) y [NIST SP 800-115](https://csrc.nist.gov/pubs/sp/800/115/final).

## Preparar el laboratorio

Antes de lanzar cualquier comando, define un alcance pequeño. Un laboratorio casero puede ser una máquina virtual Linux con IP `192.0.2.10` y otra con IP `192.0.2.20` dentro de una red interna. Si usas VirtualBox, puedes crear una red host-only o interna; en Proxmox, un puente aislado. Verifica que las direcciones se asignan manualmente o por DHCP controlado y que no hay rutas hacia internet que puedan hacer que un error de tipeo golpee una red pública.

Comprueba la instalación con `nmap --version` y revisa la ayuda con `nmap -h`. En Linux suele instalarse desde el gestor de paquetes de la distribución. En Windows y macOS existe instalador oficial. Algunas funciones, especialmente las que manipulan paquetes crudos, requieren privilegios elevados; en la mayoría de los sistemas puedes ejecutarlas con `sudo`. No las uses para espiar tráfico ajeno: el privilegio es una responsabilidad técnica.

## Descubrir hosts activos

El primer paso de un inventario es saber qué direcciones responden. El escaneo de ping (`-sn`) envía sondeos y muestra hosts activos sin escanear puertos:

```bash
sudo nmap -sn 192.0.2.0/24
```

Nmap combina ICMP, TCP y ARP según el tipo de red y los privilegios. En una red local Ethernet, ARP suele ser muy fiable; en redes enroutadas, algunos hosts bloquean ICMP y pueden no aparecer. Que un host no responda a `-sn` no significa necesariamente que esté apagado o sin servicios: un cortafuegos puede filtrar los sondeos.

Para un inventario defensivo, guarda la salida y compárala con la lista de activos esperados. Si aparece una máquina que nadie reconoce, ya tienes una pregunta útil que investigar. En un laboratorio, prueba `-sn` con una VM encendida y otra apagada, y observa cómo cambia la lista.

## Escanear puertos: TCP y UDP

El escaneo TCP SYN (`-sS`) es el más usado cuando tienes privilegios: envía un SYN y no completa la conexión si recibe SYN-ACK. El escaneo connect (`-sT`) completa la conexión usando la pila del sistema y funciona sin privilegios. Para un primer ejercicio:

```bash
sudo nmap -sS -p 22,80,443 192.0.2.10
```

Los estados de puerto que informa Nmap tienen matices importantes:

| Estado | Significado aproximado | Qué implica |
|---|---|---|
| `open` | Un servicio acepta conexiones | Hay algo escuchando y respondiendo |
| `closed` | El puerto responde que no hay servicio | El host está activo, pero no hay proceso escuchando |
| `filtered` | No hay respuesta clara o hay un rechazo administrativo | Un cortafuegos o filtro puede estar bloqueando |
| `unfiltered` | Responde pero Nmap no determina si está abierto | Se necesita otro tipo de prueba |
| `open\|filtered` | No se puede distinguir con esa técnica | Común en escaneos UDP |

El escaneo UDP (`-sU`) es más lento y ruidoso porque muchos servicios no responden y Nmap debe esperar timeouts. Los servicios UDP comunes son DNS, NTP, SNMP y algunos de voz o juegos. Para laboratorio, limita el escaneo a puertos concretos y usa `--top-ports` si quieres una muestra inicial.

## Identificar servicios y versiones

Saber que el puerto 80 está abierto es poco. La detección de versión (`-sV`) intenta identificar el servicio y su versión mediante sondas:

```bash
sudo nmap -sV -p 22,80,443 192.0.2.10
```

Esto ayuda a un defensor a detectar software antiguo o inesperado. También permite a un atacante priorizar objetivos, por eso conviene reducir la exposición y no anunciar versiones innecesarias en servicios públicos. En el laboratorio, instala un servidor web y compara la salida con la versión real; verás que la detección es probabilística y puede fallar si el servicio está detrás de un proxy o devuelve banners falsos.

La opción `-O` intenta adivinar el sistema operativo mediante características de la pila de red. Requiere privilegios y no siempre acierta. Úsala como pista, no como verdad absoluta. Para un inventario serio, combínala con herramientas de gestión de activos y datos de configuración.

## Scripts NSE con criterio

El motor de scripts de Nmap (NSE) amplía la herramienta con comprobaciones de servicios, cabeceras HTTP, TLS, SMB, DNS y mucho más. Hay scripts seguros y scripts intrusivos. Antes de usar una categoría, consulta la documentación oficial y empieza por lo básico:

```bash
nmap -sV --script=http-headers,http-title -p 80,443 192.0.2.10
```

Evita categorías como `intrusive`, `exploit` o `brute` salvo en un laboratorio muy controlado y con autorización. Un script de fuerza bruta puede bloquear cuentas, saturar un servicio o generar alertas legítimas. En un entorno defensivo, los scripts de descubrimiento y configuración segura son más útiles para revisar certificados, métodos HTTP o cabeceras de seguridad.

Si un script devuelve una posible vulnerabilidad, no la des por confirmada. Verifica la versión, el contexto y la configuración; una detección automática puede ser un falso positivo.

## Timing, ruido y visibilidad

Nmap permite ajustar la temporización con plantillas `-T0` a `-T5`. La opción `-T4` es habitual en redes locales, pero puede ser demasiado agresiva para enlaces lentos o dispositivos frágiles. `-T2` o `-T3` reducen la velocidad y el ruido. En un laboratorio, empieza por la configuración predeterminada y aumenta solo si necesitas.

El ruido importa por dos razones. Primero, un escaneo rápido puede disparar IDS/IPS, generar alertas o afectar servicios antiguos. Segundo, en una evaluación autorizada debes coordinar ventanas y alcance con quien opera la red. Si eres defensor, sabes que un escaneo lento y fragmentado es más difícil de ver; por eso necesitas visibilidad en red, no solo en endpoints. Amplía este punto en [Firewalls, IDS e IPS](FIREWALLS-IDS-IPS.md) y [Wireshark para analistas](WIRESHARK.md).

## Guardar y comparar resultados

El valor de Nmap crece cuando guardas la salida. Las opciones `-oN`, `-oX` y `-oA` escriben el resultado en texto, XML o todos los formatos:

```bash
sudo nmap -sV -p- --open -T3 -oA inventario-192.0.2.10 192.0.2.10
```

El escaneo de todos los puertos (`-p-`) puede tardar; en laboratorio es útil para descubrir servicios en puertos altos que no esperabas. Filtrar `--open` reduce el ruido visual, pero guarda también el resultado completo si lo necesitas. El formato XML se puede procesar con scripts para comparar inventarios entre fechas. Un cambio inesperado en un puerto abierto es una señal valiosa para un analista.

Evita publicar archivos de escaneo con direcciones internas, banners o rutas de tu organización. Si los incluyes en un portafolio, anonimiza y explica el alcance.

## Nmap desde el lado defensor

Un defensor puede usar Nmap para responder preguntas como:

- ¿Qué equipos de mi red exponen servicios que no deberían?
- ¿Hay un servidor de desarrollo con base de datos abierta en la red interna?
- ¿Los cortafuegos bloquean realmente los puertos que creemos cerrados?
- ¿Aparecieron hosts nuevos desde el último inventario?
- ¿Un servicio crítico quedó expuesto después de un cambio?

Para que el resultado sea confiable, escanea desde el mismo segmento que quieres evaluar y desde fuera del perímetro autorizado, y compara. Un puerto abierto solo en localhost no es lo mismo que un puerto abierto a toda la red. Documenta fecha, origen, destino, rango de puertos y comandos. Esa evidencia permite priorizar remediaciones y verificar que un cierre funcionó.

## Errores comunes

- **Escanear sin autorización.** El hecho de que un puerto sea público no te da permiso para enumerarlo.
- **Usar `-T5` y `-p-` por defecto.** Más velocidad no significa mejores resultados; puedes romper servicios o perder precisión.
- **Confiar ciegamente en la versión detectada.** Los banners se falsean y los proxys confunden las sondas.
- **No distinguir `filtered` de `closed`.** Lleva a conclusiones equivocadas sobre cortafuegos.
- **Olvidar guardar evidencia.** Sin salida reproducible no hay inventario ni informe.
- **Escaneo de producción en horario crítico.** Coordina siempre ventanas y avisa al equipo de operaciones.

## Criterio de Dominio (Autoevaluación)

- ¿Qué diferencia hay entre `open`, `closed` y `filtered`, y por qué importa?
- ¿Cuándo usarías `-sn` en lugar de un escaneo de puertos?
- ¿Por qué un resultado de `-sV` es una estimación y no una identidad exacta del servicio?
- ¿Qué precauciones tomarías antes de ejecutar un script de la categoría `intrusive`?
- ¿Cómo usarías Nmap para verificar que un cortafuegos hace lo que dice hacer?
- ¿Qué información de un escaneo no publicarías en un repositorio de portafolio?

## Sigue aprendiendo

- [Wireshark para analistas: captura y análisis de tráfico paso a paso](WIRESHARK.md)
- [Firewalls, IDS e IPS](FIREWALLS-IDS-IPS.md)
- [Fundamentos de redes](../redes-cisco/FUNDAMENTOS-REDES.md)
- [Reconocimiento y enumeración](../red-team/RECONOCIMIENTO-ENUMERACION.md)
