---
title: "Laboratorio SOC casero con Wazuh: logs, detecciones y alertas"
description: "Construye un laboratorio SOC casero con Wazuh: despliegue, ingesta de logs, reglas de detección, simulación de ataques controlada y análisis de alertas."
level: "intermedio"
content_type: "guia"
updated: "2026-12-30"
reviewed: "2026-12-30"
reviewed_against: "Documentación de Wazuh, MITRE ATT&CK y Atomic Red Team consultada el 2026-12-30"
official_sources:
  - title: "Wazuh Documentation"
    url: "https://documentation.wazuh.com/current/index.html"
  - title: "Wazuh Quickstart"
    url: "https://documentation.wazuh.com/current/quickstart.html"
  - title: "Atomic Red Team"
    url: "https://github.com/redcanaryco/atomic-red-team"
  - title: "MITRE ATT&CK"
    url: "https://attack.mitre.org/"
related:
  - "laboratorios/HOME-LAB"
  - "blue-team/SIEM-MITRE"
  - "blue-team/TRIAGE-DE-ALERTAS"
  - "blue-team/LOGS-Y-ALERTAS"
---

# Laboratorio SOC casero con Wazuh: logs, detecciones y alertas

## Objetivo de esta guía

Un SIEM de juguete que solo muestra gráficos no enseña a investigar. Este laboratorio propone algo más útil: montar Wazuh en un entorno propio, conectar uno o dos equipos de prueba, generar eventos de forma controlada y recorrer el camino completo desde el log crudo hasta una alerta analizada y documentada. Es la forma más práctica de entender cómo trabajan un SOC y un analista de detección sin necesitar infraestructura corporativa.

Wazuh es una plataforma de seguridad de código abierto que combina agente, gestor, indexador y panel web. El agente recoge eventos del equipo, el gestor los decodifica y evalúa con reglas, el indexador almácena los datos y el panel permite buscar, visualizar y crear detecciones. En este ejercicio usarás esas piezas para responder preguntas concretas: ¿quién inició sesión?, ¿qué proceso se ejecutó?, ¿cambió un archivo sensible?, ¿qué evento corresponde a una técnica de MITRE ATT&CK?

Antes de empezar, monta tu entorno aislado con [HOME-LAB.md](HOME-LAB.md) y repasa [SIEM y MITRE ATT&CK](../blue-team/SIEM-MITRE.md). Todas las pruebas se hacen en máquinas propias o con autorización explícita.

## Arquitectura y requisitos

Para un laboratorio casero alcanza con tres piezas:

| Componente | Función | Dónde vive |
|---|---|---|
| Wazuh manager | Recibe eventos, decodifica y aplica reglas | Servidor del laboratorio |
| Wazuh indexer | Almacena e indexa alertas y eventos | Servidor del laboratorio |
| Wazuh dashboard | Interfaz web de búsqueda y visualización | Servidor del laboratorio |
| Wazuh agent | Recoge logs, inventario, FIM y SCA | Equipo de prueba |

La documentación oficial ofrece un despliegue de paquete único para pruebas y opciones con contenedores o máquinas separadas. Para empezar, la instalación de un solo nodo es la más sencilla. Necesitarás al menos 4 GB de RAM para el servidor y algo de disco para índices; con 8 GB el laboratorio respira mejor. Si usas Docker, revisa la guía oficial de despliegue y asigna los montajes de almacenamiento adecuados para que los datos sobrevivan a un reinicio.

En una máquina virtual dedicada, instala una distribución Linux actualizada siguiendo el quickstart de Wazuh. No la expongas a internet. Si el panel queda accesible desde tu red local, cámbiale las credenciales por defecto y restringe el acceso por cortafuegos. Un laboratorio vulnerable conectado a la red doméstica es una mala idea.

## Despliegue y primer contacto

Después de instalar, comprueba que los servicios están arriba y que puedes abrir el panel. La documentación oficial indica los nombres de servicio y los comandos de verificación según el método de instalación. En Docker suele usarse `docker compose ps`; en instalación nativa, herramientas como `systemctl` o los comandos del gestor. Lo importante es confirmar tres cosas: el gestor está escuchando, el indexador responde y el panel muestra el estado de los componentes.

Crea un usuario de laboratorio y no reutilices contraseñas personales. Anota en tu bitácora la versión instalada, el sistema operativo del servidor, los recursos asignados y cualquier cambio de configuración. Esta información te servirá cuando dentro de una semana quieras recordar por qué una regla no funcionaba.

## Conectar agentes y centralizar logs

Instala el agente de Wazuh en una máquina de prueba Linux o Windows y regístralo contra el gestor. La documentación oficial incluye el asistente `wazuh-agent` y los pasos para registrar el agente. En una instalación de laboratorio con certificados, verifica que el agente y el gestor tienen la misma fecha y hora: una diferencia de reloj produce errores de TLS y eventos con marcas de tiempo raras.

Para el agente Linux, los logs más útiles al principio son `/var/log/auth.log` o `/var/log/secure` según la distribución, además de los eventos de `sudo`. Para un agente Windows, habilita la recolección de eventos de seguridad, sistema y PowerShell. La configuración del agente vive en `ossec.conf`; allí se declaran las localizaciones de logs (`localfile`) y se ajusta el envío. Si quieres añadir un log propio de una aplicación, puedes crear un archivo en `/var/log` con líneas de prueba y declararlo como `localfile`.

Comprueba que los eventos llegan al panel. Busca por el nombre del agente y por un mensaje que hayas generado, por ejemplo un inicio de sesión fallido o una línea escrita a mano en un log de prueba. Si no aparece nada, revisa en este orden: estado del agente, conectividad y certificados, ruta del archivo, permisos de lectura del agente y filtros de la búsqueda.

## Escribir una regla de detección

Las reglas de Wazuh se organizan por niveles, desde eventos informativos hasta alertas de alta severidad. Una regla básica comprueba un evento ya decodificado y asigna un nivel. Por ejemplo, el siguiente fragmento es una regla de laboratorio para detectar una frase concreta en un log propio; no es una regla lista para producción, pero muestra la estructura:

```xml
<group name="lab_logs,">
  <rule id="100100" level="3">
    <decoded_as>syslog</decoded_as>
    <match>LOGIN_LAB_OK</match>
    <description>Evento de prueba de inicio de sesión en el laboratorio.</description>
  </rule>
</group>
```

Guárdala en un archivo de reglas local, por ejemplo `/var/ossec/etc/rules/local_rules.xml`, valida la sintaxis con las herramientas de Wazuh y reinicia o recarga el gestor. Genera el evento correspondiente en la máquina de prueba y comprueba que aparece la alerta con el nivel esperado. Este ciclo —cambiar una regla, generar un evento, verificar— es la esencia de la ingeniería de detección.

Para detecciones más realistas, estudia decoders y reglas existentes antes de escribir las tuyas. Wazuh ya incluye reglas para autenticación, sudo, cambios de archivos, actividades sospechosas de PowerShell y muchos otros casos. Duplicar una regla existente con otro ID solo genera ruido. Es mejor consultar la documentación, habilitar las que necesitas y ajustar umbrales y frecuencias según tu entorno.

## FIM, inventario y configuración

El módulo de integridad de archivos (FIM) vigila cambios en rutas que declares. Agrega una carpeta de prueba con un archivo sensible, modifica su contenido y observa cómo aparece el evento. En Windows puedes vigilar una carpeta de usuario o una clave del registro; en Linux, un archivo de configuración de prueba. Documenta qué ruta vigilas, por qué y qué cambio generaste.

El inventario de agentes y el módulo SCA (Security Configuration Assessment) añaden contexto sobre paquetes instalados, puertos y controles de hardening. No son el objetivo principal del laboratorio, pero conviene verlos una vez para entender que un SOC no solo mira alertas: también necesita saber qué activos existen y cómo están configurados.

## Simulación controlada de actividad

Para probar detecciones necesitas eventos. Puedes generarlos de forma inofensiva con comandos locales, como varios intentos fallidos de inicio de sesión contra una cuenta de prueba de tu VM, creación de usuarios locales, cambios de permisos en una carpeta vigilada o ejecución de PowerShell que solo escriba un mensaje. No uses malware real ni ataques contra terceros.

Atomic Red Team es una colección de pruebas atómicas mapeadas a MITRE ATT&CK que se usa en laboratorios para validar detecciones. Si decides usarla, revisa cada prueba antes de ejecutarla, elige solo técnicas de bajo impacto, ejecútalas en la VM de prueba y comprueba qué regla de Wazuh se disparó. No Pegues comandos de Internet sin leerlos. El objetivo es aprender a cerrar el ciclo entre una técnica adversarial, la telemetría que genera y la detección que la debe atrapar.

Registra cada simulación con hora, máquina, técnica de ATT&CK, comando o acción, log esperado y alerta obtenida. Esa bitácora es oro para un portafolio y para explicar en una entrevista cómo piensas.

## Del evento a la alerta: triage en Wazuh

Cuando una alerta aparece, no la cierres sin más. Sigue un flujo sencillo:

1. **Valida la alerta.** ¿Es real o de laboratorio? ¿Qué agente y qué regla la generaron?
2. **Contextualiza.** Revisa la cuenta, el proceso, la máquina y los eventos cercanos en el tiempo.
3. **Correlaciona.** ¿Hubo antes otros inicios fallidos, una escalada de permisos o un cambio de archivos?
4. **Clasifica.** ¿Es un falso positivo, una actividad esperada de administración o una simulación tuya?
5. **Documenta.** Guarda la consulta, un extracto de los eventos y tu conclusión.
6. **Mejora.** Si la regla produjo demasiado ruido o no detectó tu prueba, ajusta la regla y vuelve a probar.

Enlaza cada alerta con [MITRE ATT&CK](https://attack.mitre.org/) cuando sea posible. Al principio basta una técnica aproximada; lo importante es que justifiques por qué.

## Convertirlo en proyecto de portafolio

Un laboratorio de Wazuh bien documentado puede presentarse como proyecto en tu CV si cumples tres condiciones: es reproducible, está aislado y explicas las decisiones. Publica un repositorio con el diagrama de arquitectura, los pasos de despliegue, las reglas personalizadas, las pruebas realizadas y tres o cuatro alertas analizadas. No publiques direcciones IP reales, credenciales, datos personales ni configuraciones que expongan tu red doméstica.

Explica también lo que no funcionó: una regla que generaba falsos positivos, una integración que no lograste hacer, un límite de recursos. Los reclutadores técnicos valoran más un análisis honesto que una lista de herramientas.

## Problemas comunes

- **El agente aparece desconectado.** Revisa certificados, versiones, hora del sistema y conectividad al puerto del gestor.
- **Los eventos no aparecen.** Comprueba la ruta del archivo, los permisos y el formato; es posible que Wazuh no reconozca el decoder.
- **El panel va lento.** El indexador consume memoria y disco; revisa los límites de Docker o de la máquina virtual.
- **Demasiadas alertas.** No todas las reglas son adecuadas para tu laboratorio. Ajusta, desactiva o correlaciona.
- **La regla nueva no se dispara.** Valida la sintaxis, confirma que el evento coincide con el decoder esperado y revisa el orden de evaluación.
- **Se mezclan zonas horarias.** Configura NTP y revisa la zona horaria del servidor y del panel.

## Criterio de Dominio (Autoevaluación)

- ¿Puedes explicar qué hace el agente, qué hace el gestor y para qué sirven el indexador y el dashboard?
- ¿Cómo comprobarías que una regla nueva funciona sin acceso a internet ni a sistemas ajenos?
- ¿Qué señales revisarías antes de clasificar una alerta como falso positivo?
- ¿Qué riesgo implica conectar el panel de Wazuh a la red local sin cambiar credenciales?
- ¿Cómo enlazarías una prueba de laboratorio con una técnica de MITRE ATT&CK?
- ¿Qué información excluirías de un repositorio público de portafolio y por qué?

## Sigue aprendiendo

- [Cómo montar un laboratorio casero de ciberseguridad sin gastar](HOME-LAB.md)
- [SIEM y MITRE ATT&CK: cómo detectar ataques en la práctica](../blue-team/SIEM-MITRE.md)
- [Triage de alertas: cómo investigar una alerta paso a paso](../blue-team/TRIAGE-DE-ALERTAS.md)
- [Logs y alertas](../blue-team/LOGS-Y-ALERTAS.md)
