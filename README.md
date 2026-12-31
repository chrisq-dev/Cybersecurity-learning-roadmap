# Cybersecurity Learning Roadmap

[![CI](https://github.com/chrisq-dev/Cybersecurity-learning-roadmap/actions/workflows/ci.yml/badge.svg)](https://github.com/chrisq-dev/Cybersecurity-learning-roadmap/actions/workflows/ci.yml)

Tu hoja de ruta para aprender ciberseguridad en español sin perderte. **125 guías · 10 áreas · 100% en español.**

## La filosofía de esta guía

Esto no es un mapa cerrado que promete enseñarte todo. La ciberseguridad es infinita. Esto es un mapa vivo y estructurado para que no te pierdas, vayas a tu propio ritmo y lo uses como brújula de consulta constante.

**→ [cbsdev.lat](https://cbsdev.lat)**

**→ [Explorar todas las guías](https://cbsdev.lat/guias)**

**→ [Explorar rutas temáticas](https://cbsdev.lat/rutas)**

**→ [Comenzar desde cero](https://cbsdev.lat/inicio-aqui)**

<img width="1200" height="630" alt="cbsdev.lat — mapa abierto de ciberseguridad en español" src="https://cbsdev.lat/og-mapa-ciberseguridad.png" />

---

## Novedades

La web se renovó por completo: nueva identidad visual, buscador de guías,
rutas temáticas y ruta de estudio recomendada, modo oscuro, tabla de
contenido en cada guía y página [Acerca de](https://cbsdev.lat/acerca-de).

## Quién soy y por qué hice este proyecto

Hola, soy Christian Quiñones, desarrollador backend y estudiante enfocado en ciberseguridad. Empecé este proyecto porque, al estudiar, muchas veces me sentía perdido entre fundamentos, herramientas, certificaciones, laboratorios y rutas que asumían conocimientos previos.

Diseñé esta web para recopilar, explicar y ordenar recursos de ciberseguridad en español. Mi objetivo es construir el mapa que me habría gustado encontrar al comenzar: una guía que ayude a entender por qué importa cada tema, cómo se conecta con los demás y qué conviene estudiar después.

También es mi forma de aprender en público. El contenido seguirá creciendo y corrigiéndose conforme estudio, practico en entornos autorizados y recibo contribuciones de otras personas. No pretende reemplazar documentación oficial, formación profesional ni experiencia práctica; busca ofrecer una base clara para llegar mejor preparado a ellas.

## Qué encontrarás aquí

El contenido está organizado como un mapa vivo de conocimientos técnicos, defensivos y profesionales:

- **Fundamentos técnicos:** computación, sistemas operativos, redes, Linux, Windows y permisos.
- **Seguridad web, AppSec y Móvil:** HTTP, OWASP Top 10, APIs, DevSecOps, Mobile Pentesting e Ingeniería Inversa.
- **Blue Team, OSINT y respuesta:** logs, SIEM, MITRE ATT&CK, Threat Intelligence (CTI), OSINT y respuesta a incidentes.
- **Cloud, IoT y arquitectura:** IAM, Kubernetes, Zero Trust, SCADA/OT, IoT y Hardware Hacking.
- **Seguridad en IA:** ataques semánticos, OWASP Top 10 para LLMs, Prompt Injection y defensa con IA.
- **Criptografía, malware y forense:** cifrado, hashing, TLS, ransomware, botnets, memoria, disco y cadena de custodia.
- **GRC, privacidad y continuidad:** riesgo, controles, evidencia, backups, continuidad y privacidad.
- **Empleabilidad:** rutas por rol, CV, LinkedIn, entrevistas, portafolio y criterios para aplicar.
- **Recursos y cultura tech:** cómo usar la guía, roadmap inicial, plataformas de práctica, glosario hacker, certificaciones y referencias geek.

Cada guía vive como un archivo Markdown dentro del repositorio. La web indexa las guías registradas en `web/lib/markdown.js`, las agrupa en 10 áreas y las convierte en páginas navegables. Cada página muestra su nivel, tipo, fecha editorial y fuentes oficiales para ampliar o verificar la información.

## Por dónde empezar

Entra a la web y sigue la ruta recomendada:

1. [cbsdev.lat/inicio-aqui](https://cbsdev.lat/inicio-aqui)
2. [cbsdev.lat/recursos/como-usar-esta-guia](https://cbsdev.lat/recursos/como-usar-esta-guia)
3. [cbsdev.lat/recursos/roadmap-90-dias](https://cbsdev.lat/recursos/roadmap-90-dias)
4. [cbsdev.lat/fundamentos/computacion-basica](https://cbsdev.lat/fundamentos/computacion-basica)
5. [cbsdev.lat/redes-cisco/fundamentos-redes](https://cbsdev.lat/redes-cisco/fundamentos-redes)

Ruta general:

```text
fundamentos -> redes -> Linux -> web -> OSINT/Blue Team -> cloud/AppSec/Mobile -> IoT/IA -> playbooks -> empleabilidad -> recursos
```

## Ética

Todo el contenido es educativo.

Cualquier prueba, escaneo, explotación o análisis debe realizarse solo en:

- Sistemas propios;
- Laboratorios locales;
- Plataformas de práctica autorizadas;
- Entornos donde exista permiso explícito.

No uses este material contra terceros, redes públicas, empresas, usuarios o sistemas sin autorización.

## Contribuir

Las contribuciones son bienvenidas si respetan el enfoque educativo, defensivo y ético del proyecto.

Antes de proponer cambios, revisa [CONTRIBUTING.md](CONTRIBUTING.md) y [STYLE-GUIDE.md](STYLE-GUIDE.md).

El comando `npm run check` comprueba metadatos, enlaces internos, lint y build. El flujo de GitHub Actions ejecuta la misma validación en cada push y pull request.

## Apoya la guía

Si esta colección te resulta útil, considera dejar una estrella en GitHub. Ayuda a que más personas encuentren el proyecto y a seguir mejorándolo poco a poco.

## Licencia

- Código y configuración: [MIT](LICENSE).
- Contenido editorial: [CC BY-SA 4.0](LICENSE-CONTENT).
- Para reportar problemas de seguridad, consulta [SECURITY.md](SECURITY.md).
