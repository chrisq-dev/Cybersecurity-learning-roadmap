---
title: "Burp Suite desde cero: interceptar y analizar tráfico HTTP"
description: "Burp Suite desde cero: configura el proxy, intercepta peticiones HTTP, usa Repeater e Intruder en labs locales y documenta tus hallazgos con criterio."
level: "inicial"
content_type: "guia"
updated: "2026-12-30"
reviewed: "2026-12-30"
reviewed_against: "Documentación oficial de Burp Suite y PortSwigger Web Security Academy consultada el 2026-12-30"
official_sources:
  - title: "Burp Suite Documentation"
    url: "https://portswigger.net/burp/documentation"
  - title: "Burp Suite Community Edition"
    url: "https://portswigger.net/burp/communitydownload"
  - title: "PortSwigger Web Security Academy"
    url: "https://portswigger.net/web-security"
  - title: "OWASP Web Security Testing Guide"
    url: "https://owasp.org/www-project-web-security-testing-guide/"
related:
  - "laboratorios/LAB-WEB-JUICE-SHOP"
  - "web-owasp/HTTP"
  - "web-owasp/OWASP-TOP-10"
---

# Burp Suite desde cero: interceptar y analizar tráfico HTTP

## Objetivo de esta guía

Burp Suite es una plataforma de pruebas de seguridad web que actúa como proxy entre tu navegador y una aplicación. Su función principal es sencilla de enunciar y poderosa en la práctica: ver cada petición HTTP que genera el navegador, modificarla antes de que llegue al servidor, observar la respuesta y repetir el intercambio tantas veces como quieras.

Esta guía te enseña a usar Burp con método, no a coleccionar atajos. Empezarás entendiendo qué es un proxy, cómo configurarlo y cómo instalar el certificado adecuado solo dentro de un laboratorio. Después practicarás con las herramientas que más se usan en el día a día —Intercept, HTTP history, Repeater, Intruder, Decoder y Comparer— y aprenderás a convertir lo que observas en un hallazgo documentado.

Todas las prácticas deben hacerse contra aplicaciones propias o entornos de práctica como [OWASP Juice Shop](../laboratorios/LAB-WEB-JUICE-SHOP.md) o los laboratorios de PortSwigger. Interceptar tráfico de sistemas ajenos sin autorización no es un ejercicio: es una intromisión. Si necesitas repasar los fundamentos del protocolo antes de seguir, consulta [HTTP](../web-owasp/HTTP.md) y el [OWASP Top 10](../web-owasp/OWASP-TOP-10.md).

## Qué es un proxy y por qué Burp es útil

Cuando navegas directamente, el navegador abre una conexión con el servidor y no tienes forma cómoda de editar lo que envía. Con un proxy, el navegador se conecta a Burp y Burp se conecta al servidor. En medio, puedes ver la petición completa: método, ruta, cabeceras, cookies y cuerpo. También puedes cambiar un parámetro, repetir la petición o comparar dos respuestas.

Ese control es lo que permite estudiar vulnerabilidades como inyección SQL, XSS, control de acceso roto, manipulación de precios o fallos de lógica de negocio. Burp no adivina vulnerabilidades por ti. Es una herramienta para ejecutar hipótesis con precisión y dejar evidencia reproducible.

Burp Suite existe en varias ediciones. La **Community Edition** es gratuita y suficiente para aprender Intercept, Repeater, Decoder y el historial. Tiene limitaciones, como una versión de Intruder con throttling y sin algunas extensiones o características avanzadas. La **Professional** añade escáner automático, más velocidad y herramientas para proyectos grandes. Para esta guía, Community es suficiente; si más adelante trabajas en un equipo que prueba aplicaciones con regularidad, valorarás la versión profesional.

## Configuración inicial en un laboratorio

El montaje clásico tiene tres pasos:

1. Instala Burp Suite y ábrelo. Si es la primera vez, elige un proyecto temporal y acepta la configuración por defecto.
2. Configura el navegador para que use `127.0.0.1:8080` como proxy HTTP y HTTPS. Muchos navegadores permiten hacerlo en un perfil separado, lo que evita mezclar el laboratorio con tu navegación personal.
3. Instala y confía en el certificado de la CA de Burp dentro del navegador o del sistema operativo del entorno de laboratorio.

El tercer paso merece una advertencia clara. Burp genera certificados al vuelo para interceptar HTTPS. Para que el navegador los acepte, le enseñas a confiar en la CA de Burp. Si haces eso en tu navegador personal, Burp podría leer el tráfico de tus cuentas bancarias o de trabajo. Hazlo siempre en un perfil de navegador dedicado o en una máquina virtual aislada, y elimina el certificado cuando termines. En Burp, el certificado se descarga desde la pestaña de proxy, abriendo `http://burpsuite` o el nombre de host configurado en tu versión.

Configura también el alcance (Target > Scope). Añade solo el host de laboratorio, por ejemplo `http://127.0.0.1:3000` o el dominio de un laboratorio de PortSwigger. El alcance evita que el historial se llene de peticiones de actualizaciones, fuentes externas y anuncios, y te ayuda a no disparar tráfico por error fuera del objetivo.

## Intercept y HTTP history

La pestaña **Proxy > Intercept** permite detener cada petición antes de que salga del navegador. Con la intercepción activada, navega a la aplicación de laboratorio y observa cómo Burp congela la petición. Ahí puedes:

- leer el método, la ruta y las cabeceras;
- inspeccionar cookies y cuerpo;
- reenviar la petición sin cambios con *Forward*;
- editarla y luego reenviarla;
- descartarla o enviarla a Repeater.

Al principio puede parecer incómodo interceptar todo. Una buena forma de aprender es navegar con la intercepción desactivada y revisar después **HTTP history**. Ahí ves todas las peticiones en orden, con la respuesta asociada. Filtra por método, código de estado o por un texto concreto en la URL. Cuando encuentres una petición interesante, envíala a Repeater con clic derecho.

Practica identificando en el historial la petición que inicia sesión, la que carga una lista de datos y la que guarda un formulario. Para cada una, responde: ¿qué datos controla el cliente?, ¿qué cabeceras parecen relevantes?, ¿qué código de estado devuelve el servidor?, ¿la respuesta contiene más información de la necesaria?

## Repeater: repetir y comparar

Repeater es probablemente la herramienta más útil de Burp. Te permite mantener una petición fija, cambiar un valor y reenviarla para observar cómo responde el servidor. Es ideal para probar hipótesis sobre validación, autorización y manejo de parámetros.

Un flujo de trabajo sencillo:

1. Envía una petición sospechosa desde HTTP history a Repeater.
2. Cambia un solo valor a la vez (un parámetro, una cabecera, una cookie) y envía.
3. Compara el código de estado, la longitud de la respuesta y el contenido.
4. Anota qué cambió y qué no.
5. Repite con valores límite: vacío, negativo, muy largo, con caracteres especiales, con otro identificador.

En un laboratorio de Juice Shop, por ejemplo, puedes interceptar una petición al carrito y cambiar la cantidad o el identificador de un producto. La pregunta no es solo "¿acepta el cambio?", sino "¿el servidor vuelve a calcular el precio y los permisos, o confía en el cliente?". Esa distinción separa un fallo de lógica de una simple manipulación cosmética.

## Intruder: automatizar variaciones controladas

Intruder envía la misma petición muchas veces cambiando posiciones marcadas con `§`. Se usa para enumerar identificadores, probar nombres de usuario, fuzzear parámetros o buscar diferencias de comportamiento. En Community Edition la velocidad está limitada, pero para laboratorios pequeños sigue siendo útil.

Antes de lanzar un ataque, pregúntate si realmente necesitas automatizar. Muchas veces tres peticiones manuales en Repeater enseñan más que mil peticiones a ciegas. Si usas Intruder:

- Marca solo las posiciones que quieres variar.
- Elige un set de payloads pequeño y justificado.
- Revisa el número de peticiones y el impacto que puede tener en el servidor.
- Usa entornos de práctica o sistemas propios. No lances Intruder contra producción ajena.
- Observa las respuestas con calma: códigos de estado, longitudes y tiempos.

En Juice Shop o en los laboratorios de PortSwigger, Intruder es útil para entender respuestas diferenciales. En un sistema real, la fuerza bruta contra formularios de inicio de sesión puede bloquear cuentas o activar defensas; se hace solo dentro de un alcance acordado y, a menudo, con coordinación previa.

## Decoder, Comparer y otras herramientas

**Decoder** convierte texto entre formatos: URL encoding, base64, HTML entities, hexadecimal. Sirve para entender cómo viaja un parámetro y para preparar valores de prueba. **Comparer** muestra las diferencias entre dos peticiones o respuestas, lo que ayuda a detectar cambios sutiles.

Burp también tiene un **Repeater** con pestañas para comparar peticiones, un **Organizer** para guardar evidencias y, en versiones recientes, herramientas asistidas por inteligencia artificial que debes usar con criterio y sin enviar datos sensibles. No necesitas aprender todo el programa el primer día. Con HTTP history, Repeater y Decoder puedes hacer una gran cantidad de pruebas útiles.

## Metodología para analizar una petición

Un método repetible evita que te pierdas en clics. Puedes usar esta secuencia:

1. **Entender el flujo.** ¿Qué acción del usuario genera la petición y qué espera el servidor?
2. **Documentar la petición original.** Método, ruta, cabeceras relevantes y cuerpo.
3. **Identificar entradas controlables.** Parámetros, cookies, cabeceras, identificadores, archivos.
4. **Formular una hipótesis.** Por ejemplo: "si cambio el identificador de usuario, la aplicación devolverá datos de otro usuario".
5. **Probar cambios pequeños.** Una variable por vez.
6. **Registrar evidencia.** Captura de la petición, respuesta y explicación.
7. **Evaluar impacto y remediación.** ¿Qué permitiría en un sistema real? ¿Qué control falta?

Los laboratorios de PortSwigger Web Security Academy están organizados por temas y son excelentes para practicar este ciclo con dificultad creciente. Si quieres una práctica integrada en tu propio equipo, la guía de [OWASP Juice Shop](../laboratorios/LAB-WEB-JUICE-SHOP.md) te propone retos iniciales y una plantilla de hallazgo.

## Documentar y reportar un hallazgo

Un hallazgo no está terminado hasta que otra persona puede reproducirlo y corregirlo. Incluye:

- **Título:** claro y específico.
- **Resumen:** una o dos frases con el problema y el impacto.
- **Activos afectados:** URL, endpoint, parámetro o funcionalidad.
- **Condiciones previas:** sesión necesaria, rol, configuración.
- **Pasos de reproducción:** numerados, con peticiones y valores de ejemplo.
- **Evidencia:** capturas o texto de petición/respuesta.
- **Impacto:** qué consigue un atacante y a quién afecta.
- **Severidad:** razonada, con criterio; no inventes una puntuación si no puedes justificarla.
- **Remediación:** validación y autorización en el servidor, consultas parametrizadas, codificación de salida, controles de negocio, pruebas automatizadas.

Evita incluir datos personales reales, tokens activos o información de sistemas que no sean de tu laboratorio. Si publicas el informe en un portafolio, anonimiza y explica el contexto.

## Errores comunes

- **Instalar el certificado de Burp en el perfil personal.** Úsalo solo en un perfil o máquina de laboratorio.
- **No configurar el alcance.** El historial se llena de tráfico irrelevante y puedes tocar dominios ajenos.
- **Probar a ciegas.** Lanzar payloads sin entender la petición no enseña y puede causar daño.
- **Olvidar que el servidor no debe confiar en el cliente.** Si un precio o un rol viaja en la petición, el servidor debe validarlo.
- **Interpretar un código 200 como éxito.** Una respuesta puede devolver 200 con un mensaje de error o datos vacíos.
- **Escribir informes que no puedes explicar.** En una entrevista, te pedirán que cuentes el hallazgo y por qué importa.

## Ética y límites

Burp es una herramienta profesional. Usarla contra aplicaciones que no te pertenecen ni cuentas con autorización puede violar la ley, los términos de servicio y la confianza de terceros. Los laboratorios de PortSwigger y Juice Shop existen precisamente para practicar sin riesgo. Si encuentras un problema en un sistema ajeno por casualidad, no lo explotes: repórtalo por el canal de divulgación responsable.

## Criterio de Dominio (Autoevaluación)

- ¿Qué papel cumple Burp entre el navegador y el servidor?
- ¿Por qué el certificado de Burp debe instalarse solo en un entorno de laboratorio?
- ¿Cuándo usarías Repeater en lugar de Intruder?
- ¿Qué preguntas te ayudan a decidir si un parámetro manipulable es realmente una vulnerabilidad?
- ¿Cómo documentarías un hallazgo para que otra persona pueda reproducirlo?
- ¿Qué señales indican que una petición de prueba salió de tu alcance?

## Sigue aprendiendo

- [Primer laboratorio web con OWASP Juice Shop y Burp Suite](../laboratorios/LAB-WEB-JUICE-SHOP.md)
- [HTTP: el idioma de la web](../web-owasp/HTTP.md)
- [OWASP Top 10](../web-owasp/OWASP-TOP-10.md)
- [Inyección SQL (SQLi)](../web-owasp/SQL-INJECTION.md)
