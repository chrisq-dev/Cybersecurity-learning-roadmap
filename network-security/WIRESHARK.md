---
title: "Wireshark para analistas: captura y análisis de tráfico paso a paso"
description: "Wireshark para analistas: captura tráfico con seguridad, aplica filtros, identifica protocolos y detecta anomalías en un laboratorio propio."
level: "inicial"
content_type: "guia"
updated: "2026-12-30"
reviewed: "2026-12-30"
reviewed_against: "Wireshark User's Guide y referencia de filtros de visualización consultados el 2026-12-30"
official_sources:
  - title: "Wireshark User's Guide"
    url: "https://www.wireshark.org/docs/wsug_html_chunked/"
  - title: "Wireshark Display Filter Reference"
    url: "https://www.wireshark.org/docs/dfref/"
  - title: "Wireshark Wiki"
    url: "https://wiki.wireshark.org/"
related:
  - "network-security/NMAP"
  - "network-security/FIREWALLS-IDS-IPS"
  - "redes-cisco/MODELO-OSI-TCPIP"
---

# Wireshark para analistas: captura y análisis de tráfico paso a paso

## Objetivo de esta guía

Wireshark es un analizador de protocolos que permite ver, paquete por paquete, qué ocurre en una interfaz de red. Para un analista de seguridad es una lupa: sirve para entender por qué una conexión falla, por qué una alerta del IDS se disparó, qué está consultando un equipo sospechoso o si una aplicación realmente está cifrando lo que dice cifrar. También es una herramienta que intimida al principio, porque muestra muchísimo más de lo que uno necesita ver.

Esta guía propone un recorrido práctico desde cero. Primero distinguirás capturar de analizar, prepararás un entorno seguro y elegirás la interfaz correcta. Después aprenderás a reducir el ruido con filtros de captura y de visualización, seguir flujos TCP, revisar DNS, ARP y TLS, y detectar anomalías en tráfico propio. Todo se hace en un laboratorio con máquinas tuyas o con autorización explícita.

Si todavía no tienes un entorno aislado, la guía de [HOME-LAB](../laboratorios/HOME-LAB.md) explica cómo montarlo. Para interpretar la red que estás mirando, repasa [Modelo OSI y TCP/IP](../redes-cisco/MODELO-OSI-TCPIP.md). Wireshark complementa a [Nmap](NMAP.md): Nmap descubre qué puertos escuchan; Wireshark muestra qué dicen realmente esos puertos cuando hablan.

## Capturar no es lo mismo que analizar

Wireshark tiene dos momentos claramente distintos. El primero es la **captura**: copiar paquetes que pasan por una interfaz de red y guardarlos en un archivo `.pcap` o `.pcapng`. El segundo es el **análisis**: abrir esa captura y usar filtros, estadísticas y herramientas de seguimiento para responder una pregunta. Mezclar ambos momentos suele llevar a capturas gigantescas y difíciles de revisar.

Antes de pulsar "Start" escribe una frase con lo que quieres averiguar: "¿este equipo consulta un dominio raro?", "¿por qué se cae esta conexión?", "¿qué datos envía este formulario a mi servidor de laboratorio?". Esa pregunta guía el filtro de captura, el tiempo de captura y lo que considerarás evidencia. Sin pregunta, terminarás con un archivo de cientos de megabytes que no sabrás interpretar.

Otra distinción importante es entre tráfico visible y tráfico ajeno. En una red conmutada, tu tarjeta normalmente solo ve tráfico dirigido a ti, broadcast y multicast; no ve el tráfico unicast entre otros dos equipos. Para capturar más tendrías que configurar un puerto espejo en un switch o usar una máquina intermedia. Eso solo se hace en tu propio laboratorio o con autorización expresa, porque implica observar comunicaciones de otros.

## Preparar el laboratorio y los permisos

Capturar paquetes requiere permisos especiales sobre la interfaz. En Linux, normalmente se ejecuta Wireshark con `sudo` o se conceden capacidades al binario; en Windows se instala Npcap durante la instalación y la captura suele requerir privilegios de administrador; en macOS se usan los permisos del sistema o una instalación con privilegios. Trabajar con estas herramientas en tu equipo personal exige sentido común: cerrar sesiones sensibles y usar un perfil dedicado si es posible.

Para un primer ejercicio puedes crear una red aislada con dos máquinas virtuales. Una hace de cliente y otra de servidor. Desde el cliente ejecutas una petición `curl` contra un servidor web de laboratorio y capturas en la interfaz interna. Como las dos máquinas solo hablan entre sí, todo lo que veas es del ejercicio. Alternativamente, puedes capturar en la interfaz de loopback (`lo` en Linux, `loopback` en Windows) si el tráfico se genera contra `127.0.0.1`.

No captures en la interfaz de tu trabajo ni en una red compartida sin permiso. Un archivo pcap puede contener credenciales, cookies, nombres internos y datos personales. Esa es una razón técnica y otra legal para mantener las capturas dentro de un entorno controlado.

## Filtros de captura: qué guardar

Los filtros de captura usan la sintaxis de Berkeley Packet Filter (BPF) y se aplican antes de escribir el archivo. Cuanto más estrecho sea el filtro, menos ruido almacenarás. Algunos ejemplos seguros para laboratorio:

```bash
host 192.0.2.10
tcp port 80
udp port 53
host 192.0.2.10 and tcp port 443
```

La primera expresión captura todo el tráfico hacia o desde `192.0.2.10`. La tercera aísla DNS. La cuarta combina host y puerto. Puedes aplicar el filtro al iniciar la captura o escribirlo en la pantalla de opciones de captura de Wireshark. Si usas `tcpdump` para capturar y luego abrir el archivo en Wireshark, el filtro se pasa como argumento, por ejemplo `tcpdump -i eth0 -w lab.pcap host 192.0.2.10`.

Una advertencia: los filtros de captura también pueden hacerte perder evidencia. Si filtras solo el puerto 80, no verás la resolución DNS previa ni el saludo TLS que quizá explique el fallo. Para investigaciones abiertas, suele ser mejor capturar todo el host o todo el segmento durante un periodo corto y filtrar después.

## Filtros de visualización: qué mirar

Los filtros de visualización se aplican en Wireshark sobre la captura ya cargada y no modifican el archivo. Su sintaxis es más rica y es la que más usarás. Algunos ejemplos útiles:

| Filtro | Qué muestra |
|---|---|
| `ip.addr == 192.0.2.10` | Tráfico hacia o desde esa IP |
| `tcp.port == 80` | Tráfico TCP del puerto 80 en cualquier dirección |
| `http.request` | Solo peticiones HTTP |
| `dns` | Consultas y respuestas DNS |
| `arp` | Tráfico ARP |
| `tcp.analysis.retransmission` | Retransmisiones TCP |
| `tcp.flags.syn == 1 and tcp.flags.ack == 0` | Intentos de iniciar conexión TCP |
| `tls.handshake` | Mensajes del handshake TLS |
| `icmp` | Ping y mensajes ICMP |

Los filtros se combinan con `&&` o `and`, `||` o `or`, y `!` o `not`. Por ejemplo, `dns && !(dns.flags.response == 1)` muestra solo preguntas DNS. Si un filtro aparece en rojo en la barra superior, hay un error de sintaxis; Wireshark suele ofrecer una lista de campos compatibles.

Una buena costumbre es anotar la pregunta y el filtro que te ayudó a responderla. Si dentro de una semana tienes que mirar otra captura similar, ese registro te ahorra tiempo.

## Seguir conversaciones y flujos TCP

La función **Follow > TCP Stream** o **Follow > HTTP Stream** reconstruye una conversación y muestra los datos en orden. Es muy útil para entender un intercambio HTTP, una sesión de un protocolo de texto o una descarga. En la ventana de seguimiento puedes ver el intercambio completo, filtrar por una dirección y exportar el contenido.

Cuando sigas un flujo TCP, fíjate en el saludo inicial (`SYN`, `SYN-ACK`, `ACK`), la transferencia y el cierre (`FIN` o `RST`). Un exceso de retransmisiones puede indicar pérdida de paquetes, congestión o un equipo que no responde. Un `RST` inmediato después de un `SYN` suele significar que el puerto está cerrado o que un cortafuegos rechaza la conexión. En el laboratorio puedes apagar el servidor web y repetir la petición para comparar cómo cambia la captura.

Si sospechas que un proceso de tu propia máquina de laboratorio está generando tráfico raro, primero identifica los puertos y las IPs y luego usa la pregunta correcta en Wireshark. No intentes analizar un pcap de un giga abriendo paquetes al azar: usa filtros y estadísticas.

## DNS, ARP, TLS y handshakes

**DNS** suele ser el primer protocolo que un analista revisa. Una consulta a un dominio extraño, consultas repetitivas, respuestas con dominios muy largos o consultas a servidores que no son los configurados pueden ser señales. En tu laboratorio, genera tráfico con `nslookup` o abriendo una página y observa la diferencia entre la consulta y la respuesta. El filtro `dns` es suficiente para empezar.

**ARP** traduce direcciones IP a direcciones MAC en la red local. Ver muchas respuestas ARP no solicitadas o un mismo equipo reclamando varias IPs puede indicar problemas de configuración o intentos de ARP spoofing. Compara la MAC del router y de los equipos de tu laboratorio con lo que muestra la captura. Antes de sacar conclusiones, recuerda que algunos dispositivos legítimos usan ARP de forma intensiva o tienen IPs virtuales.

**TLS** cifra la mayor parte del tráfico moderno. Wireshark muestra el handshake y los metadatos (IPs, puertos, nombres de servidor en SNI cuando no está cifrado, certificados visibles en versiones antiguas de TLS), pero no el contenido de la aplicación. Si alguien te promete que Wireshark "ve las contraseñas" de HTTPS sin descifrado, desconfía. Para analizar el handshake usa `tls.handshake` y revisa la versión acordada, las alertas y los tiempos. En tu laboratorio puedes montar un servidor HTTPS propio y comparar capturas; para conceptos de certificados, consulta [PKI y TLS](../cripto/PKI-Y-TLS.md).

## Detectar anomalías en tráfico propio

En un laboratorio puedes simular pequeñas anomalías y buscar su huella. Por ejemplo, borra el contenido de la caché DNS y navega varias veces a un dominio de prueba; verás consultas repetidas. Cambia la IP de una máquina virtual y observa los ARP. Provoca un error de certificado en un servidor HTTPS de laboratorio y mira la alerta TLS. Cierra el puerto de un servicio y observa el `RST` o el timeout.

Algunas preguntas que ayudan a leer una captura:

1. ¿Qué equipo inicia la conversación y cuál responde?
2. ¿Las IPs y puertos coinciden con las aplicaciones que conoces?
3. ¿Hay picos de tráfico o conexiones a horas raras?
4. ¿Los dominios consultados son los esperados?
5. ¿Hay retransmisiones o errores de forma anómala?
6. ¿El comportamiento cambia después de una acción concreta?

En un entorno real, los analistas combinan esta lectura con logs de firewall, proxy, DNS, endpoints y alertas de IDS. Wireshark no reemplaza esos sistemas, pero ayuda a validar lo que dicen. Si estás estudiando detección, enlaza este ejercicio con [Firewalls, IDS e IPS](FIREWALLS-IDS-IPS.md) y con [SIEM y MITRE ATT&CK](../blue-team/SIEM-MITRE.md).

## Exportar evidencias y proteger la privacidad

Wireshark permite exportar objetos HTTP (por ejemplo, imágenes o archivos descargados) desde el menú de archivo. Antes de compartir una captura, piensa qué contiene. Un pcap puede incluir sesiones de otros servicios de tu máquina, tokens, cookies o datos personales. Para un portafolio, lo más seguro es crear una captura nueva y estéril en el laboratorio, truncarla o anonimizarla y describir el contexto.

Buenas prácticas para documentar:

- Guarda el pcap original en un lugar con acceso restringido.
- Registra interfaz, fecha, filtro de captura y condiciones del entorno.
- Crea una copia saneada para compartir y anota qué se eliminó.
- Acompaña la captura con una explicación breve de lo que demuestra.
- No publiques direcciones IP reales, credenciales ni nombres internos.

## Errores comunes

- **Capturar sin pregunta de investigación.** El archivo crece y el análisis se vuelve inmanejable.
- **Capturar en la red equivocada.** Si miras la interfaz NAT de la VM y no la red interna, no verás el tráfico que esperas.
- **Confundir filtro de captura con filtro de visualización.** El primero descarta paquetes para siempre; el segundo solo oculta.
- **Esperar ver contenido cifrado.** TLS protege los datos; Wireshark muestra la estructura y los metadatos, no el texto plano.
- **Analizar tráfico de terceros sin autorización.** La captura puede revelar comunicaciones privadas y tener implicaciones legales.
- **Sacar conclusiones de un solo paquete.** El contexto, la secuencia y los tiempos importan.

## Criterio de Dominio (Autoevaluación)

- ¿Qué diferencia hay entre un filtro de captura y uno de visualización?
- ¿Por qué en una red conmutada no ves normalmente el tráfico unicast de otros equipos?
- ¿Cómo seguirías una conversación HTTP concreta y qué buscarías en el saludo TCP?
- ¿Qué puede y qué no puede revelar Wireshark de una conexión TLS?
- ¿Qué precauciones tomarías antes de publicar un archivo pcap en un portafolio?
- ¿Cómo usarías una captura para confirmar o descartar una alerta de red?

## Sigue aprendiendo

- [Nmap desde cero: escaneo de redes para aprender y defenderte](NMAP.md)
- [Firewalls, IDS e IPS](FIREWALLS-IDS-IPS.md)
- [Modelo OSI y TCP/IP](../redes-cisco/MODELO-OSI-TCPIP.md)
- [DNS, DHCP y NAT](../redes-cisco/DNS-DHCP-NAT.md)
