---
title: "Cómo analizar un correo de phishing: cabeceras, enlaces y adjuntos"
description: "Analiza correos de phishing paso a paso: cabeceras, SPF/DKIM/DMARC, enlaces, adjuntos y redacción de un veredicto claro y accionable."
level: "intermedio"
content_type: "guia"
updated: "2026-12-30"
reviewed: "2026-12-30"
reviewed_against: "CISA, FTC, MITRE ATT&CK y Microsoft Learn consultados el 2026-12-30"
official_sources:
  - title: "CISA: Avoiding Social Engineering and Phishing Attacks"
    url: "https://www.cisa.gov/news-events/news/avoiding-social-engineering-and-phishing-attacks"
  - title: "FTC Consumer Advice: How to recognize and avoid phishing scams"
    url: "https://consumer.ftc.gov/articles/how-recognize-and-avoid-phishing-scams"
  - title: "MITRE ATT&CK: Phishing (T1566)"
    url: "https://attack.mitre.org/techniques/T1566/"
  - title: "Microsoft Learn: Configure DMARC"
    url: "https://learn.microsoft.com/en-us/defender-office-365/email-authentication-dmarc-configure"
related:
  - "email-security/FUNDAMENTOS-EMAIL"
  - "playbooks/PHISHING"
  - "social-engineering/FUNDAMENTOS-PHISHING"
---

# Cómo analizar un correo de phishing: cabeceras, enlaces y adjuntos

## Objetivo de esta guía

Un usuario reenvía un correo sospechoso y pregunta: "¿es phishing?". Esa pregunta tan simple abre un proceso de análisis que combina lectura de cabeceras, verificación de autenticación, inspección de enlaces, revisión de adjuntos y, sobre todo, criterio. El objetivo no es solo decir "sí" o "no", sino dar un veredicto claro, explicar por qué y señalar qué debe hacer el usuario y el equipo de seguridad.

Esta guía describe un flujo defensivo para analizar correos reportados. Todas las prácticas se hacen con correos de laboratorio o ejemplos ficticios. Si recibes un correo sospechoso en tu trabajo, no hagas clic en sus enlaces ni abras sus adjuntos en tu equipo principal: repórtalo según el procedimiento de tu organización. Si quieres entender el contexto de la amenaza, consulta [Fundamentos de email](../email-security/FUNDAMENTOS-EMAIL.md) y el [Playbook de phishing](../playbooks/PHISHING.md).

## Regla de oro: no interactuar con el correo

Antes de analizar nada, establece una barrera. No hagas clic en los enlaces, no abras adjuntos, no respondas y no reenvíes el correo a compañeros para preguntarles qué opinan. Cada interacción puede confirmar al atacante que la cuenta está activa, descargar contenido malicioso o abrir una página que registre tu IP y tu agente de usuario.

Trabaja con el correo original en un entorno controlado. Si usas un cliente de correo, descarga el mensaje como `.eml` o `.msg` sin abrirlo completamente. Si tu organización tiene una herramienta de reporte de phishing, úsala primero: suele conservar las cabeceras y permite a seguridad aislar el mensaje. Si estás en un laboratorio, puedes crear correos de ejemplo con `swaks` o con un cliente de pruebas en una máquina aislada.

## Obtener el correo original y sus cabeceras

El cuerpo visible de un correo no cuenta toda la historia. Las cabeceras son los metadatos que registran el recorrido del mensaje: remitentes, destinatarios, servidores, fechas, identificadores y resultados de autenticación. Para analizarlas necesitas el mensaje original.

En Gmail, por ejemplo, se abren las opciones del mensaje y se busca la opción de mostrar el original. En Outlook, las propiedades del mensaje o la opción de descargar como `.eml` varían según la versión. En un cliente de escritorio, guarda el mensaje como archivo `.eml` y ábrelo con un editor de texto. Nunca ejecutes un adjunto para "ver qué pasa".

Las cabeceras más importantes para el análisis son:

| Cabecera | Qué aporta |
|---|---|
| `Return-Path` | Dirección de rebote; suele revelar el remitente real |
| `From` | Remitente que ve el usuario; puede estar falsificado o ser un dominio parecido |
| `Reply-To` | Dirección a la que irían las respuestas; a veces difiere del `From` |
| `Received` | Cadena de servidores por los que pasó el mensaje |
| `Authentication-Results` | Resultados de SPF, DKIM y DMARC que añade el servidor receptor |
| `Message-ID` | Identificador del mensaje; puede ser útil para correlacionar |
| `Subject` | Asunto; no es evidencia técnica por sí solo, pero aporta contexto |
| `Date` | Fecha y zona horaria declaradas; compara con los `Received` |
| `Content-Type` | Tipo de contenido y estructura MIME |

La diferencia entre `From` y `Return-Path` o `Reply-To` es una señal frecuente. Un correo puede mostrar un `From` de un banco conocido pero tener un `Return-Path` de un dominio extraño. Eso no prueba por sí solo que sea malicioso, porque existen remitentes legítimos con configuraciones mixtas, pero es una razón para investigar.

## Interpretar SPF, DKIM y DMARC

Estos tres mecanismos ayudan al servidor receptor a decidir si un correo es legítimo, aunque no son una garantía absoluta.

**SPF** publica en el DNS qué servidores están autorizados a enviar correo en nombre de un dominio. El servidor receptor comprueba si la IP de envío está en esa lista. Un resultado `pass` indica que la IP está autorizada; `fail` o `softfail` indican que no. Un dominio sin registro SPF no está protegido con SPF.

**DKIM** firma criptográficamente parte del mensaje (normalmente cabeceras y cuerpo) con una clave privada del dominio remitente. El receptor valida la firma con la clave pública publicada en DNS. Una firma válida indica que el mensaje no fue alterado después de firmarse y que el dominio firmante lo autorizó. No dice si el contenido es bueno o malo.

**DMARC** indica a los receptores qué hacer cuando un mensaje falla SPF y/o DKIM y no coincide con el dominio visible en `From`. Puede pedir rechazo, cuarentena o solo monitorización. Un DMARC `p=reject` hace más difícil suplantar el dominio, pero no impide que un atacante use un dominio parecido que haya registrado.

En tus cabeceras verás algo como `Authentication-Results: spf=pass`, `dkim=pass` y `dmarc=pass`. Interpreta cada resultado en su contexto:

- Un `spf=fail` con `dmarc=fail` en un correo que dice ser de un banco es una señal de alarma.
- Un `spf=pass` puede darse en un dominio que el atacante controla, así que no valida el contenido.
- Un `dmarc=pass` no garantiza que el remitente sea confiable, solo que el dominio está configurado y el mensaje cumple sus políticas.

Para entender cómo se configura DMARC en un entorno real, la documentación de Microsoft Learn es una referencia útil. La guía de [Gateways y filtros de correo](../email-security/GATEWAYS-Y-FILTROS.md) amplía cómo los filtros aplican estas comprobaciones a escala.

## Revisar enlaces sin hacer clic

Nunca hagas clic directamente en un enlace sospechoso. Copia la URL visible sin abrirla, o extrae el valor real del atributo `href` desde el código fuente del correo. En un cliente que muestra HTML, los enlaces pueden tener texto engañoso: dice `https://banco.example.com` pero apunta a otro destino.

Para analizar una URL:

1. Observa el dominio registrable real, no las palabras que aparecen en el subdominio ni en la ruta.
2. Busca dominios parecidos al legítimo: letras cambiadas, guiones, extensiones diferentes, caracteres Unicode que se parecen a otros.
3. Revisa si usa acortadores o redirecciones que ocultan el destino final.
4. Comprueba el certificado TLS solo como dato adicional: HTTPS no garantiza que el sitio sea legítimo.
5. Si tienes acceso a una plataforma de análisis de URL o sandbox, envíala allí en lugar de abrirla en tu equipo.
6. Cuando el enlace pertenezca a un servicio legítimo, verifica el dominio escribiendo la dirección a mano o usando un marcador, no el enlace del correo.

Puedes practicar la lectura de URLs con la guía [Enlaces falsos](../seguridad-personal/ENLACES-FALSOS.md), que explica la anatomía del dominio y los trucos más comunes.

## Revisar adjuntos y hashes

Los adjuntos son otra vía habitual. Un archivo puede tener doble extensión (`factura.pdf.exe`), estar comprimido con contraseña para evadir filtros, ser un documento con macros o un archivo HTML que reenvía a una página de inicio de sesión falsa. No lo abras en tu equipo; si necesitas analizarlo, usa una máquina aislada o una sandbox.

Calcula el hash del archivo sin ejecutarlo. En Linux puedes usar `sha256sum sospechoso.pdf`; en Windows, `Get-FileHash .\sospechoso.pdf -Algorithm SHA256` en PowerShell. El hash te sirve para buscarlo en plataformas de reputación y para compartirlo con el equipo de seguridad sin enviar el archivo completo. Recuerda que un hash "limpio" no garantiza nada: el malware nuevo puede no estar catalogado.

Si el correo tiene un archivo adjunto que no esperabas, trata el hecho como señal de alarma. En un análisis de laboratorio, puedes crear tus propios archivos de ejemplo y observar cómo se ven en el mensaje. Nunca envíes malware real a servicios públicos ni lo ejecutes fuera de un entorno autorizado.

## Examen del tono, contexto y petición

Los indicadores técnicos no lo son todo. El contenido suele revelar mucho:

- **Urgencia o miedo:** "su cuenta será bloqueada en 24 horas", "detectamos un cargo sospechoso".
- **Autoridad:** el mensaje imita a un banco, una autoridad fiscal, un proveedor de nube o un jefe.
- **Premio u oportunidad:** reembolsos, premios, ofertas de trabajo demasiado buenas.
- **Petición inusual:** actualizar credenciales, pagar una factura, abrir un enlace, compartir un código de verificación.
- **Saludo genérico y errores:** "estimado cliente", mala redacción o coherencia forzada.
- **Contexto:** ¿esperabas ese correo? ¿Coincide con una compra o trámite real? ¿Procede de un remitente conocido?

El contexto es clave para los falsos positivos. Un correo legítimo de un proveedor puede tener SPF mal configurado o usar un dominio de marketing distinto. Antes de declarar phishing, contrasta el contenido con la relación real con ese remitente y con el historial de correos parecidos.

## Redactar el veredicto y responder al usuario

Un veredicto útil tiene cuatro partes: conclusión, evidencia, riesgo y acción recomendada. Por ejemplo:

- **Conclusión:** Phishing de credenciales con alta confianza.
- **Evidencia:** dominio `banco-ejemplo.example` distinto al legítimo; `spf=fail` y `dmarc=fail`; enlace a página de inicio de sesión alojada en un dominio no relacionado.
- **Riesgo:** si el usuario introdujo credenciales, la cuenta puede estar comprometida. No se identificaron adjuntos maliciosos.
- **Acción:** no hacer clic; si ya se introdujeron credenciales, cambiar la contraseña, cerrar sesiones activas y activar MFA; reportar el mensaje al equipo de seguridad y borrarlo.

Evita tecnicismos innecesarios con usuarios no técnicos. Explica por qué sin exponer datos sensibles y agradece el reporte. Si el correo resultó ser legítimo, dilo con claridad y explica qué revisaste para que el usuario aprenda a distinguir casos.

## Ejemplo ficticio de análisis

Imagina un correo que dice venir de `soporte@banco-ejemplo.example` con asunto "Acción requerida: verifique su cuenta". El texto pide entrar a un enlace acortado. Al descargar el `.eml` observas:

- `From`: `soporte@banco-ejemplo.example`
- `Return-Path`: `bounce@correo-masivo.example`
- `Authentication-Results`: `spf=fail`, `dkim=none`, `dmarc=fail`
- Enlace visible: `https://banco-ejemplo.example/login`
- URL real: `https://portal-verificacion.example/banco/login`
- Sin adjuntos.

Con esos datos, el veredicto es phishing de credenciales con alta confianza. El dominio del remitente no supera DMARC, el rebote es de otro dominio y el enlace lleva a un dominio distinto al que dice representar. La acción recomendada es no interactuar, reportar y, si el usuario ya escribió su contraseña, tratarla como comprometida y seguir el playbook de cuenta comprometida.

## Límites del análisis y falsos positivos

Ningún análisis es infalible. Un correo malicioso puede superar SPF, DKIM y DMARC si el atacante controla un dominio parecido o compromete una cuenta legítima. Un correo legítimo puede fallar autenticación por una configuración descuidada. Los sandboxes pueden no detectar un ataque dirigido o evadir el análisis. Por eso el veredicto debe incluir el nivel de confianza y las limitaciones.

Si el correo es ambiguo, no lo cierres como "probablemente legítimo" sin más. Documenta lo que observaste, recomienda verificación por un canal oficial y considera escalarlo. En casos de alto impacto, el equipo de seguridad puede hacer un análisis más profundo con herramientas adicionales.

## Criterio de Dominio (Autoevaluación)

- ¿Qué diferencia hay entre `From`, `Return-Path` y `Reply-To`?
- ¿Qué comprueba SPF, qué comprueba DKIM y qué política expresa DMARC?
- ¿Por qué un resultado `dmarc=pass` no garantiza que un correo sea legítimo?
- ¿Cómo analizarías un enlace sin hacer clic y qué señales buscarías en el dominio?
- ¿Qué pasos seguirías para compartir un adjunto sospechoso sin riesgo de infección?
- ¿Qué elementos debe incluir un veredicto para que el usuario sepa cómo actuar?

## Sigue aprendiendo

- [Fundamentos de email](../email-security/FUNDAMENTOS-EMAIL.md)
- [Playbook: Compromiso por Phishing](../playbooks/PHISHING.md)
- [Fundamentos de ingeniería social](../social-engineering/FUNDAMENTOS-PHISHING.md)
- [Gateways y filtros de correo](../email-security/GATEWAYS-Y-FILTROS.md)
