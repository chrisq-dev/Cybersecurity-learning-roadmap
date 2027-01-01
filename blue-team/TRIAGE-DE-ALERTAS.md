---
title: "Triage de alertas: cómo investigar una alerta paso a paso"
description: "Triage de alertas paso a paso: validar, contextualizar, correlacionar, clasificar y escalar incidentes con un método repetible para analistas SOC."
level: "intermedio"
content_type: "guia"
updated: "2026-12-30"
reviewed: "2026-12-30"
reviewed_against: "NIST SP 800-61 Rev. 3, MITRE ATT&CK, CISA y documentación de Wazuh consultados el 2026-12-30"
official_sources:
  - title: "NIST SP 800-61 Rev. 3: Incident Response Recommendations and Considerations"
    url: "https://csrc.nist.gov/pubs/sp/800/61/r3/final"
  - title: "MITRE ATT&CK"
    url: "https://attack.mitre.org/"
  - title: "CISA Federal Government Cybersecurity Incident and Vulnerability Response Playbooks"
    url: "https://www.cisa.gov/sites/default/files/2024-08/Federal_Government_Cybersecurity_Incident_and_Vulnerability_Response_Playbooks_508C.pdf"
  - title: "Wazuh Documentation"
    url: "https://documentation.wazuh.com/current/index.html"
related:
  - "blue-team/DIA-A-DIA-SOC-N1"
  - "blue-team/SIEM-MITRE"
  - "blue-team/LOGS-Y-ALERTAS"
  - "blue-team/RESPUESTA-INCIDENTES"
---

# Triage de alertas: cómo investigar una alerta paso a paso

## Objetivo de esta guía

El triage es el proceso de recibir una alerta, obtener suficiente contexto para entender qué está pasando y decidir qué hacer con ella. Es la actividad central de un analista SOC de nivel 1 y la base sobre la que se construyen la respuesta a incidentes y la caza de amenazas. Hacerlo bien no consiste en memorizar comandos, sino en aplicar un método repetible que reduzca el ruido, evite decisiones precipitadas y deje evidencia para el siguiente analista.

Esta guía te propone un modelo mental sencillo y un flujo de trabajo paso a paso. Usaremos ejemplos de una alerta de fuerza bruta y de una ejecución sospechosa de PowerShell en un laboratorio. Verás cómo validar, contextualizar, correlacionar, clasificar y escalar, y cómo documentar cada decisión. Puedes complementar la lectura con [Día a día de un analista SOC N1](DIA-A-DIA-SOC-N1.md), [SIEM y MITRE ATT&CK](SIEM-MITRE.md) y [Respuesta a incidentes](RESPUESTA-INCIDENTES.md).

## Qué es el triage y qué no es

El triage es una evaluación inicial bajo incertidumbre. No es un análisis forense completo, no es una investigación de semanas y no es el momento de escribir el informe definitivo del incidente. Tampoco es "cerrar alertas rápido". El objetivo es responder cuatro preguntas:

1. **¿Es real?** ¿La actividad ocurrió y es relevante, o es un falso positivo?
2. **¿Qué pasó?** ¿Quién, qué, cuándo, dónde y cómo?
3. **¿Qué tan grave es?** ¿Qué activos, cuentas o datos están involucrados y qué impacto potencial hay?
4. **¿Qué hago ahora?** ¿Cierro, escalo, pido más información o activo un playbook?

Un buen triage puede terminar en un cierre bien justificado o en un escalado con contexto. Ambos son resultados válidos. Lo que no es válido es un cierre sin explicación o un escalado sin información.

## El modelo mental: cuatro preguntas

Antes de abrir diez pestañas, ordena tu cabeza con estas cuatro preguntas. Te ayudarán a no perderte cuando la alerta parezca grave o cuando el SIEM devuelva miles de eventos.

**¿Es real?** Empieza por verificar la fuente. ¿La regla se disparó por un evento real o por un problema de ingesta? ¿El evento está duplicado? ¿La hora coincide con la alerta? A veces una alerta de "inicio de sesión fallido" es en realidad un usuario que cambió su contraseña y su dispositivo intenta reconectar.

**¿Qué pasó?** Construye una línea de tiempo mínima. ¿Qué cuenta? ¿Qué proceso? ¿Qué host? ¿Qué dirección IP? ¿Hubo una acción antes o después? Si es un inicio de sesión, ¿desde dónde y con qué método? Si es un proceso, ¿quién lo ejecutó y desde qué directorio?

**¿Qué tan grave es?** No todos los eventos tienen el mismo peso. Un intento fallido contra una cuenta de servicio sin privilegios no es igual que un inicio de sesión exitoso en una cuenta de administrador desde una IP externa. Considera el activo, la identidad, los privilegios, la exposición y si hubo éxito.

**¿Qué hago ahora?** Decide y documenta. Puede ser cerrar como falso positivo, escalar a N2, abrir un ticket de investigación, contactar al usuario o activar un playbook. Si no puedes decidir, escala con lo que tienes y explica qué información falta.

## Paso 1: validar la alerta y las fuentes

Lo primero es confirmar que la alerta corresponde a un evento real y que los datos son confiables. Revisa la consulta que generó la alerta, la hora del evento, el host y el usuario. Si el SIEM te permite ver el evento original, hazlo: a veces la alerta es una agregación y el evento crudo tiene detalles que cambian la interpretación.

Preguntas útiles:

- ¿La fuente de logs está funcionando y actualizada?
- ¿El evento está repetido o duplicado por dos integraciones?
- ¿La marca de tiempo es coherente con la zona horaria del panel?
- ¿La regla tiene un historial de falsos positivos conocidos?
- ¿El activo existe en el inventario y tiene el rol que esperamos?

En un laboratorio con Wazuh, por ejemplo, una regla de fuerza bruta puede dispararse por pruebas tuyas de días anteriores si el índice conserva eventos antiguos. Revisa siempre la línea de tiempo y el contexto. En producción, una regla de detección de PowerShell puede alertar por un script de administración legítimo que se ejecuta cada noche.

## Paso 2: enriquecer con contexto

El evento crudo rara vez cuenta toda la historia. Necesitas enriquecerlo con identidad, activo, red y amenaza.

**Identidad:** ¿La cuenta es de usuario, de servicio o privilegiada? ¿Cuándo se creó? ¿Tiene inicio de sesión interactivo? ¿Está deshabilitada? ¿Se usa en varios equipos? ¿Es una cuenta compartida? En Active Directory o en tu proveedor de identidad puedes revisar grupos, último inicio de sesión y estado de la cuenta.

**Activo:** ¿Qué es el host? ¿Un portátil, un servidor de producción, una máquina de desarrollo, un contenedor? ¿Qué criticidad tiene? ¿Quién es su responsable? ¿Tiene EDR funcionando? ¿Está en el inventario?

**Red:** ¿La IP es interna o externa? ¿Pertenece a la VPN, a una sucursal, a un proveedor cloud? ¿El puerto y el protocolo tienen sentido para esa aplicación? ¿Hay conexiones a dominios sospechosos? Puedes usar herramientas de inteligencia de amenazas, pero recuerda que una reputación "mala" no confirma un compromiso por sí sola.

**Línea base:** ¿Es habitual que esa cuenta inicie sesión a esa hora? ¿Ese servidor suele ejecutar PowerShell? ¿Ese usuario suele conectarse desde esa ubicación? La línea base se construye con el tiempo y con el conocimiento del entorno. Si no la tienes, pregunta a alguien que conozca la operación.

## Paso 3: correlacionar eventos y construir una línea de tiempo

Los incidentes rara vez son un solo evento. Correlaciona por usuario, host, IP, proceso o identificador de sesión en una ventana de tiempo razonable. Busca:

- Intentos fallidos seguidos de un inicio de sesión exitoso.
- Creación de un proceso raro justo después de una sesión remota.
- Descarga de archivos y ejecución posterior.
- Cambios de permisos o de grupos poco después de un acceso.
- Conexiones salientes a dominios recientes o poco comunes.
- Actividad de una cuenta en dos ubicaciones incompatibles.

En un SIEM esto se hace con búsquedas por campos y correlación temporal. En un laboratorio puedes hacerlo con Wazuh y con logs de un agente Linux o Windows. La guía de [Laboratorio SOC casero con Wazuh](../laboratorios/LAB-SOC-WAZUH.md) muestra cómo montar ese entorno. Si no tienes SIEM, los logs del sistema y de aplicación siguen siendo útiles; lo importante es ordenar los eventos.

## Paso 4: mapear a MITRE ATT&CK

MITRE ATT&CK es una base de conocimiento de tácticas y técnicas adversarias. No es una lista de productos ni una herramienta de puntuación. Úsala para describir qué está haciendo el adversario de forma compartida. Por ejemplo, intentos de fuerza bruta contra SSH o RDP se relacionan con **Credential Access** y técnicas como fuerza bruta; una ejecución de PowerShell con parámetros codificados puede relacionarse con **Execution** y **Defense Evasion**.

No necesitas identificar la técnica exacta para hacer un buen triage. Si dudas, anota la táctica general y explica tu razonamiento. El mapeo sirve para tres cosas: comunicar el comportamiento, decidir qué telemetría revisar y priorizar qué detectar después. Enlaza esta práctica con [SIEM y MITRE ATT&CK](SIEM-MITRE.md) y con [Ingeniería de detección](DETECTION-ENGINEERING.md).

## Paso 5: clasificar verdadero o falso positivo y severidad

Un **falso positivo** es una alerta que no corresponde a la actividad que la regla pretendía detectar, o que corresponde a una actividad legítima y esperada. Un **verdadero positivo** es una alerta que refleja actividad real relevante. Un **falso negativo** es lo contrario de una alerta: una actividad maliciosa que no se detectó.

La severidad debe considerar el impacto y la probabilidad. Un inicio de sesión exitoso de una cuenta administrativa desde una IP externa desconocida es más grave que diez intentos fallidos contra un usuario común. Un proceso de PowerShell en un servidor de base de datos ejecutado por una cuenta de servicio puede ser normal; el mismo proceso ejecutado por un usuario recién creado y seguido de conexiones externas es otra historia.

No te obsesiones con una escala perfecta. Sé consistente con la taxonomía de tu equipo y explica los factores que justifican tu clasificación. Si el caso es ambiguo, escalalo con tu hipótesis y las preguntas abiertas.

## Paso 6: documentar y escalar

La documentación de triage debe ser breve pero completa. Una plantilla útil:

- **Resumen:** qué alertó y qué concluiste.
- **Evidencia:** eventos, consultas, hashes, IPs, capturas.
- **Línea de tiempo:** eventos relevantes en orden.
- **Contexto:** identidad, activo, línea base, inteligencia.
- **Clasificación:** falso positivo, actividad legítima, sospechoso, incidente confirmado; severidad.
- **Acciones:** consulta realizada, escalado, contacto con usuario, ticket creado.
- **Pendientes:** qué falta por revisar y quién debe hacerlo.

Escala cuando el caso supere tu alcance, cuando haya impacto potencial alto, cuando necesites acceso que no tienes o cuando el procedimiento lo indique. Escalar bien significa entregar contexto, no solo el enlace a la alerta. Si es posible, incluye una hipótesis y una recomendación.

## Ejemplo práctico 1: fuerza bruta en un laboratorio

Supongamos que Wazuh genera una alerta de múltiples fallos de autenticación para la cuenta `analista` en el servidor `lab-web` desde `192.0.2.50`. Estás en un laboratorio propio y `192.0.2.50` es una máquina de pruebas.

1. **Validar:** buscas en los eventos del agente y confirmas diez fallos seguidos en dos minutos, seguidos de un inicio de sesión exitoso.
2. **Contexto:** `analista` es una cuenta de laboratorio sin privilegios; `lab-web` es una VM de pruebas; `192.0.2.50` es tu máquina de ataque simulada.
3. **Correlacionar:** revisas si hubo ejecución de comandos después del acceso exitoso. Encuentras un comando local de prueba que solo escribe un archivo temporal.
4. **MITRE:** técnica de fuerza bruta y acceso válido con credenciales.
5. **Clasificar:** verdadero positivo controlado, severidad baja por el contexto de laboratorio y porque la cuenta no es privilegiada. Aun así, documentas que en producción sería más grave.
6. **Decidir:** no escalas porque es tu propio ejercicio, pero registras la actividad y la regla que la detectó. Si fuera un entorno real, escalarías el acceso exitoso.

Este ejercicio te enseña a no confundir "detectó fuerza bruta" con "hubo compromiso". El dato clave es el inicio de sesión exitoso posterior.

## Ejemplo práctico 2: PowerShell sospechoso

Una alerta muestra PowerShell ejecutado en una estación de trabajo con parámetros que ocultan ventanas y usan texto codificado. En un entorno real, ese patrón puede ser legítimo en un script de administración o sospechoso si lo lanza un usuario sin perfil técnico.

Revisa el árbol de procesos: ¿quién es el padre? ¿Un documento de Office, un navegador, el explorador de archivos o una tarea programada? Revisa la línea de comandos completa, la cuenta, el hash del script si existe, las conexiones de red que hizo el proceso y si hubo creación de archivos o cambios de persistencia. Busca eventos relacionados en los minutos anteriores. Si el usuario no puede explicar la actividad o el proceso hijo es un binario sospechoso, escala como potencial ejecución maliciosa.

## Errores comunes y sesgos

- **Sesgo de confirmación:** buscar solo evidencia que confirme tu primera impresión. Formula también la hipótesis contraria.
- **Anclaje:** quedarte con la primera IP o el primer usuario que viste. Revisa si hay más involucrados.
- **Fatiga de alertas:** cerrar sin mirar porque la regla "siempre alerta". Documenta el ruido y propón ajustes.
- **Exceso de confianza en la reputación:** una IP marcada como maliciosa puede ser un falso positivo de inteligencia; una IP limpia puede estar comprometida.
- **Escalar sin contexto:** el siguiente analista pierde tiempo repitiendo lo que ya hiciste.
- **Actuar fuera de alcance:** contener o modificar sistemas sin autorización puede agravar el incidente.

## Métricas de triage

Los equipos maduros miden el triage con métricas como el tiempo medio de reconocimiento (MTTA), el tiempo medio de resolución (MTTR), la tasa de falsos positivos y la proporción de alertas escaladas que resultan incidentes reales. Estas métricas sirven para mejorar el proceso y las reglas de detección, no para señalar culpables.

Si trabajas en un laboratorio, puedes medir cuánto tardas en investigar una alerta y cuántas consultas necesitas. Con el tiempo verás que mejoras. En una entrevista, poder explicar tu flujo de triage con un ejemplo concreto demuestra más que recitar definiciones.

## Criterio de Dominio (Autoevaluación)

- ¿Cuáles son las cuatro preguntas básicas del triage?
- ¿Qué diferencia hay entre un falso positivo y una actividad legítima esperada?
- ¿Por qué no basta con consultar la reputación de una IP para clasificar una alerta?
- ¿Qué información incluirías al escalar una alerta a un nivel superior?
- ¿Cómo construirías una línea de tiempo con eventos de inicio de sesión y ejecución de procesos?
- ¿Qué métricas usarías para evaluar la calidad de tu triage?

## Sigue aprendiendo

- [Día a día de un analista SOC N1](DIA-A-DIA-SOC-N1.md)
- [SIEM y MITRE ATT&CK: cómo detectar ataques en la práctica](SIEM-MITRE.md)
- [Logs y alertas](LOGS-Y-ALERTAS.md)
- [Respuesta a incidentes: fases PICERL y cómo actuar paso a paso](RESPUESTA-INCIDENTES.md)
