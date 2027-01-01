---
title: "Cómo montar un laboratorio casero de ciberseguridad sin gastar"
description: "Aprende a montar un laboratorio casero de ciberseguridad con VirtualBox, Proxmox o contenedores, sin gastar y de forma segura."
level: "inicial"
content_type: "guia"
updated: "2026-12-30"
reviewed: "2026-12-30"
reviewed_against: "Documentación de VirtualBox, Proxmox VE, OWASP Juice Shop y Wazuh consultada el 2026-12-30"
official_sources:
  - title: "VirtualBox User Manual"
    url: "https://www.virtualbox.org/manual/"
  - title: "Proxmox VE Documentation"
    url: "https://pve.proxmox.com/pve-docs/"
  - title: "OWASP Juice Shop"
    url: "https://owasp.org/www-project-juice-shop/"
  - title: "Wazuh Documentation"
    url: "https://documentation.wazuh.com/current/index.html"
related:
  - "laboratorios/LAB-WEB-JUICE-SHOP"
  - "laboratorios/LAB-SOC-WAZUH"
  - "redes-cisco/FUNDAMENTOS-REDES"
  - "empleabilidad/PROYECTOS-PORTAFOLIO"
---

# Cómo montar un laboratorio casero de ciberseguridad sin gastar

## Objetivo de esta guía

Aprender ciberseguridad mirando videos o leyendo apuntes tiene un techo bajo. En algún momento hay que equivocarse, romper algo, mirar los logs y volver a intentarlo. El lugar para hacerlo no es la red de la oficina, la wifi del café ni el servidor de un tercero: es un laboratorio propio, aislado y desechable. La buena noticia es que no hace falta comprar equipo nuevo para empezar. Con la computadora que ya usas, software gratuito y un poco de orden, se puede construir un entorno donde practicar escaneo, análisis de tráfico, pruebas web y monitoreo defensivo sin poner en riesgo nada que importe.

Esta guía explica qué es un laboratorio casero (home lab), qué hardware necesitas de verdad, qué opciones de virtualización existen, cómo segmentar la red para que las máquinas vulnerables no queden expuestas y cómo documentar el trabajo. Al final propone tres laboratorios concretos, una lista de compra para quien decida invertir y los errores más frecuentes que hacen que un laboratorio se abandone a las dos semanas. Todos los ejemplos usan direcciones de documentación o rangos de red locales; las prácticas se hacen sobre máquinas propias o con autorización explícita.

## Qué es un laboratorio casero y qué no es

Un laboratorio casero es un conjunto de máquinas virtuales, contenedores, servicios y datos de prueba que viven en equipos bajo tu control y que puedes apagar, restaurar o destruir sin consecuencias para terceros. Su propósito es aprender, experimentar y demostrar habilidades. Puede ser tan pequeño como una máquina virtual con Linux y otra con una aplicación web vulnerable, o tan grande como un servidor con varias máquinas, un cortafuegos y un sistema de monitoreo.

No es, en cambio, una red de máquinas vulnerables conectada directamente a Internet "para ver qué pasa". Tampoco es un entorno con datos reales, contraseñas personales, cuentas de trabajo o clientes de correo personales. Y no es una plataforma para lanzar pruebas contra sistemas que no te pertenecen. La diferencia entre un laboratorio y una infraestructura peligrosa está en tres decisiones: aislamiento de red, ausencia de datos reales y capacidad de restaurar el estado en minutos.

Otra confusión común es pensar que un laboratorio tiene que ser permanente. Un home lab puede ser un proyecto que se levanta un fin de semana, se documenta y se apaga. Lo que perdura es el aprendizaje y las notas; las máquinas son reemplazables. Si entiendes eso, dejarás de posponer la práctica esperando tener el equipo ideal.

## Requisitos mínimos: lo que ya tienes suele alcanzar

El recurso que más limita un laboratorio casero no es el procesador ni el disco: es la memoria RAM. Cada máquina virtual reserva una cantidad de memoria mientras está encendida y el hipervisor compite con tu sistema operativo. Si abres dos o tres máquinas a la vez con 8 GB totales, notarás lentitud y cambios de memoria al disco. Con 16 GB la experiencia es cómoda para casi cualquier práctica introductoria; con 32 GB o más puedes mantener un laboratorio de monitoreo encendido de forma estable.

| Perfil de equipo | RAM | CPU | Disco libre | Qué puedes hacer |
|---|---|---|---|---|
| Portátil básico | 8 GB | 4 hilos | 80-100 GB | Una VM a la vez, contenedores ligeros, Juice Shop local |
| Equipo recomendado | 16 GB | 6-8 hilos | 150-200 GB SSD | Dos o tres VMs simultáneas, laboratorio web y de red |
| Laboratorio de monitoreo | 32 GB | 8 hilos o más | 250 GB o más | Wazuh, dos o tres agentes y máquinas de prueba |
| Servidor dedicado | 32-64 GB | 8-16 hilos | 500 GB SSD | Varias VMs permanentes, Proxmox y snapshots |

El CPU importa, pero sobre todo importa que tenga virtualización por hardware habilitada en el firmware (Intel VT-x o AMD-V en el caso de procesadores compatibles). Muchos equipos la traen desactivada de fábrica; se activa en la configuración de la BIOS o UEFI y conviene comprobarlo antes de instalar cualquier hipervisor. En Windows, el Administrador de tareas muestra si la virtualización está habilitada; en Linux puedes revisar las banderas del procesador con un comando como `grep -Eoc '(vmx|svm)' /proc/cpuinfo`, que devuelve un número mayor que cero cuando la extensión está disponible.

El disco es el segundo cuello de botella. Una máquina virtual de escritorio ligero ocupa entre 10 y 25 GB según la distribución y lo que instales; un servidor con Wazuh en contenedores puede consumir bastante más a medida que crecen los índices. Lo importante es dejar espacio libre para instantáneas (snapshots), imágenes descargadas y logs. Un SSD hace una diferencia enorme en la velocidad de arranque y en la fluidez de la interfaz. Si tu equipo tiene un solo disco y está casi lleno, liberar espacio o añadir un SSD es una mejor inversión que cambiar de procesador.

Finalmente, el sistema operativo anfitrión. Windows, Linux y macOS pueden ejecutar hipervisores de tipo 2 (VirtualBox, VMware Workstation) y contenedores. Proxmox VE, en cambio, se instala como sistema operativo base dedicado, por lo que solo tiene sentido en un equipo que puedas destinar por completo al laboratorio. Elegir la herramienta según el equipo disponible es más sensato que forzar un servidor dedicado cuando bastaba una máquina virtual.

## Opciones de virtualización sin gastar

### VirtualBox

VirtualBox es un hipervisor de tipo 2 gratuito y de código abierto que se instala como una aplicación más sobre Windows, Linux o macOS. Su manual oficial describe con detalle la creación de máquinas, las redes virtuales, las instantáneas y las carpetas compartidas. Es la puerta de entrada más sencilla: descargas una imagen ISO de una distribución Linux, creas una máquina, le asignas memoria y disco, y en pocos minutos tienes un sistema aislado.

Sus ventajas para empezar son la interfaz gráfica clara, el amplio soporte de sistemas invitados y la facilidad para experimentar con redes internas. Entre sus límites están el rendimiento inferior al de un hipervisor nativo, especialmente en gráficos y en máquinas con muchos núcleos, y la necesidad de que el anfitrión esté encendido para que las máquinas funcionen. Para un laboratorio de aprendizaje, sin embargo, es más que suficiente y permite practicar la mayoría de los ejercicios de esta colección.

### Proxmox VE

Proxmox VE es una plataforma de virtualización basada en Debian que combina KVM para máquinas virtuales y LXC para contenedores, con una interfaz web de administración y soporte para almacenamiento compartido, clústeres y copias de seguridad. Se instala como sistema operativo base en un equipo dedicado y se administra desde el navegador. Su documentación oficial cubre la instalación, la red, el almacenamiento y la gestión de máquinas y contenedores.

Proxmox es atractivo cuando tienes un equipo de escritorio antiguo o una mini PC que puede quedar encendida como servidor. La ventaja es que las máquinas pueden seguir funcionando sin que tu portátil esté abierto, que los contenedores LXC son muy ligeros y que las instantáneas y copias de seguridad están integradas. La contrapartida es una curva de aprendizaje algo mayor: hay que entender la configuración de red del anfitrión, los puentes virtuales y la administración del almacenamiento. Además, conviene no exponer la interfaz web a Internet sin protección y mantener el sistema actualizado.

### Contenedores

Los contenedores (Docker, Podman) no sustituyen a las máquinas virtuales cuando necesitas un sistema operativo completo con kernel propio, pero para servicios concretos son imbatibles en consumo de recursos y velocidad de despliegue. Una aplicación web vulnerable como OWASP Juice Shop puede levantarse con un solo comando y detenerse con otro, sin instalar nada de forma permanente.

La contrapartida es que los contenedores comparten el kernel del anfitrión y que, por defecto, publicar un puerto con `-p 3000:3000` lo expone en todas las interfaces de red del equipo. Para un laboratorio conviene publicar solo en la interfaz local, por ejemplo `-p 127.0.0.1:3000:3000`, y revisar qué montajes de volumen y privilegios se conceden. Un contenedor vulnerable puede ser muy útil para aprender, pero no debería convivir con tus archivos personales ni con credenciales reales. Si quieres profundizar en el aislamiento, revisa la guía de [contenedores y Kubernetes](../containers-kubernetes/CONTENEDORES.md).

### Nube gratuita y máquinas de prueba

Las principales nubes públicas ofrecen niveles gratuitos o créditos de prueba para nuevas cuentas. Son útiles para probar servicios que serían costosos en local, como un directorio, una base de datos gestionada o un entorno de detección en la nube. Sin embargo, conviene leer con atención las condiciones vigentes: los límites de tiempo, los recursos incluidos y el costo que se aplica cuando el crédito se agota cambian con frecuencia y pueden generar cargos inesperados si dejas una máquina encendida.

Si usas la nube para practicar, aplica las mismas reglas que en local: nada de datos reales, grupo de seguridad restringido a tu dirección IP, etiquetas para identificar que es un laboratorio, alertas de presupuesto y un recordatorio para destruir los recursos al terminar. Recuerda que en la nube el aislamiento de red no depende solo de ti: depende de configurar correctamente las reglas del proveedor.

| Herramienta | Tipo | Ideal para | Punto a vigilar |
|---|---|---|---|
| VirtualBox | Hipervisor tipo 2 | Empezar en Windows, Linux o macOS | Rendimiento y consumo del anfitrión |
| VMware Workstation | Hipervisor tipo 2 | Escritorio con buena integración gráfica | Licencias y condiciones de uso vigentes |
| Proxmox VE | Hipervisor tipo 1 con LXC | Servidor casero encendido 24/7 | Curva de red, almacenamiento y exposición web |
| Contenedores | Aislamiento de procesos | Servicios ligeros y desechables | Puertos publicados, volúmenes y kernel compartido |
| Nube gratuita | Infraestructura remota | Pruebas con servicios gestionados | Costos, cuotas y reglas de red |

## Cómo diseñar la red del laboratorio

La decisión más importante de seguridad en un home lab es cómo se conecta a la red. Los hipervisores ofrecen varios modos de red, y cada uno tiene un propósito distinto. Si todas las máquinas usan el modo puente (bridged), aparecen como equipos más en tu red doméstica: los escaneos y las máquinas vulnerables quedan al alcance del resto de la casa y, si el router tiene el servicio de administración remota activado, de cualquiera que llegue a la red. Para un laboratorio de ataque y defensa, el modo puente debería ser la excepción, no la norma.

La configuración recomendada es crear una red aislada para las máquinas de práctica. En VirtualBox se consigue con una red "solo anfitrión" (host-only) o con una red interna (internal network); en VMware, una red host-only o personalizada; en Proxmox, un puente Linux sin puerto físico asociado o una VLAN dedicada. La máquina atacante y las máquinas objetivo se conectan a esa red. Si necesitas que las máquinas tengan salida a Internet para actualizar paquetes, añade una segunda interfaz en modo NAT a la máquina que lo requiera, preferiblemente de forma temporal. Una configuración típica de laboratorio es asignar a la red aislada un rango como `192.168.56.0/24`, con el anfitrión en `192.168.56.1` y las máquinas en direcciones estáticas o reservadas.

| Modo de red | Quién ve la máquina | Salida a Internet | Uso recomendado en el lab |
|---|---|---|---|
| NAT | Solo el anfitrión | Sí, a través del anfitrión | Actualizaciones y descargas puntuales |
| Solo anfitrión (host-only) | Anfitrión y máquinas de la misma red virtual | No | Red principal de práctica |
| Red interna | Solo máquinas de esa red virtual | No | Aislar un segmento de ataque por completo |
| Puente (bridged) | Toda la red física | Sí | Casos concretos con autorización y cuidado |
| NAT de red | Red virtual + salida mediante el anfitrión | Sí | Varias máquinas que necesitan Internet y hablarse entre sí |

Un error frecuente es conectar la máquina atacante a la red doméstica "para poder descargar herramientas" y dejar también allí los objetivos. Si necesitas Internet, agrega una interfaz NAT solo a la máquina que vaya a descargar cosas, configura las actualizaciones y luego desconéctala. Para ahondar en direccionamiento, NAT y subredes, consulta [fundamentos de redes](../redes-cisco/FUNDAMENTOS-REDES.md) y [segmentación con VPN y proxy](../network-security/VPN-PROXY-SEGMENTACION.md).

## Instantáneas, respaldos y orden

Las instantáneas (snapshots) son una de las funciones más útiles de cualquier hipervisor y también una de las peor entendidas. Una instantánea guarda el estado de la máquina en un momento dado: disco, memoria si así lo eliges y configuración. En VirtualBox se toman desde el menú de la máquina; en Proxmox, desde la pestaña de instantáneas de la VM o del contenedor. La práctica recomendada es tomar una instantánea con la máquina apagada y con un nombre descriptivo, por ejemplo `base-limpia-2026-12`, antes de instalar un servicio, de probar una configuración arriesgada o de simular un ataque.

Las instantáneas no son un respaldo. Dependen de la salud del disco del anfitrión, crecen con cada cambio y pueden ralentizar la máquina si se acumulan. Para un laboratorio conviene combinarlas con exportaciones o copias de seguridad reales: exportar la máquina en formato OVA, copiar el disco virtual con la VM apagada o usar las copias programadas de Proxmox. Una regla sencilla es mantener una instantánea "base limpia" por máquina, borrar las intermedias cuando ya no sirvan y guardar una copia externa de las imágenes que tardarías mucho en reconstruir.

También ayuda poner límites. Un laboratorio sin límites se llena de máquinas a medio configurar que nadie recuerda para qué servían. Asigna a cada máquina un nombre claro, por ejemplo `web-juice`, `soc-wazuh` o `victima-linux`, y anota en tu cuaderno su dirección, propósito, credenciales de laboratorio y estado. Cuando termines una práctica, apaga lo que no uses y elimina lo que ya no aporte.

## Organización y documentación del laboratorio

Un laboratorio útil se parece más a un cuaderno de ingeniería que a una colección de discos virtuales. Antes de instalar la primera máquina, crea una carpeta para el proyecto con una estructura sencilla: `iso/` para las imágenes descargadas, `vms/` o `backups/` para las copias, `notas/` para el diario y `evidencias/` para capturas y archivos de salida. Si usas Git para las notas, añade un `.gitignore` que excluya imágenes ISO, discos virtuales y cualquier archivo pesado o con datos sensibles; Git es para el texto, no para las máquinas.

Documenta cada sesión con un formato breve y constante: fecha, objetivo de la práctica, máquina utilizada, pasos realizados, comandos relevantes, resultado observado, problemas y siguiente paso. Un párrafo por sesión suele bastar, pero si haces una prueba concreta, guarda la evidencia: el comando ejecutado, la salida recortada, una captura de la alerta o el archivo PCAP. Con el tiempo, ese diario se convierte en la materia prima de tu portafolio: un laboratorio documentado demuestra criterio y constancia mucho mejor que una lista de herramientas instaladas. En [proyectos de portafolio](../empleabilidad/PROYECTOS-PORTAFOLIO.md) encontrarás ideas para convertir estas notas en piezas presentables.

## Tres laboratorios para empezar

No necesitas montarlo todo el primer día. Estos tres recorridos son independientes, se pueden hacer con software gratuito y cada uno deja un artefacto que puedes mostrar.

### Laboratorio web

El objetivo es tener una aplicación deliberadamente vulnerable en local y un proxy para observarla. Levanta OWASP Juice Shop en un contenedor publicado solo en `127.0.0.1` y configura un perfil de navegador dedicado que pase por un proxy de pruebas. El laboratorio te enseña a leer peticiones y respuestas, a modificar parámetros y a documentar hallazgos. La guía paso a paso está en [Primer laboratorio web con OWASP Juice Shop y Burp Suite](LAB-WEB-JUICE-SHOP.md), y los conceptos de fondo en [Burp Suite desde cero](../web-owasp/BURP-SUITE.md).

### Laboratorio SOC

El objetivo es generar eventos, recolectarlos y detectarlos. Instala Wazuh en una máquina virtual con suficiente memoria, añade un agente en una segunda máquina Linux o Windows y ejecuta acciones controladas para ver las alertas resultantes. Aprenderás qué es un decodificador, cómo se escribe una regla, qué es el monitoreo de integridad de archivos y cómo se hace el triaje de una alerta. El recorrido completo está en [Laboratorio SOC casero con Wazuh](LAB-SOC-WAZUH.md).

### Laboratorio de red

El objetivo es descubrir y observar tráfico en una red que controlas. Crea dos o tres máquinas en la red host-only, inventaría sus puertos con Nmap y captura con Wireshark el tráfico que generas al conectarte a ellas. Verás el handshake TCP, las consultas DNS, las peticiones HTTP sin cifrar y los errores de resolución. Empieza por [Nmap desde cero](../network-security/NMAP.md) y [Wireshark para analistas](../network-security/WIRESHARK.md); la teoría de protocolos está en [el modelo OSI y TCP/IP](../redes-cisco/MODELO-OSI-TCPIP.md).

## Seguridad del propio laboratorio

Que sea un laboratorio no significa que no haya que protegerlo. Las máquinas vulnerables son vulnerables de verdad, y si quedan expuestas pueden ser comprometidas por cualquiera que las encuentre. Aplica estas medidas como norma:

1. **Aísla las máquinas de práctica en una red host-only o interna.** El modo puente solo para una máquina concreta y de forma temporal.
2. **No publiques servicios vulnerables en todas las interfaces.** En Docker, usa `127.0.0.1`; en el hipervisor, cortafuegos del anfitrión para bloquear el acceso desde la red física.
3. **No reutilices credenciales reales.** Crea cuentas y contraseñas exclusivas del laboratorio, aunque sean sencillas porque solo viven aisladas. Nunca uses tu correo, tus contraseñas ni tus tokens personales dentro de las máquinas de práctica.
4. **Mantén el hipervisor y las imágenes actualizados.** Las herramientas de virtualización también tienen vulnerabilidades; aplicar sus actualizaciones forma parte de la higiene básica.
5. **Instala el certificado de interceptación solo en un perfil dedicado.** Si un proxy de pruebas necesita un certificado raíz propio, instálalo únicamente en el perfil de navegador o en la VM del laboratorio, y retíralo cuando termines.
6. **Etiqueta y aísla la red.** Si compartes la red doméstica, no anuncies el laboratorio a Internet, no actives el reenvío de puertos del router hacia estas máquinas y no uses el laboratorio como salida hacia redes ajenas.
7. **Ten un plan para apagar y restaurar.** Una instantánea base limpia y una copia externa permiten deshacer un compromiso sin discusiones.

## Lista de compra si decides invertir

Si después de unas semanas de práctica decides que quieres un laboratorio más permanente, este es el orden de prioridad recomendado. No gastes antes de necesitarlo.

| Prioridad | Componente | Por qué | Nota |
|---|---|---|---|
| 1 | Más RAM | Es el recurso que más limitan las VMs | Comprueba compatibilidad y ranuras libres |
| 2 | SSD | Arranque, snapshots y fluidez | Mejor un SSD adicional que un procesador nuevo |
| 3 | Mini PC o equipo usado | Servidor Proxmox encendido sin consumir mucho | Considera virtualización por hardware y consumo |
| 4 | Segundo monitor | Comodidad para leer guías, logs y terminal | Opcional, pero mejora el estudio |
| 5 | Segunda interfaz de red | Segmentación física más clara | Útil si compartes laboratorio en casa |

Un equipo de escritorio de hace algunos años con 32 GB de RAM y un SSD puede ser un excelente servidor de laboratorio. Antes de comprar, verifica que el equipo admita virtualización por hardware y que puedes acceder a la BIOS o UEFI. Si tu presupuesto es cero, empieza con lo que tienes y con contenedores ligeros; el manual de VirtualBox y la documentación de Proxmox VE son gratuitos y más que suficientes para aprender las mecánicas.

## Errores comunes

| Error | Consecuencia | Cómo evitarlo |
|---|---|---|
| Conectar todas las VMs en modo puente | Las máquinas vulnerables quedan expuestas a la red doméstica | Usar red host-only o interna por defecto |
| Publicar contenedores en `0.0.0.0` sin intención | Cualquiera en la red puede alcanzar la aplicación | Publicar en `127.0.0.1` y revisar reglas del cortafuegos |
| Usar datos o cuentas personales dentro del lab | Riesgo real de fuga si una máquina se ve comprometida | Datos ficticios y perfiles separados |
| Acumular instantáneas sin limpiarlas | Disco lleno y VM lenta | Una base limpia por VM y borrar las intermedias |
| No documentar nada | El aprendizaje se pierde y no hay portafolio | Diario breve por sesión y evidencias guardadas |
| Empezar por el servidor más ambicioso | Frustración y abandono | Primer lab ligero: una VM, un servicio, una observación |

## Criterio de Dominio (Autoevaluación)

1. ¿Puedes explicar la diferencia entre NAT, red solo anfitrión y modo puente, y decir cuál usarías para una máquina vulnerable?
2. ¿Qué recurso limita más el número de máquinas virtuales simultáneas y cómo lo comprobarías en tu equipo?
3. ¿Por qué una instantánea no sustituye a un respaldo y qué combinación usarías en tu laboratorio?
4. Describe cómo publicarías una aplicación vulnerable en Docker sin exponerla a la red doméstica.
5. ¿Qué información mínima anotarías después de una sesión de práctica para que sirva como evidencia de portafolio?

## Sigue aprendiendo

- [Primer laboratorio web con OWASP Juice Shop y Burp Suite](LAB-WEB-JUICE-SHOP.md)
- [Laboratorio SOC casero con Wazuh: logs, detecciones y alertas](LAB-SOC-WAZUH.md)
- [Fundamentos de redes](../redes-cisco/FUNDAMENTOS-REDES.md)
- [Proyectos de portafolio](../empleabilidad/PROYECTOS-PORTAFOLIO.md)
