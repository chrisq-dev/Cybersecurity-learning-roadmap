---
title: "CERT y CSIRT: cómo se organiza la respuesta a incidentes"
description: "CERT y CSIRT: cómo se organizan, qué funciones cumplen, cómo se activa un incidente y cómo coordinan comunicación con dirección, legal y usuarios."
level: "intermedio"
content_type: "guia"
updated: "2026-12-30"
reviewed: "2026-12-30"
reviewed_against: "FIRST, NIST SP 800-61 Rev. 3 y CISA consultados el 2026-12-30"
official_sources:
  - title: "FIRST: Forum of Incident Response and Security Teams"
    url: "https://www.first.org/"
  - title: "NIST SP 800-61 Rev. 3: Incident Response Recommendations and Considerations"
    url: "https://csrc.nist.gov/pubs/sp/800/61/r3/final"
  - title: "CISA Federal Government Cybersecurity Incident and Vulnerability Response Playbooks"
    url: "https://www.cisa.gov/sites/default/files/2024-08/Federal_Government_Cybersecurity_Incident_and_Vulnerability_Response_Playbooks_508C.pdf"
  - title: "ENISA: Incident Response"
    url: "https://www.enisa.europa.eu/topics/incident-response"
related:
  - "security-teams/PURPLE-TEAM"
  - "blue-team/RESPUESTA-INCIDENTES"
  - "playbooks/FUGA-DATOS"
  - "grc/FUNDAMENTOS-GRC"
---

# CERT y CSIRT: cómo se organiza la respuesta a incidentes

## Objetivo de esta guía

Cuando un incidente de seguridad supera lo que un analista puede resolver con un procedimiento rutinario, entra en juego un equipo de respuesta. Los términos CERT (Computer Emergency Response Team) y CSIRT (Computer Security Incident Response Team) se usan para designar equipos que coordinan la respuesta a incidentes, aunque existen matices según el país y la organización. En muchos contextos son intercambiables; en otros, CERT alude a equipos nacionales o sectoriales de coordinación y CSIRT a equipos internos de una organización.

Esta guía explica cómo se organizan esos equipos, qué funciones cumplen, cómo se activa un incidente, cómo se coordinan con dirección, legal, comunicación y usuarios, y cómo montar un CSIRT pequeño paso a paso. Está pensada para quien quiere entender el lado organizativo de la respuesta, no solo las herramientas técnicas. Para la parte operativa del ciclo de vida, consulta [Respuesta a incidentes](../blue-team/RESPUESTA-INCIDENTES.md) y [Playbooks](../playbooks/PHISHING.md). Para el marco de gobierno, [Fundamentos de GRC](../grc/FUNDAMENTOS-GRC.md).

## CERT, CSIRT y otros nombres

La terminología puede confundir. En términos generales:

- **CERT:** nombre histórico asociado al primer equipo de respuesta (CERT/CC en Estados Unidos) y usado por muchos equipos nacionales y sectoriales. También se usa en la expresión CERT de respuesta.
- **CSIRT:** término más amplio y descriptivo para un equipo de respuesta a incidentes de seguridad. FIRST (Forum of Incident Response and Security Teams) agrupa a muchos CSIRT del mundo.
- **CIRT:** Computer Incident Response Team; variante usada en algunas organizaciones.
- **SOC:** Security Operations Center; se enfoca en monitoreo y triage continuo. Un SOC y un CSIRT pueden ser equipos separados que colaboran o funciones dentro de un mismo equipo.
- **PSIRT:** Product Security Incident Response Team; responde a incidentes de seguridad en productos propios, a menudo coordinando vulnerabilidades y divulgación.

No te preocupes demasiado por la etiqueta. Lo importante es entender qué servicios ofrece el equipo, cómo se activa, quién toma decisiones y cómo se comunica. En una entrevista o en una oferta de trabajo, pregunta por la estructura real del equipo y no solo por el nombre.

## Tipos de CERT y CSIRT

Existen varios tipos según su alcance:

**Nacionales.** Coordinan incidentes que afectan a infraestructura crítica o a ciudadanos de un país. Suelen publicar alertas, reciben reportes y colaboran con equipos internacionales.

**Sectoriales.** Atienden a un sector concreto: energía, finanzas, salud, telecomunicaciones, gobierno. Conocen las particularidades regulatorias y operativas de su sector.

**Corporativos o internos.** Son el equipo de una empresa que responde a incidentes que afectan a sus propios sistemas, datos y clientes.

**MSSP y proveedores.** Ofrecen servicios gestionados de detección y respuesta a otras organizaciones. Suelen tener un SOC y capacidades de respuesta remota.

**Equipos de coordinación.** Facilitan la cooperación entre múltiples partes, por ejemplo en la divulgación coordinada de vulnerabilidades o en incidentes que afectan a varios proveedores.

Un mismo país puede tener un CERT nacional que coordina a su vez con CSIRT corporativos y sectoriales. En un incidente grave, esa cadena de coordinación importa: saber a quién reportar y qué obligaciones legales existen.

## Funciones y servicios

Un CSIRT puede ofrecer un catálogo de servicios que conviene documentar. Entre los más comunes:

- **Monitoreo y detección:** vigilancia de amenazas y alertas.
- **Triage y análisis:** evaluación inicial y clasificación de incidentes.
- **Respuesta:** contención, erradicación y recuperación.
- **Coordinación:** gestión de la respuesta entre áreas y con terceros.
- **Inteligencia de amenazas:** contexto sobre actores y campañas.
- **Divulgación responsable:** gestión de vulnerabilidades reportadas.
- **Concienciación y formación:** campañas de phishing, guías para usuarios.
- **Revisión de arquitectura y hardening:** recomendaciones preventivas.
- **Gestión de crisis:** coordinación con dirección y comunicación.

En un equipo pequeño, varias de estas funciones recaen en las mismas personas. Es importante que el catálogo de servicios sea realista y que la organización sepa qué puede esperar del equipo. Prometer respuesta 24/7 sin personal suficiente genera frustración y agotamiento.

## Estructura y roles

Un CSIRT típico incluye:

| Rol | Responsabilidad |
|---|---|
| Líder o responsable | Prioriza, decide y coordina con dirección |
| Analistas de respuesta | Investigan, contienen y erradican |
| Analistas SOC / monitoreo | Detección y triage inicial |
| Comunicaciones | Redactan mensajes para usuarios, prensa y clientes |
| Legal y cumplimiento | Evalúan obligaciones legales y regulatorias |
| Representante de dirección | Aprueba decisiones de impacto y presupuesto |
| Enlaces técnicos | De sistemas, redes, aplicaciones, nube, proveedores |
| Forense | Evidencia, cadena de custodia y análisis |

No todas las organizaciones tienen todos los roles internos. En equipos pequeños se asignan responsabilidades por incidente y se apoya con asesoría externa. Lo importante es que estén claros los tomadores de decisiones y los canales de escalado, especialmente fuera del horario laboral.

## Cómo se activa un incidente

La activación ocurre cuando una persona o un sistema detecta un evento que cumple ciertos criterios. Un buen procedimiento define:

- **Criterios de activación:** tipos de incidente, severidad, impacto en datos o servicios, obligaciones legales.
- **Canal de reporte:** teléfono de guardia, correo, plataforma de tickets, canal seguro.
- **Responsable inicial:** quién recibe, valida y activa.
- **Matriz de escalado:** a quién se notifica según severidad y horario.
- **Comunicación inicial:** qué se comunica, a quién y con qué frecuencia.
- **Registro:** cómo se abre una ficha de incidente y dónde se documenta.

Los equipos suelen usar niveles de severidad (por ejemplo, crítica, alta, media, baja) y criterios de guardia. Un incidente crítico puede requerir despertar al líder y al equipo legal a las 3 de la mañana; uno bajo puede esperar al siguiente día hábil. Lo importante es que los criterios estén acordados antes de la crisis.

Tras la detección, el ciclo de vida sigue fases similares a las de NIST SP 800-61: preparación, detección y análisis, contención, erradicación y recuperación, y actividades posteriores al incidente. La guía de [Respuesta a incidentes](../blue-team/RESPUESTA-INCIDENTES.md) profundiza en cada fase.

## Comunicación y relaciones públicas

En un incidente, la comunicación es tan importante como la parte técnica. Los errores de comunicación pueden amplificar el daño reputacional y generar confusión. Algunas prácticas:

- **Designar una voz autorizada.** No todos los miembros del equipo deben hablar con prensa o clientes.
- **Preparar plantillas** para comunicación interna, clientes, proveedores y autoridades.
- **Separar canales.** Usa canales fuera de la infraestructura comprometida si sospechas que está afectada.
- **No especular.** Comunica hechos confirmados y actualiza a medida que avanza la investigación.
- **Cuidar datos personales y legales.** Coordina con legal antes de publicar detalles sobre afectados.
- **Registrar decisiones y mensajes.** La cronología ayuda en la investigación y en la rendición de cuentas.

En un incidente con fuga de datos, puede haber obligaciones de notificación a autoridades y a afectados. Los plazos y requisitos varían por jurisdicción y sector. Por eso el CSIRT trabaja de cerca con legal y cumplimiento. El playbook de [Fuga de datos](../playbooks/FUGA-DATOS.md) puede servir como punto de partida.

## Coordinación con terceros y autoridades

Los incidentes rara vez respetan fronteras organizativas. Un proveedor cloud puede estar afectado, un socio puede reportar actividad sospechosa o la policía puede solicitar información. El CSIRT debe saber:

- **Con quién contactar** en proveedores críticos y cómo escalar.
- **Qué obligaciones legales** aplican y quién autoriza compartir información.
- **Cómo reportar** al CERT nacional o a la autoridad competente.
- **Cómo preservar evidencia** con cadena de custodia y confidencialidad.
- **Qué información no compartir** en canales abiertos ni con terceros no autorizados.

Los contactos de guardia y los acuerdos de confidencialidad deben estar actualizados. En una crisis no hay tiempo para buscar el número correcto.

## Cómo montar un CSIRT pequeño paso a paso

No necesitas una gran estructura para empezar. Un enfoque práctico:

1. **Obtén patrocinio de dirección.** Define el mandato, el alcance y la autoridad del equipo.
2. **Identifica riesgos y servicios críticos.** ¿Qué sistemas y datos son más importantes? ¿Qué obligaciones legales existen?
3. **Define roles y guardias.** Incluso si son personas con otras funciones, asigna responsabilidades y un canal de activación.
4. **Crea playbooks para los incidentes más probables.** Phishing, cuenta comprometida, fuga de datos, ransomware, sitio defaced, DDoS. Empieza por 3 o 4.
5. **Establece canales de reporte y comunicación.** Un correo o formulario para reportes, un canal de guardia y un espacio seguro para coordinación.
6. **Capacita a los usuarios.** La concienciación hace que los incidentes se reporten antes.
7. **Practica con simulacros.** Un ejercicio tabletop o un phishing simulado ayuda a detectar fallas en el proceso.
8. **Mide y mejora.** Registra tiempos de respuesta, lecciones aprendidas y revisa los playbooks después de cada incidente.

Un CSIRT de una o dos personas con procedimientos claros puede ser más eficaz que un equipo grande sin estructura. La clave es empezar, documentar y mejorar.

## Ficha de incidente y métricas

Una ficha de incidente debe incluir, como mínimo:

- Identificador, fecha de apertura y estado.
- Severidad y categoría.
- Descripción y sistemas afectados.
- Línea de tiempo de detección, contención y resolución.
- Acciones tomadas y responsables.
- Comunicaciones realizadas.
- Evidencia y enlaces a documentación.
- Lecciones aprendidas y acciones de seguimiento.

Las métricas ayudan a mejorar: tiempo de detección, tiempo de contención, tiempo de resolución, número de incidentes por tipo, porcentaje de incidentes con causa raíz identificada y cumplimiento de acciones de mejora. Úsalas para aprender, no para buscar culpables.

## Errores comunes

- **No definir quién decide.** En una crisis, la ambigüedad retrasa todo.
- **Confundir SOC con CSIRT.** El SOC monitorea y hace triage; el CSIRT coordina y responde. Pueden integrarse, pero las responsabilidades deben estar claras.
- **No tener playbooks.** Improvisar en un incidente grave aumenta el estrés y los errores.
- **Comunicar sin coordinación.** Mensajes contradictorios o filtraciones a prensa dañan la confianza.
- **No documentar decisiones.** Sin cronología no hay lecciones aprendidas ni defensa legal.
- **No hacer simulacros.** El primer incidente real no debería ser el primer ensayo.

## Criterio de Dominio (Autoevaluación)

- ¿Qué diferencia hay entre un CERT, un CSIRT y un SOC?
- ¿Qué criterios y canales debería tener la activación de un incidente?
- ¿Qué roles mínimos necesita un CSIRT pequeño y cómo se asignan?
- ¿Por qué la comunicación con dirección y legal es parte de la respuesta técnica?
- ¿Qué obligaciones debes verificar antes de compartir información con terceros?
- ¿Qué métricas usarías para evaluar la madurez de un CSIRT?

## Sigue aprendiendo

- [Purple team: cómo colaboran Red Team y Blue Team](PURPLE-TEAM.md)
- [Respuesta a incidentes: fases PICERL y cómo actuar paso a paso](../blue-team/RESPUESTA-INCIDENTES.md)
- [Playbook: fuga de datos](../playbooks/FUGA-DATOS.md)
- [Fundamentos de GRC](../grc/FUNDAMENTOS-GRC.md)
