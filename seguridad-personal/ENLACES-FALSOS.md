---
title: "Cómo saber si un enlace es seguro antes de hacer clic"
description: "Cómo saber si un enlace es seguro antes de hacer clic: observa el dominio real, evita acortadores y verifica con criterios simples y hábitos seguros."
level: "inicial"
content_type: "guia"
updated: "2026-12-30"
reviewed: "2026-12-30"
reviewed_against: "CISA Secure Our World, FTC y APWG consultados el 2026-12-30"
official_sources:
  - title: "CISA Secure Our World"
    url: "https://www.cisa.gov/secure-our-world"
  - title: "FTC Consumer Advice: How to recognize and avoid phishing scams"
    url: "https://consumer.ftc.gov/articles/how-to-recognize-and-avoid-phishing-scams"
  - title: "Anti-Phishing Working Group (APWG)"
    url: "https://apwg.org/"
related:
  - "seguridad-personal/ESTAFAS-WHATSAPP-SMS"
  - "seguridad-personal/ESTAFAS-CON-IA"
  - "seguridad-personal/PROTEGETE-EN-INTERNET"
---

# Cómo saber si un enlace es seguro antes de hacer clic

## Objetivo de esta guía

Un enlace puede parecer inofensivo y llevar a una página que roba contraseñas, descarga un archivo malicioso o pide datos de tarjeta. La buena noticia es que la mayoría de los enlaces falsos dejan pistas antes de que hagas clic, y que con unos hábitos sencillos puedes reducir mucho el riesgo. Esta guía te enseña a leer una URL, detectar dominios engañosos y verificar un enlace sin abrirlo.

No necesitas ser experto en redes para aplicar lo esencial. Aprenderás a identificar el dominio real, a desconfiar de los acortadores, a entender por qué HTTPS no garantiza legitimidad y a usar marcadores y gestores de contraseñas como red de seguridad. Si el enlace llegó por WhatsApp o SMS, complementa esta lectura con [Estafas por WhatsApp y SMS](ESTAFAS-WHATSAPP-SMS.md).

## Anatomía de una URL

Una URL tiene varias partes. Aprender a separarlas es la base para detectar engaños. Por ejemplo:

```text
https://login.banco-ejemplo.example/seguridad/acceso?cliente=123
```

- `https://` es el esquema o protocolo.
- `login` es un subdominio.
- `banco-ejemplo.example` es el dominio registrable real.
- `/seguridad/acceso` es la ruta.
- `cliente=123` es un parámetro de consulta.

El dominio registrable es lo que debes mirar. En `https://banco-ejemplo.example.login-seguro.example/`, el dominio real es `login-seguro.example`, no `banco-ejemplo.example`. Los atacantes colocan el nombre de la marca en el subdominio para que el ojo lea lo primero que aparece. Por eso conviene leer el dominio de derecha a izquierda, buscando la parte justo antes de la primera barra `/` y quedándote con las dos últimas etiquetas antes de la extensión.

En `https://www.banco-ejemplo.example/` el dominio registrable es `banco-ejemplo.example`. En `https://banco-ejemplo.example.pagos.example/` el dominio es `pagos.example`. Si ves algo como `https://banco-ejemplo.example@otro-dominio.example/`, la parte antes de la `@` es un usuario, no el dominio; el destino real es `otro-dominio.example`.

## Errores comunes en los dominios

Los atacantes usan varias técnicas para que un dominio falso parezca legítimo:

- **Subdominios engañosos:** `https://paypal.example.iniciar-sesion.example/`.
- **Guiones y palabras añadidas:** `banco-seguro.example`, `soporte-cliente.example`.
- **Errores tipográficos:** cambiar una letra por otra, duplicarla o intercambiar dos letras (typosquatting).
- **Extensiones distintas:** usar `.net`, `.online` o un dominio de otro país en lugar del oficial.
- **Homoglifos:** caracteres Unicode que se parecen a letras latinas, como una `а` cirílica en lugar de una `a`.
- **Rutas y parámetros engañosos:** `https://sitio.example/banco/iniciar-sesion` puede ser una página legítima o una redirección, pero el dominio sigue siendo `sitio.example`.

No puedes ver los homoglifos con total seguridad a simple vista, pero un dominio que mezcla alfabetos o se ve raro es motivo para detenerse. Los navegadores modernos muestran los dominios en Unicode de forma que a veces revelan estos trucos; si tienes dudas, no hagas clic y verifica por otro canal.

## Acortadores, redirecciones y parámetros

Los acortadores como los que convierten una URL larga en `https://ejemplo.example/xYz` ocultan el destino. Se usan legítimamente en redes sociales y marketing, pero también en estafas. Si necesitas saber a dónde llevan, usa un servicio de expansión de URL o pega el enlace en una herramienta de análisis en lugar de abrirlo directamente.

Aun así, una redirección puede llevar a un destino legítimo y desde allí a otro malicioso. Desconfía de cadenas largas de redirecciones, parámetros con URLs codificadas o enlaces que piden instalar algo al llegar. En correos y SMS, un enlace que no coincide con la marca es una señal de alerta, incluso si el texto visible dice lo contrario.

## HTTPS no significa seguro

El candado de HTTPS indica que la conexión entre tu navegador y el servidor está cifrada. No indica que el servidor sea honesto. Un atacante puede obtener un certificado válido para su propio dominio falso en minutos. Por eso, ver un candado no basta para confiar en una página; lo importante sigue siendo el dominio y el contexto.

Además, un sitio legítimo puede tener HTTPS y aun así ser una página comprometida o un formulario falso alojado en un servicio de terceros. La pregunta correcta es: ¿este dominio es realmente el de la organización que dice ser? Si tienes dudas, escribe la dirección oficial a mano o búscala en un motor de búsqueda.

## Enlaces en correos, SMS, QR y redes

Los canales cambian, pero el principio es el mismo: mira el destino antes de hacer clic. En un correo, pasa el cursor sobre el enlace o mantén pulsado en el móvil para ver la URL real. En un SMS, no toques el enlace si no esperabas el mensaje; si el remitente dice ser tu banco o una empresa de mensajería, entra a la aplicación oficial. En un código QR, revisa la vista previa de la URL en la cámara del teléfono antes de abrirla; un QR puede llevar a cualquier sitio y puede estar pegado encima de uno legítimo.

En redes sociales y mensajería, desconfía de mensajes con enlaces que prometen premios, empleos, reembolsos o que piden "verificar tu cuenta". También de los mensajes de personas conocidas que de repente comparten un enlace extraño: su cuenta puede estar comprometida.

## Cómo verificar antes de hacer clic

Un método práctico:

1. **Detente y lee la URL completa**, no solo el texto visible.
2. **Identifica el dominio registrable real** y compáralo con el oficial que conoces.
3. **Desconfía de acortadores, parámetros raros o redirecciones.**
4. **Verifica por un canal oficial:** escribe la dirección a mano, usa un marcador o llama al número de tu tarjeta.
5. **Consulta el contexto:** ¿esperabas este mensaje? ¿El tono es urgente o amenazante?
6. **Si es un enlace de trabajo**, repórtalo al equipo de seguridad en lugar de abrirlo.
7. **Si aun así necesitas verlo**, úsalo en un dispositivo o navegador de pruebas, nunca en tu sesión principal con datos sensibles.

Puedes practicar con enlaces ficticios usando dominios de ejemplo como `example.com`, `example.net` o `example.org`. Escribe URLs con subdominios engañosos y trata de identificar el dominio real hasta que te resulte automático.

## Hábitos seguros que reducen el riesgo

- **Usa marcadores** para tus bancos, correo y servicios importantes. Un marcador guardado evita depender de enlaces recibidos.
- **Escribe la dirección oficial** cuando tengas dudas.
- **Instala un gestor de contraseñas:** además de recordar contraseñas, solo rellena credenciales en el dominio correcto. Si el dominio no coincide, no ofrece la contraseña.
- **Activa la verificación en dos pasos** para que una contraseña robada no sea suficiente.
- **Mantén el navegador y el sistema actualizados.**
- **Usa un bloqueador de anuncios y phishing** si tu entorno lo permite, pero no dependas solo de él.
- **Revisa tus cuentas** si hiciste clic en algo sospechoso.

## Si ya hiciste clic

No entres en pánico. Cierra la página o la aplicación y sigue estos pasos según lo que hayas hecho:

1. Si solo abriste la página y no escribiste datos, cierra la pestaña y revisa que no se haya descargado ningún archivo.
2. Si escribiste una contraseña, cámbiala desde el sitio oficial y activa el segundo factor. Si usas la misma contraseña en otros sitios, cámbiala en todos.
3. Si diste datos de tarjeta, contacta a tu banco o emisor de la tarjeta y revisa movimientos.
4. Si descargaste o abriste un archivo, desconecta el dispositivo, no sigas usándolo para banca y consulta a alguien de confianza o a soporte especializado.
5. Reporta el enlace o el mensaje a la plataforma y, si corresponde, a la entidad suplantada.

En casos de trabajo, informa al equipo de seguridad cuanto antes: puede haber controles que bloqueen el acceso o aíslen el equipo.

## Errores comunes

- **Confiar en el candado de HTTPS.** Solo indica cifrado, no honestidad.
- **Mirar solo el texto del enlace.** El texto visible puede ser distinto de la URL real.
- **Leer de izquierda a derecha y quedarse con la marca del subdominio.**
- **Abrir enlaces de mensajes no solicitados "para ver".**
- **Usar la misma contraseña en todos los sitios.** Un enlace falso compromete todas tus cuentas.
- **No reportar por vergüenza.** Reportar ayuda a proteger a otros.

## Criterio de Dominio (Autoevaluación)

- ¿Cuál es el dominio real en `https://seguro.banco.example.verificacion.example/ingresar`?
- ¿Por qué HTTPS no es garantía de que un sitio sea legítimo?
- ¿Qué señales de una URL indican un posible fraude?
- ¿Cómo verificarías un enlace recibido por SMS sin abrirlo?
- ¿Qué ventaja de seguridad te da un gestor de contraseñas?
- ¿Qué pasos seguirías si escribiste tu contraseña en una página sospechosa?

## Sigue aprendiendo

- [Estafas por WhatsApp y SMS: cómo detectarlas y qué hacer](ESTAFAS-WHATSAPP-SMS.md)
- [Estafas con IA](ESTAFAS-CON-IA.md)
- [Protégete en internet](PROTEGETE-EN-INTERNET.md)
- [Cuentas y contraseñas](CUENTAS-Y-CONTRASENAS.md)
