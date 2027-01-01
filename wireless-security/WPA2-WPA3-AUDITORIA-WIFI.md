---
title: "WPA2, WPA3 y auditoría Wi-Fi ética: guía práctica"
description: "WPA2, WPA3 y auditoría Wi-Fi ética: handshake de cuatro vías, SAE, PMF, WPS y cómo revisar tu red con permiso y documentar hallazgos."
level: "intermedio"
content_type: "guia"
updated: "2026-12-30"
reviewed: "2026-12-30"
reviewed_against: "Wi-Fi Alliance, NIST SP 800-153 y documentación de Aircrack-ng consultados el 2026-12-30"
official_sources:
  - title: "Wi-Fi Alliance: Security"
    url: "https://www.wi-fi.org/discover-wi-fi/security"
  - title: "NIST SP 800-153: Guidelines for Securing Wireless Local Area Networks (WLANs)"
    url: "https://csrc.nist.gov/pubs/sp/800/153/final"
  - title: "Aircrack-ng Documentation"
    url: "https://www.aircrack-ng.org/doku.php"
  - title: "Wireshark Wiki"
    url: "https://wiki.wireshark.org/"
related:
  - "wireless-security/FUNDAMENTOS-WIFI"
  - "wireless-security/WIFI-CORPORATIVO-8021X"
  - "network-security/NMAP"
---

# WPA2, WPA3 y auditoría Wi-Fi ética: guía práctica

## Objetivo de esta guía

Las redes Wi-Fi están en todas partes y su seguridad ha evolucionado mucho desde los primeros días de WEP. Aun así, siguen apareciendo configuraciones débiles: cifrado antiguo, WPS habilitado, contraseñas compartidas durante años, firmware sin actualizar o redes de invitados que no están realmente aisladas. Una auditoría Wi-Fi ética ayuda a encontrar esos problemas en tus propias redes o en las de un cliente que te dio autorización por escrito.

Esta guía explica la evolución de WPA/WPA2/WPA3, el funcionamiento del apretón de manos de cuatro vías (four-way handshake), SAE, PMF y WPS, y propone una metodología de auditoría centrada en la defensa. No encontrarás aquí una receta para romper contraseñas ajenas ni tablas de cracking. El objetivo es que sepas evaluar una red, documentar hallazgos y recomendar mejoras. Para conceptos básicos consulta [Fundamentos de Wi-Fi](FUNDAMENTOS-WIFI.md) y para redes empresariales [Wi-Fi corporativo con 802.1X y RADIUS](WIFI-CORPORATIVO-8021X.md).

## Autorización: la línea que no se cruza

Antes de hablar de técnicas, hablemos de permiso. Auditar una red Wi-Fi implica observar tráfico, enviar tramas y, en algunos casos, intentar asociarse. Hacerlo en una red ajena sin autorización puede violar leyes de acceso no autorizado, de comunicaciones y de protección de datos, además de los términos del proveedor de internet.

Una autorización razonable incluye:

- **Titularidad o permiso escrito** de quien controla la red o del cliente.
- **Alcance definido:** qué SSID, qué ubicación física y qué tipos de prueba están permitidos.
- **Ventana de tiempo** y coordinación para no interrumpir servicios.
- **Contacto de emergencia** y procedimiento si algo sale mal.
- **Manejo de evidencias** y confidencialidad de los datos capturados.

Si estás aprendiendo, monta tu propio laboratorio con un router o punto de acceso propio y una red aislada. No practiques contra la red del vecino, de la universidad ni de la empresa donde trabajas sin permiso expreso.

## Evolución de WEP a WPA3

**WEP** fue el primer mecanismo de cifrado de Wi-Fi y está roto desde hace décadas. No debe usarse bajo ninguna circunstancia. Su diseño con claves cortas y vectores de inicialización reutilizados permite recuperar la clave con relativa facilidad.

**WPA** apareció como una mejora temporal sobre WEP, con TKIP para compatibilidad. También se considera obsoleto y no debe habilitarse en redes nuevas.

**WPA2** llegó con AES-CCMP y dos modos principales: Personal, con una clave compartida (PSK), y Enterprise, con autenticación 802.1X. WPA2-Personal sigue siendo muy usado en hogares y pequeñas oficinas. Su seguridad depende en gran medida de la entropy de la contraseña y de no usar WPS débil.

**WPA3** añadió SAE (Simultaneous Authentication of Equals) para reemplazar el intercambio PSK en WPA3-Personal, y protección de tramas gestionadas (PMF) obligatoria en WPA3. SAE ofrece resistencia a ataques de diccionario sin conexión, porque cada intento de adivinar la contraseña requiere interactuar con el punto de acceso. También hay WPA3-Enterprise con mejoras de seguridad y modos de transición que permiten convivencia con dispositivos WPA2.

Conviene revisar la documentación de la Wi-Fi Alliance para las certificaciones y modos vigentes, porque los nombres comerciales y las implementaciones varían entre fabricantes.

## Apretón de manos de cuatro vías y SAE

En WPA2-Personal, el cliente y el punto de acceso demuestran que conocen la contraseña sin enviarla directamente. Durante el **apretón de manos de cuatro vías** derivan claves de sesión a partir de la PSK y de valores aleatorios (nonces) intercambiados. El resultado se usa para cifrar el tráfico. En un análisis de laboratorio, verás esos mensajes EAPOL en Wireshark, pero no verás la contraseña en texto claro.

Desde el punto de vista defensivo, esto implica dos cosas. Primero, la captura del handshake no entrega la contraseña por sí sola; un atacante podría intentar un ataque de diccionario sin conexión si la contraseña es débil, por eso las contraseñas deben ser largas y aleatorias. Segundo, una contraseña compartida por muchos usuarios o dispositivos es difícil de rotar y propaga el impacto de una filtración. Para redes con muchos usuarios, 802.1X suele ser mejor.

**WPA3-SAE** cambia el intercambio: la autenticación se basa en un protocolo que impide probar contraseñas sin conexión. Además, PMF ayuda a proteger las tramas de gestión frente a ataques de desautenticación. El modo transición permite que dispositivos antiguos sigan conectándose, pero puede reducir las garantías de seguridad si no se configura con cuidado. En una auditoría conviene revisar si el modo transición es imprescindible o si ya se puede migrar a WPA3 puro.

## WPS y otros riesgos frecuentes

**WPS (Wi-Fi Protected Setup)** fue diseñado para facilitar la conexión de dispositivos mediante un PIN o un botón. Algunas implementaciones antiguas con PIN corto han sido atacadas con éxito. Aunque los fabricantes han mejorado el diseño, la recomendación defensiva sigue siendo deshabilitar WPS si no se necesita, o usar solo el botón físico cuando esté disponible y sea imprescindible.

Otros riesgos que revisar:

- **Contraseña débil o por defecto.** Una clave corta, común o igual a la del router es un problema grave.
- **Panel de administración expuesto** con credenciales por defecto.
- **Firmware sin actualizar** con vulnerabilidades conocidas.
- **Red de invitados compartiendo la misma subred que la red interna.**
- **Aislamiento de clientes desactivado** en redes públicas o de invitados.
- **SSID que revelan información** de la organización o del modelo de equipo.
- **Cobertura que sale del perímetro** físico esperado.
- **Roaming o WPS configurados** sin necesidad.

## Metodología de auditoría

Una auditoría ordenada tiene fases. El objetivo es pasar de la información a la acción con evidencia.

1. **Inventario y alcance.** Lista SSID, puntos de acceso, bandas, VLAN, propietario y criticidad. Confirma el permiso y las exclusiones.
2. **Reconocimiento pasivo.** Observa redes y clientes en el entorno autorizado, sin asociarte. Herramientas como Kismet o Wireshark en modo monitor, o incluso la vista de redes del sistema, ayudan a inventariar SSID, canales y seguridad anunciada. El modo monitor solo debe usarse en tu laboratorio o con autorización.
3. **Revisión de configuración.** Accede a la interfaz de administración de los equipos propios o autorizados y revisa cifrado, WPA3, PMF, WPS, contraseñas, firmware, DHCP, DNS, firewall y red de invitados.
4. **Pruebas controladas en laboratorio.** Si necesitas validar la resistencia de la contraseña o el comportamiento de un cliente, hazlo en un entorno aislado con un punto de acceso de pruebas, nunca en una red en producción con usuarios.
5. **Análisis y documentación.** Clasifica hallazgos, redacta el informe con evidencia y recomendaciones, y prioriza según riesgo.
6. **Verificación.** Después de aplicar cambios, repite las comprobaciones necesarias para confirmar que el problema se resolvió.

El NIST SP 800-153 es una referencia útil para buenas prácticas de seguridad inalámbrica en organizaciones.

## Qué revisar en una red

Una lista de comprobación práctica:

| Aspecto | Qué buscar | Recomendación |
|---|---|---|
| Cifrado | WEP, WPA/TKIP o WPA2/WPA3 | Usar WPA2-CCMP o WPA3; retirar WEP y WPA |
| Autenticación | PSK compartida o 802.1X | 802.1X para redes corporativas con usuarios |
| Contraseña PSK | Longitud, entropía, rotación | Frase larga y aleatoria, gestión segura |
| WPS | Habilitado | Deshabilitar salvo necesidad justificada |
| PMF | Activado en WPA3 o WPA2 | Activar PMF si los dispositivos lo soportan |
| Invitados | Aislada del resto | VLAN separada, sin acceso a recursos internos |
| Aislamiento de clientes | Desactivado en redes de invitados | Activar si no se necesita comunicación interna |
| Administración | HTTP, credenciales por defecto | HTTPS, contraseña fuerte, acceso restringido |
| Firmware | Desactualizado | Actualizar y monitorear avisos del fabricante |
| Cobertura | Fuera del edificio | Ajustar potencia y ubicación de AP |
| Roaming | Sin protección | Revisar si WPA3/PMF o 802.1X aplica |

## Herramientas para auditoría autorizada

**Aircrack-ng** es un conjunto de herramientas para capturar y analizar tráfico inalámbrico. En un laboratorio propio se usa para practicar captura de handshakes y validar la calidad de una contraseña de prueba. No lo uses para atacar redes ajenas. **Kismet** permite descubrir y monitorear redes y clientes en modo pasivo. **Wireshark** muestra tramas 802.11 y protocolos superiores cuando la captura está descifrada o es tráfico de gestión. **Nmap** ayuda a inventariar los hosts conectados una vez que tienes acceso autorizado a la red.

En un laboratorio, una práctica recomendable es crear una red WPA2 con contraseña conocida, capturar su handshake y verificar que no contiene la contraseña en claro. Otra es comparar el comportamiento de WPA2 con WPA3 en un equipo compatible, observando el anuncio del SSID y los mensajes de gestión. Documenta todo con fines didácticos.

## Cómo reportar un hallazgo

Un informe de auditoría Wi-Fi debe ser claro para quien administra la red y para quien toma decisiones. Incluye:

- **Descripción:** qué se encontró y por qué es un riesgo.
- **Evidencia:** configuración observada, capturas saneadas, fecha y ubicación.
- **Impacto:** qué permitiría a un atacante y a quién afecta.
- **Severidad:** justificada con criterio.
- **Remediación:** pasos concretos y verificables.
- **Prioridad:** qué hacer primero.

Por ejemplo: "WPS habilitado en el punto de acceso del área administrativa. Permite intentos de asociación mediante PIN y amplía la superficie de ataque. Se recomienda deshabilitar WPS o limitar su uso al botón físico; verificar que los dispositivos críticos puedan conectarse sin él". Evita incluir capturas con datos de usuarios reales.

## Errores comunes

- **Auditar sin autorización.** Es la falla más grave y puede tener consecuencias legales.
- **Confundir ocultar el SSID con seguridad.** No es un control de acceso.
- **Usar WPS por comodidad.** Puede debilitar la seguridad.
- **Compartir la contraseña del Wi-Fi por mensajes o carteles permanentes.**
- **Tener una red de invitados en la misma VLAN que la red interna.**
- **Capturar tráfico de usuarios reales** sin anonimizar y sin necesidad.
- **No actualizar el firmware** del router o los puntos de acceso.

## Criterio de Dominio (Autoevaluación)

- ¿Qué diferencia hay entre WEP, WPA y WPA2, y por qué WEP no debe usarse?
- ¿Qué aporta WPA3-SAE frente al intercambio PSK de WPA2-Personal?
- ¿Por qué el apretón de manos de cuatro vías no equivale a enviar la contraseña?
- ¿Qué elementos debe tener una autorización para auditar una red Wi-Fi?
- ¿Qué revisarías en una red de invitados para confirmar que está aislada?
- ¿Cómo describirías el riesgo de WPS en un informe para dirección?

## Sigue aprendiendo

- [Fundamentos de Wi-Fi](FUNDAMENTOS-WIFI.md)
- [Wi-Fi corporativo con 802.1X y RADIUS](WIFI-CORPORATIVO-8021X.md)
- [Nmap desde cero](../network-security/NMAP.md)
- [Fundamentos de redes](../redes-cisco/FUNDAMENTOS-REDES.md)
