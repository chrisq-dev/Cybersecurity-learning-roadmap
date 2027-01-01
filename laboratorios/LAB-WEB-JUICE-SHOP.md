---
title: "Primer laboratorio web con OWASP Juice Shop y Burp Suite"
description: "Monta OWASP Juice Shop en local, intercepta tráfico con Burp Suite y documenta tus primeros hallazgos web de forma ética y reproducible."
level: "inicial"
content_type: "guia"
updated: "2026-12-30"
reviewed: "2026-12-30"
reviewed_against: "Documentación oficial de OWASP Juice Shop, Burp Suite y OWASP WSTG consultada el 2026-12-30"
official_sources:
  - title: "OWASP Juice Shop"
    url: "https://owasp.org/www-project-juice-shop/"
  - title: "Juice Shop Pwning Guide"
    url: "https://pwning.owasp-juice.shop/"
  - title: "Burp Suite Documentation"
    url: "https://portswigger.net/burp/documentation"
  - title: "OWASP Web Security Testing Guide"
    url: "https://owasp.org/www-project-web-security-testing-guide/"
related:
  - "laboratorios/HOME-LAB"
  - "web-owasp/BURP-SUITE"
  - "web-owasp/OWASP-TOP-10"
---

# Primer laboratorio web con OWASP Juice Shop y Burp Suite

## Objetivo de esta guía

Este laboratorio propone una primera práctica completa de seguridad web sin tocar ningún sistema ajeno. Vas a levantar OWASP Juice Shop en tu equipo, configurar Burp Suite como proxy para observar el tráfico HTTP y resolver algunos retos iniciales de la aplicación. El objetivo no es coleccionar puntos ni presumir de exploits, sino aprender un método: observar una petición, entender qué espera el servidor, modificar un dato de forma controlada y documentar el resultado con impacto y remediación.

Juice Shop es una aplicación web deliberadamente vulnerable, mantenida por OWASP, que imita una tienda en línea moderna. Tiene catálogo, carrito, registro de usuarios, panel de administración, buscador, reseñas y una API detrás. Precisamente porque fue creada para aprender, puedes probar técnicas que en un sistema real exigirían un contrato de pruebas de penetración, un alcance por escrito y un entorno autorizado.

Si todavía no tienes un entorno aislado, empieza por la guía de [HOME-LAB.md](HOME-LAB.md). Para entender Burp con más calma antes de usarlo aquí, consulta [Burp Suite desde cero](../web-owasp/BURP-SUITE.md).

## Qué necesitas y qué vas a aprender

Solo necesitas una computadora con Docker o Node.js, un navegador y Burp Suite Community Edition. La huella de Juice Shop es pequeña: un contenedor o un proceso de Node suele ser suficiente para practicar. La memoria RAM importa más si además abres máquinas virtuales o un navegador con muchas pestañas.

Al terminar deberías ser capaz de:

- explicar la diferencia entre tráfico que ves en las herramientas de desarrollo del navegador y tráfico que intercepta un proxy;
- leer una petición HTTP y localizar método, ruta, cabeceras, cookies y cuerpo;
- modificar un parámetro, reenviar la petición y comparar la respuesta;
- reconocer patrones de vulnerabilidad habituales del [OWASP Top 10](../web-owasp/OWASP-TOP-10.md) sin lanzar ataques contra internet;
- escribir un hallazgo comprensible para alguien que tendrá que corregirlo;
- explicar límites éticos y legales del web testing.

## Paso 1: levantar Juice Shop en local

La forma más rápida suele ser Docker. El proyecto publica imágenes oficiales y documentación de instalación; revisa siempre las etiquetas y comandos vigentes en la guía oficial de Juice Shop o en su repositorio. Un ejemplo habitual es ejecutar el contenedor de la imagen `bkimminich/juice-shop` y publicar el puerto 3000 solo en la interfaz local:

```bash
docker run --rm -p 127.0.0.1:3000:3000 bkimminich/juice-shop
```

La parte importante es `127.0.0.1:3000:3000`. Publicar en `0.0.0.0` o con `-p 3000:3000` expone la aplicación vulnerable a cualquier dispositivo de tu red, y eso convierte un ejercicio local en un riesgo real. Si usas una máquina virtual aislada, puedes publicar en la interfaz interna de esa máquina, pero nunca en la red pública.

Si prefieres no usar Docker, puedes clonar el repositorio de Juice Shop y ejecutarlo con Node.js siguiendo las instrucciones oficiales. En ambos casos verifica que la aplicación responde abriendo `http://127.0.0.1:3000` en el navegador. Haz una instantánea de la máquina virtual, si aplica, antes de empezar a modificar cosas. Así puedes volver a un estado limpio en segundos.

## Paso 2: configurar Burp Suite como proxy

Burp Suite actúa como intermediario entre tu navegador y Juice Shop. Si el navegador envía una petición a la aplicación, en realidad se conecta primero a Burp; este la registra, permite editarla y después la reenvía al servidor. Para que el navegador acepte el certificado TLS que genera Burp, tendrás que instalar y confiar en la CA de Burp dentro del navegador o del sistema donde practicas. Hazlo solo en un perfil de navegador dedicado al laboratorio o en una máquina virtual, nunca en tu navegador personal con cuentas bancarias y de trabajo.

Configura el proxy del navegador en `127.0.0.1:8080`, abre Burp y comprueba que en la pestaña **Proxy > HTTP history** aparecen las peticiones de Juice Shop. Define un alcance (scope) que incluya únicamente `127.0.0.1:3000`. El alcance no es decorativo: evita que por accidente envíes tráfico de otros sitios al historial y te ayuda a concentrarte en el objetivo.

Si aparece un error de certificado en Juice Shop o en Burp, revisa dos cosas: que estás instando el certificado de Burp en el almacén correcto y que el puerto del proxy coincide con el que configuraste en el navegador. Otro problema frecuente es olvidar desactivar un proxy anterior o una VPN que camina el tráfico local. Antes de seguir, confirma que puedes ver peticiones y respuestas completas en el historial.

## Paso 3: reconocimiento funcional de la aplicación

Antes de probar vulnerabilidades, recorre la tienda como un usuario normal. Regístrate con un correo de laboratorio, inicia sesión, agrega productos al carrito, busca algo, deja una reseña y revisa las opciones de tu perfil. Mientras navegas, observa en el historial de Burp qué endpoints se llaman y qué datos viajan. Esa supremacía de observación es la base de todo lo demás: muchas vulnerabilidades se detectan porque una petición envía un parámetro que el cliente no debería controlar o porque la respuesta devuelve más información de la necesaria.

Un buen ejercicio es anotar en una tabla:

| Acción en la tienda | Método y ruta | Datos que envía | Datos que devuelve |
|---|---|---|---|
| Iniciar sesión | POST `/rest/user/login` | correo y contraseña | token de sesión y datos de usuario |
| Buscar producto | GET `/rest/products/search` | término de búsqueda | lista de productos |
| Ver perfil | GET `/rest/user/whoami` | cookie/token de sesión | identidad del usuario |
| Dejar reseña | PUT o POST según versión | texto, producto y sesión | respuesta con la reseña creada |

Las rutas exactas pueden variar entre versiones de Juice Shop. Lo que importa es el hábito: identificar el flujo, localizar la petición que lo implementa y preguntarte dónde se valida la entrada, dónde se aplica autorización y qué datos se devuelven.

## Paso 4: primeros retos sin romper nada

Juice Shop propone retos de dificultad creciente. El propio proyecto publica una guía de resolución, y usar pistas cuando estás bloqueado es parte del aprendizaje. Para una primera sesión conviene elegir retos que enseñen conceptos básicos y hacerlos en este orden aproximado:

1. **Encontrar la página de administración o un panel oculto.** Suele implicar observar rutas en el JavaScript del cliente o en respuestas de la API. Aprende a usar el buscador del código fuente y las herramientas de desarrollo, sin fuerza bruta masiva.
2. **Acceder con una cuenta de administrador.** Muchos retos de Juice Shop giran alrededor de inyección SQL en el inicio de sesión. El objetivo es entender por qué concatenar datos del usuario en una consulta produce ese fallo, no memorizar una cadena. Repasa [SQL Injection](../web-owasp/SQL-INJECTION.md) y comprueba la diferencia entre una consulta parametrizada y una consulta construida con texto.
3. **Provocar un XSS en el buscador o en una reseña.** Observa cómo se refleja la entrada, si el navegador interpreta HTML o si el framework escapa caracteres. La pregunta clave es dónde ocurre la codificación y por qué una validación solo del lado del cliente no protege a otros usuarios. Puedes ampliar en [XSS](../web-owasp/XSS.md).
4. **Manipular precios o cantidades en el carrito.** Intercepta la petición y compara lo que envía el navegador con lo que el servidor debería calcular por su cuenta. Este tipo de fallo es un recordatorio de que los controles de negocio también son controles de seguridad.
5. **Acceder a datos de otro usuario.** Revisa identificadores, tokens y respuestas de la API. Si cambiar un número o un identificador devuelve información ajena, estás ante un problema de autorización, no de autenticación.

No hace falta completar todos los retos en un día. Elige dos o tres, resuélvelos con calma y documenta cada uno. Si copias una solución sin entenderla, el ejercicio pierde casi todo su valor.

## Paso 5: documentar un hallazgo

Un hallazgo útil se entiende sin el navegador abierto. Para cada reto que resuelvas, escribe una ficha breve con esta estructura:

- **Título:** una frase que describa el problema, por ejemplo "Acceso a cuenta de administrador mediante inyección SQL en el inicio de sesión".
- **Activo afectado:** aplicación Juice Shop local, endpoint concreto.
- **Condiciones previas:** usuario registrado, acceso a la red local, versión de la aplicación.
- **Pasos de reproducción:** numerados, con las peticiones necesarias y datos de ejemplo. No incluyas datos personales reales.
- **Resultado observado:** qué devolvió la aplicación.
- **Impacto:** qué permitiría hacer a un atacante en un sistema real y a quién afectaría.
- **Severidad:** una valoración razonada, no un número inventado. Si usas una escala, explica por qué.
- **Remediación:** consultas preparadas, validación y codificación de salida, controles de autorización en el servidor, pruebas automatizadas.
- **Evidencia:** capturas o recortes de petición y respuesta guardados en tu laboratorio.

Guarda las notas en Markdown dentro del repositorio del laboratorio. Cuando llegues a entrevistas, esas fichas demuestran método y comunicación; el reto en sí ya lo conoce cualquiera que haya jugado con Juice Shop.

## Errores comunes

- **Exponer Juice Shop en la red local o en internet.** Publica solo en `127.0.0.1` o en una red aislada de laboratorio.
- **Instalar el certificado de Burp en el perfil personal.** Usa un navegador o una máquina dedicada.
- **Confundir la herramienta con el método.** Burp no encuentra vulnerabilidades por sí solo; traduce tus hipótesis en peticiones que puedes comparar.
- **Probar sin alcance.** Si en el historial aparecen dominios ajenos a Juice Shop, detente, revisa la configuración del proxy y el scope.
- **Escribir el informe copiando la solución oficial.** Un informe que no puedes explicar en voz alta no sirve en una entrevista.
- **Olvidar restaurar el entorno.** Si modificaste la base de datos o dejaste un contenedor corriendo, anótalo y restaura la instantánea antes de empezar otro ejercicio.

## Ética y límites

Juice Shop es un entorno de práctica. Las mismas técnicas aplicadas a una tienda real sin autorización pueden constituir un delito y causar daños económicos. Un profesional de seguridad debe saber que el permiso, el alcance y la evidencia son parte del trabajo. Si encuentras una vulnerabilidad parecida en un sistema que no es tuyo ni de tu laboratorio, no la explotes: repórtala por el canal de divulgación responsable correspondiente.

## Criterio de Dominio (Autoevaluación)

- ¿Puedes explicar qué hace Burp con una petición cuando lo configuras como proxy?
- ¿Por qué es peligroso publicar Juice Shop en `0.0.0.0` aunque sea una aplicación de práctica?
- ¿Qué diferencia hay entre autenticación y autorización en el ejemplo del carrito o del perfil?
- ¿Cómo demostrarías que un inicio de sesión vulnerable usa SQL sin copiar una solución de memoria?
- ¿Qué elementos debe tener un hallazgo para que otra persona pueda reproducirlo y corregirlo?
- ¿Qué harías si, mientras practicas, detectas tráfico hacia un dominio que no es de tu laboratorio?

## Sigue aprendiendo

- [Cómo montar un laboratorio casero de ciberseguridad sin gastar](HOME-LAB.md)
- [Burp Suite desde cero](../web-owasp/BURP-SUITE.md)
- [OWASP Top 10](../web-owasp/OWASP-TOP-10.md)
- [Proyectos y portafolio](../empleabilidad/PROYECTOS-PORTAFOLIO.md)
