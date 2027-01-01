---
title: "Wi-Fi corporativo con 802.1X y RADIUS: cómo funciona y cómo se protege"
description: "Wi-Fi corporativo con 802.1X y RADIUS: EAP, certificados, VLAN dinámicas, riesgos de configuración y buenas prácticas para redes empresariales."
level: "intermedio"
content_type: "guia"
updated: "2026-12-30"
reviewed: "2026-12-30"
reviewed_against: "NIST SP 800-97, FreeRADIUS y Wi-Fi Alliance consultados el 2026-12-30"
official_sources:
  - title: "NIST SP 800-97: Establishing Wireless Robust Security Networks"
    url: "https://csrc.nist.gov/pubs/sp/800/97/final"
  - title: "FreeRADIUS Documentation"
    url: "https://freeradius.org/documentation/"
  - title: "Wi-Fi Alliance: Security"
    url: "https://www.wi-fi.org/discover-wi-fi/security"
related:
  - "wireless-security/FUNDAMENTOS-WIFI"
  - "wireless-security/WPA2-WPA3-AUDITORIA-WIFI"
  - "identity-access/IAM-CORPORATIVO"
---

# Wi-Fi corporativo con 802.1X y RADIUS: cómo funciona y cómo se protege

## Objetivo de esta guía

En una red Wi-Fi doméstica todos los dispositivos comparten una contraseña. En una empresa eso es problemático: si un empleado se va, habría que cambiar la clave de todos; no se sabe quién se conectó; invitados y empleados comparten el mismo acceso; y una contraseña filtrada expone toda la red. El estándar IEEE 802.1X resuelve buena parte de esos problemas autenticando a cada usuario o dispositivo antes de darle acceso a la red.

Esta guía explica cómo funciona 802.1X en Wi-Fi, qué papel juegan los certificados, RADIUS, EAP y las VLAN dinámicas, cuáles son los errores de configuración más comunes y cómo revisar una red corporativa desde el lado defensivo. El enfoque es conceptual y de laboratorio. Para los fundamentos inalámbricos consulta [Fundamentos de Wi-Fi](FUNDAMENTOS-WIFI.md); para la parte de auditoría de cifrado, [WPA2, WPA3 y auditoría Wi-Fi ética](WPA2-WPA3-AUDITORIA-WIFI.md). La gestión de identidades se amplía en [IAM corporativo](../identity-access/IAM-CORPORATIVO.md).

## Por qué 802.1X frente a una PSK compartida

Una red WPA2-Personal o WPA3-Personal usa una clave precompartida (PSK). Todos los clientes que conocen esa clave pueden conectarse. Para una casa o una oficina muy pequeña puede ser suficiente, pero en una organización presenta desventajas:

- **Sin identidad individual.** El punto de acceso no sabe si se conecta Ana, Luis o un dispositivo IoT; todos usan la misma credencial.
- **Rotación costosa.** Cambiar la contraseña implica reconfigurar decenas o cientos de dispositivos.
- **Difícil de revocar.** Si alguien deja la empresa, la clave sigue funcionando hasta que se cambie.
- **Sin control por usuario.** No se pueden aplicar políticas distintas según el rol, el departamento o el tipo de dispositivo.
- **Auditoría limitada.** Los registros de conexión no identifican a la persona con la misma precisión.

802.1X aporta autenticación por identidad, normalmente con credenciales individuales o certificados, y permite que el servidor de autenticación aplique políticas: qué VLAN asignar, qué permisos dar, si el dispositivo cumple ciertos requisitos o si la sesión debe cerrarse. En redes modernas se combina con WPA2/WPA3-Enterprise, que protege el tráfico y las credenciales durante el intercambio.

## Roles: suplicante, autenticador y servidor

802.1X define tres roles:

| Rol | Quién es | Qué hace |
|---|---|---|
| Suplicante | El cliente (portátil, teléfono, IoT) | Solicita acceso y presenta credenciales o certificado |
| Autenticador | El punto de acceso o switch | Bloquea el acceso hasta que la autenticación tiene éxito; reenvía mensajes |
| Servidor de autenticación | RADIUS, normalmente | Verifica credenciales, aplica políticas y devuelve la decisión |

El punto de acceso no conoce las contraseñas de los usuarios. Actúa como intermediario entre el suplicante y RADIUS. RADIUS puede consultar un directorio (Active Directory, LDAP) o una base local para verificar la identidad. Cuando la autenticación termina con éxito, el punto de acceso asigna la VLAN o los permisos correspondientes y abre el acceso.

Un diagrama mental útil es el de un portero y una central. El cliente llega a la puerta, el portero no decide por sí solo, pregunta a la central y, según la respuesta, deja pasar por una u otra entrada. La central debe estar bien protegida porque es la que conoce las identidades y las políticas.

## EAP: el idioma de la autenticación

EAP (Extensible Authentication Protocol) es el marco que transporta los métodos de autenticación entre suplicante y servidor a través del autenticador. Los más usados en Wi-Fi son:

**EAP-TLS.** Cliente y servidor se autentican mutuamente con certificados. Es considerado uno de los métodos más fuertes cuando los certificados se gestionan bien, porque no hay contraseña que adivinar. Requiere una infraestructura de certificados (PKI) para emitir y renovar certificados de dispositivo o usuario, lo que añade complejidad operativa. Si el cliente no valida el certificado del servidor, puede ser engañado por un punto de acceso falso; si el servidor no valida el certificado del cliente, cualquiera con un certificado emitido por una CA aceptada podría entrar.

**PEAP-MSCHAPv2.** Es muy común en empresas porque permite usar usuario y contraseña del directorio sin desplegar certificados a todos los clientes. El servidor presenta su certificado dentro de un túnel TLS y el cliente envía sus credenciales dentro de ese túnel. Su seguridad depende críticamente de que el cliente valide el certificado del servidor y del nombre del servidor; si no lo hace, un atacante puede montar un punto de acceso con un certificado no confiable y capturar las credenciales. MSCHAPv2 también tiene debilidades conocidas, por lo que se recomienda combinarlo con validación estricta y considerar migrar a métodos más fuertes cuando sea posible.

**EAP-TTLS.** Similar a PEAP en la idea de túnel, pero puede usar otros métodos de autenticación internos. La validación del certificado del servidor vuelve a ser clave.

**Otros métodos.** Existen métodos como EAP-SIM/AKA para operadores móviles, EAP-FAST y variantes propietarias. Su uso depende del entorno.

En todos los casos, el cliente debe confiar en el certificado del servidor y verificar que corresponde al nombre esperado. Esta es una de las configuraciones que más se olvidan y una de las que más impacto tienen.

## Certificados y validación del servidor

Cuando un cliente se conecta a una red 802.1X, el servidor RADIUS presenta un certificado. El cliente debe validar que:

1. El certificado está firmado por una CA en la que confía.
2. No está caducado ni revocado.
3. El nombre del servidor coincide con el esperado (por ejemplo, `radius.empresa.example`).
4. El certificado se usa para el propósito correcto.

Si el cliente no valida el certificado o confía en cualquier CA, un atacante con un punto de acceso falso puede suplantar al servidor. En PEAP-MSCHAPv2, el túnel TLS protegería las credenciales solo si el cliente verifica el certificado; sin esa verificación, no hay garantía.

En los equipos corporativos, esta configuración puede distribuirse por política. En dispositivos personales o BYOD, es importante documentar cómo conectarse de forma segura y evitar la opción de "no validar certificado". En una revisión de seguridad, pregunta siempre si los clientes validan el certificado y el nombre del servidor. La guía de [PKI y TLS](../cripto/PKI-Y-TLS.md) explica los conceptos de certificados y confianza.

## RADIUS, políticas y VLAN dinámicas

RADIUS (Remote Authentication Dial-In User Service) es el protocolo que usan los puntos de acceso para hablar con el servidor de autenticación. El servidor recibe atributos del cliente y del punto de acceso y devuelve una respuesta con la decisión y los atributos de autorización.

Entre los atributos típicos están la VLAN a asignar, una lista de control de acceso o perfiles de autorización. Esto permite, por ejemplo:

- Empleados en la VLAN de usuarios.
- Invitados en una VLAN aislada con solo acceso a internet.
- Dispositivos IoT en una VLAN restringida.
- Administradores en una VLAN con acceso a gestión.
- Dispositivos que no cumplen política derivados a una red de cuarentena.

La asignación dinámica de VLAN (dynamic VLAN) es útil, pero debe configurarse con cuidado para que un fallo de RADIUS no deje a los clientes en una VLAN insegura o sin acceso. También conviene limitar qué puntos de acceso pueden hablar con RADIUS y proteger el secreto compartido entre el punto de acceso y el servidor.

## Flujo de autenticación paso a paso

Un flujo simplificado de PEAP-MSCHAPv2 sería:

1. El cliente descubre el SSID y se asocia al punto de acceso.
2. El punto de acceso bloquea el tráfico general y permite solo EAP/802.1X.
3. El cliente inicia EAP y el punto de acceso encapsula los mensajes hacia RADIUS.
4. RADIUS inicia el método EAP y presenta su certificado.
5. El cliente valida el certificado y establece un túnel TLS con el servidor.
6. Dentro del túnel, el cliente envía usuario y contraseña (en el esquema MSCHAPv2).
7. RADIUS verifica contra el directorio y responde con aceptación o rechazo y atributos.
8. El punto de acceso abre el acceso y asigna la VLAN.
9. Tras la autenticación, se derivan claves para cifrar el tráfico inalámbrico.

En EAP-TLS, el flujo es similar, pero la autenticación del cliente se hace con certificado en lugar de contraseña. En ambos casos, la seguridad depende de que el canal entre cliente y RADIUS esté bien protegido y de que el punto de acceso no pueda ser suplantado.

## Riesgos de configuración frecuentes

**Clientes que no validan el certificado del servidor.** Es el riesgo más común en PEAP. Un punto de acceso falso puede capturar credenciales. La recomendación es validar certificado y nombre del servidor y, si es posible, usar certificados de cliente.

**Cuentas compartidas o contraseñas débiles.** 802.1X autentica identidades; si todos usan la misma cuenta compartida, se pierde la trazabilidad. Cada usuario debe tener su cuenta y su segundo factor cuando aplique.

**Métodos EAP débiles.** Usar métodos obsoletos o sin túnel seguro expone credenciales. Revisa qué métodos acepta RADIUS y deshabilita los que no necesitas.

**RADIUS mal segmentado o expuesto.** El servidor RADIUS debe estar en una red de gestión, accesible solo desde puntos de acceso autorizados, con secretos compartidos fuertes y logs monitoreados. Un RADIUS comprometido es una llave maestra.

**Puntos de acceso no autorizados.** Un AP rogue puede imitar el SSID corporativo. La validación del certificado del servidor y la monitorización inalámbrica ayudan a detectarlos.

**Logs insuficientes.** Si no registras autenticaciones fallidas y exitosas, no puedes investigar accesos indebidos ni detectar ataques de fuerza bruta contra cuentas.

**VLAN dinámicas sin control.** Un atributo mal configurado puede colocar a un usuario en una VLAN más privilegiada de lo debido. Revisa las políticas de autorización y prueba los casos límite.

## Buenas prácticas y revisión de configuración

Para fortalecer una red 802.1X:

- Exigir validación estricta del certificado del servidor en todos los clientes.
- Priorizar EAP-TLS o PEAP con configuración robusta y considerar la migración a métodos más fuertes.
- Usar cuentas individuales, contraseñas robustas y segundo factor donde sea posible.
- Segmentar RADIUS y limitar el acceso desde puntos de acceso autorizados.
- Monitorizar autenticaciones fallidas, dispositivos desconocidos y cambios de política.
- Documentar el diagrama de confianza: CAs, certificados, servidores RADIUS, puntos de acceso y VLAN.
- Probar en laboratorio con FreeRADIUS y un punto de acceso propio antes de cambiar producción.
- Revisar firmware y configuración de los puntos de acceso y del servidor RADIUS.
- Tener un plan de respuesta para credenciales comprometidas o AP no autorizados.

En una revisión, pide la configuración de un cliente de prueba, el certificado del servidor RADIUS, la política de autorización y los logs de autenticación. Con esos elementos puedes evaluar la mayoría de los riesgos sin necesidad de hacer pruebas intrusivas.

## Ejemplo conceptual en laboratorio

Puedes montar un laboratorio pequeño con FreeRADIUS en una máquina virtual y un punto de acceso propio o un escenario de pruebas compatible. Configura un usuario de prueba y un certificado de servidor emitido por una CA de laboratorio. Conecta un cliente y observa el intercambio en los logs de RADIUS: identidad, método, resultado y atributos de autorización. Luego cambia la configuración del cliente para que no valide el certificado y comprueba por qué esa mala práctica es peligrosa en un entorno controlado.

Este ejercicio te ayuda a entender por qué la seguridad de 802.1X no está solo en RADIUS, sino en la configuración de cada cliente y en la validación de certificados. Documenta el laboratorio con diagramas y capturas saneadas; puede ser un buen proyecto de portafolio si explicas decisiones y limitaciones.

## Criterio de Dominio (Autoevaluación)

- ¿Qué problema resuelve 802.1X que no resuelve una PSK compartida?
- ¿Qué papel cumplen el suplicante, el autenticador y el servidor RADIUS?
- ¿Cuál es la diferencia principal entre EAP-TLS y PEAP-MSCHAPv2?
- ¿Por qué es crítico que el cliente valide el certificado del servidor?
- ¿Qué riesgos implica un servidor RADIUS mal segmentado?
- ¿Qué revisarías en los logs de autenticación de una red corporativa?

## Sigue aprendiendo

- [Fundamentos de Wi-Fi](FUNDAMENTOS-WIFI.md)
- [WPA2, WPA3 y auditoría Wi-Fi ética](WPA2-WPA3-AUDITORIA-WIFI.md)
- [IAM corporativo](../identity-access/IAM-CORPORATIVO.md)
- [PKI y TLS](../cripto/PKI-Y-TLS.md)
