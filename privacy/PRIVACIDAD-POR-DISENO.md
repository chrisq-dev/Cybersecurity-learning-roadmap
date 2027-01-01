---
title: "Privacidad desde el diseño: minimización, anonimización y evaluación de impacto"
description: "Privacidad desde el diseño: minimización de datos, seudonimización, anonimización, retención y evaluación de impacto paso a paso."
level: "intermedio"
content_type: "guia"
updated: "2026-12-30"
reviewed: "2026-12-30"
reviewed_against: "ICO, NIST Privacy Framework 1.0 y GDPR Art. 25 consultados el 2026-12-30"
official_sources:
  - title: "ICO: Data protection by design and default"
    url: "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/data-protection-by-design-and-default/"
  - title: "NIST Privacy Framework"
    url: "https://www.nist.gov/privacy-framework"
  - title: "GDPR Article 25: Data protection by design and by default"
    url: "https://gdpr-info.eu/art-25-gdpr/"
related:
  - "privacy/FUNDAMENTOS-PRIVACIDAD"
  - "privacy/PRIVACIDAD-DATOS-MEXICO"
  - "appsec-devsecops/DEVSECOPS"
  - "grc/RIESGO-CONTROLES"
---

# Privacidad desde el diseño: minimización, anonimización y evaluación de impacto

## Objetivo de esta guía

"Privacidad desde el diseño" no significa añadir una política de privacidad al final del proyecto ni esconder un aviso legal en el pie de página. Significa incorporar la protección de datos desde la concepción de un producto, proceso o sistema, y configurar por defecto las opciones más protectoras. Es un enfoque que combina decisiones técnicas, de proceso y de gobierno, y que resulta mucho más barato que intentar arreglar una fuga o una sanción después.

Esta guía explica qué implica la privacidad desde el diseño y por defecto, repasa los principios del artículo 25 del GDPR como referencia influyente, recorre el ciclo de vida del dato y detalla técnicas como minimización, seudonimización, anonimización, retención y evaluación de impacto. Incluye un ejemplo práctico de una aplicación ficticia de encuestas y una lista de comprobación. Si quieres el marco legal mexicano, consulta [Datos personales y privacidad en México](PRIVACIDAD-DATOS-MEXICO.md).

## Qué significa privacidad desde el diseño y por defecto

La privacidad desde el diseño se aplica cuando un equipo decide, por ejemplo, qué datos recoge una aplicación, dónde los guarda, cuánto tiempo los conserva, quién puede acceder y cómo se eliminan. No es solo una tarea del área legal: afecta a producto, ingeniería, seguridad, datos y operaciones.

La privacidad por defecto añade una regla práctica: si una configuración puede ser más protectora sin perjudicar la funcionalidad esencial, debe ser la opción predeterminada. Ejemplos:

- Una app de mensajería configura los mensajes como cifrados de extremo a extremo por defecto.
- Un formulario no incluye campos opcionales innecesarios.
- Las grabaciones de video se borran automáticamente tras cierto periodo.
- La ubicación precisa no se solicita si basta con una aproximada.
- Las preferencias de privacidad de una cuenta nueva son restrictivas.

El artículo 25 del GDPR es un referencia útil porque exige tanto el diseño como la configuración por defecto, y porque obliga a considerar el estado de la técnica, los costos y los riesgos para los derechos de las personas. Aunque no apliques GDPR directamente, sus criterios son un buen estándar técnico. El ICO ofrece guías prácticas, y el NIST Privacy Framework ayuda a estructurar el programa en la organización.

## Principios del artículo 25 y cómo aplicarlos

El artículo 25 del GDPR se centra en dos ideas: proteger los datos desde el diseño y garantizar que, por defecto, solo se traten los datos necesarios para cada finalidad. En la práctica se traduce en medidas como:

1. **Minimización:** recoger solo lo necesario.
2. **Limitación de la finalidad:** usar los datos para lo que se informó.
3. **Limitación del almacenamiento:** conservar solo el tiempo necesario.
4. **Integridad y confidencialidad:** protegerlos con medidas técnicas y organizativas.
5. **Responsabilidad proactiva:** documentar decisiones y demostrar cumplimiento.
6. **Privacidad por defecto:** configuración restrictiva sin que el usuario tenga que ajustar nada.
7. **Enfoque en el ciclo de vida:** pensar en la privacidad desde la recolección hasta la eliminación.

No son principios aislados: una buena decisión de minimización reduce el alcance de una posible fuga; una política de retención reduce el volumen de datos expuestos; una arquitectura con mínimo privilegio limita el impacto de una cuenta comprometida.

## Ciclo de vida del dato

Un enfoque de privacidad desde el diseño recorre todo el ciclo de vida:

| Fase | Preguntas clave | Controles posibles |
|---|---|---|
| Recolección | ¿Necesito este dato? ¿Con qué base legal? ¿Es sensible? | Minimización, aviso claro, consentimiento |
| Uso | ¿Para qué se usa? ¿Quién accede? ¿Se comparte? | Control de acceso, registro de auditoría, finalidad documentada |
| Almacenamiento | ¿Dónde se guarda? ¿Está cifrado? ¿Quién administra? | Cifrado, segmentación, backups, gestión de claves |
| Compartición | ¿Con quién se comparte? ¿Hay contrato? ¿Se transfiere al extranjero? | Contratos, anonimización, acuerdos de tratamiento |
| Retención | ¿Cuánto tiempo se conserva? ¿Qué lo justifica? | Políticas de retención, borrado automático |
| Eliminación | ¿Se borra de forma segura? ¿También en backups? | Borrado seguro, verificaciones, certificados |

Dibujar este ciclo para un sistema concreto suele revelar datos que nadie necesitaba, copias olvidadas en backups, accesos excesivos o retenciones "por si acaso". Ahí aparecen las mejoras.

## Minimización y propósito

La minimización es la técnica más poderosa y la más barata. Antes de añadir un campo a un formulario, pregunta: ¿qué decisión o funcionalidad depende de este dato? Si la respuesta es "por si acaso" o "para marketing futuro", probablemente no es necesario o requiere otra base.

Un ejemplo: una app de encuestas quiere saber la edad de los participantes. En lugar de pedir la fecha de nacimiento completa, puede pedir un rango de edad si solo necesita segmentar resultados. Si no necesita segmentar, no pide nada. Menos datos significa menos riesgo de reidentificación, menos obligaciones de seguridad y menos impacto si hay una fuga.

La limitación de finalidad exige que los datos recogidos para una encuesta no se usen después para publicidad sin una base compatible y sin informar. La compatibilidad no se presume; se evalúa.

## Seudonimización y anonimización

Es común confundir estos términos. La **seudonimización** reemplaza identificadores directos (nombre, correo, documento) por seudónimos, pero permite revertir la transformación con información adicional guardada por separado. Los datos seudonimizados siguen siendo datos personales si es posible reidentificar a la persona mediante esa información adicional u otros datos.

La **anonimización** busca que los datos no permitan identificar a una persona, ni directa ni indirectamente, teniendo en cuenta medios razonablemente disponibles. La anonimización real es difícil: datos aparentemente inocuos como código postal, fecha de nacimiento, género y profesión pueden combinarse para reidentificar a alguien. Por eso la ley suele hablar de datos anonimizados solo cuando la reversión es razonablemente imposible.

Técnicas habituales:

- **Eliminación de campos** que no son necesarios.
- **Agregación:** publicar promedios o conteos en lugar de registros individuales.
- **Generalización:** convertir una edad exacta en un rango, una dirección exacta en una zona.
- **Tokenización:** sustituir datos sensibles por tokens con un mapeo protegido.
- **Hash con sal:** útil para búsquedas o deduplicación, pero no equivale a anonimizar si el espacio de entrada es pequeño o predecible.
- **Seudónimos aleatorios** con la tabla de correspondencia en un sistema separado.

Antes de declarar un conjunto de datos como anónimo, prueba ataques de reidentificación de forma razonable: combina campos, revisa valores atípicos, considera datos auxiliares públicos y evalúa el riesgo de singling out. Si el riesgo es alto, trátalo como dato personal seudonimizado o directamente como personal.

## Retención y borrado seguro

Conservar datos más tiempo del necesario aumenta el impacto de una fuga y el costo de almacenamiento. Define para cada tipo de dato:

- Cuánto tiempo se conserva.
- Quién lo justifica.
- Dónde se guarda.
- Cómo se elimina.
- Qué excepciones existen (por ejemplo, obligaciones legales o contables).

El borrado debe alcanzar copias, backups (según su ciclo), cachés y réplicas. En sistemas cloud, verifica cómo funcionan las eliminaciones y si los proveedores mantienen copias residuales. Para datos sensibles, usa métodos de destrucción segura o cifrado con destrucción de claves cuando corresponda.

## Evaluación de impacto paso a paso

Una evaluación de impacto de privacidad (PIA/DPIA) es un proceso para identificar y mitigar riesgos antes de lanzar un tratamiento. No es un formulario que se rellena por cumplir; es una herramienta de decisión. Pasos sugeridos:

1. **Describir el tratamiento:** qué datos, para qué finalidad, quién accede, con quién se comparte, cuánto dura.
2. **Evaluar necesidad y proporcionalidad:** ¿es necesario? ¿podemos lograr lo mismo con menos datos?
3. **Identificar riesgos para los titulares:** acceso no autorizado, reidentificación, uso secundario, discriminación, pérdida de control.
4. **Evaluar probabilidad e impacto:** ¿qué tan probable es cada riesgo y qué daño causaría?
5. **Definir medidas:** minimización, cifrado, controles de acceso, retención, transparencia, derechos.
6. **Consultar a partes interesadas:** seguridad, legal, producto, usuario o DPO.
7. **Documentar decisiones y aprobar:** quién aprueba, con qué condiciones.
8. **Revisar tras el lanzamiento:** nuevos datos, cambios de proveedor o incidentes.

Un PIA ligero puede bastar para un proyecto pequeño; uno complejo requiere más análisis. Lo importante es que las decisiones queden documentadas y se revisen cuando cambie el contexto.

## Privacidad en APIs, logs, analítica y cloud

**APIs:** diseña endpoints que devuelvan solo los campos necesarios, usen autenticación y autorización robustas, limiten la tasa y registren accesos sin almacenar datos sensibles innecesarios. Evita exponer identificadores internos cuando puedas usar otros.

**Logs:** los registros son un riesgo frecuente. No incluyas contraseñas, tokens, datos de tarjeta ni cuerpos completos de solicitudes con datos personales. Si necesitas trazabilidad, enmascara o hashea. Define retención y acceso a logs.

**Analítica:** mide solo lo necesario, anonimiza o agrega cuando sea posible, respeta las preferencias del usuario y evita integrar datos de fuentes distintas sin evaluación.

**Cloud:** revisa regiones de almacenamiento, cifrado, gestión de claves, proveedores secundarios, copias de seguridad y contratos. El modelo de responsabilidad compartida implica que el proveedor protege la infraestructura, pero tú sigues siendo responsable de configurar bien los servicios.

## Ejemplo práctico: app ficticia de encuestas

Imagina "Encuestas Ejemplo", una app que recoge opiniones sobre servicios públicos. El equipo quería pedir nombre, correo, fecha de nacimiento, colonia, ingresos y opinión libre. Aplicando privacidad desde el diseño:

- **Minimización:** para el análisis agregado no hace falta el nombre ni el correo; se eliminan. La edad exacta se sustituye por un rango opcional. La colonia se reduce a un código de zona si el análisis lo requiere.
- **Consentimiento y transparencia:** se muestra un aviso claro al inicio, con finalidad, retención y forma de contactar.
- **Seudonimización:** cada respuesta recibe un identificador aleatorio; la tabla que vinculaba respuestas con participantes no se guarda.
- **Datos sensibles:** se evitan preguntas sobre salud, religión o política salvo que sean el objeto explícito del estudio y cuenten con controles reforzados.
- **Seguridad:** cifrado en tránsito y en reposo, acceso restringido al equipo de análisis, autenticación multifactor.
- **Retención:** respuestas crudas se eliminan tras 12 meses; los agregados anonimizados se conservan para estadísticas.
- **Evaluación de impacto:** se documentan riesgos de reidentificación por combinación de zona, edad y tema, y se aplican generalizaciones.
- **Transparencia:** se publica una nota metodológica sin datos personales.

El resultado recoge menos datos, los protege mejor y permite el mismo análisis. Esa es la esencia de la privacidad desde el diseño.

## Lista de comprobación y errores comunes

Checklist mínima:

- ¿Cada campo tiene una finalidad documentada?
- ¿Podemos eliminar o generalizar datos sin perder el objetivo?
- ¿La configuración por defecto es la más protectora?
- ¿Los datos sensibles tienen controles reforzados?
- ¿Hay retención y borrado definidos?
- ¿Los logs y APIs evitan datos personales innecesarios?
- ¿Los proveedores tienen contratos y medidas adecuadas?
- ¿Se evaluaron riesgos de reidentificación?
- ¿El usuario puede ejercer sus derechos?
- ¿Revisamos el diseño cuando cambia el sistema?

Errores comunes: confundir seudonimización con anonimización; guardar datos "por si acaso"; copiar datos de producción a entornos de prueba; incluir datos personales en logs; olvidar backups y cachés en la retención; y tratar la privacidad como un trámite de última hora.

## Criterio de Dominio (Autoevaluación)

- ¿Qué significa privacidad por defecto y cómo la aplicarías a una app nueva?
- ¿Qué diferencia hay entre seudonimización y anonimización?
- ¿Por qué el hash de un identificador no garantiza anonimato?
- ¿Qué fases del ciclo de vida del dato incluirías en una evaluación de impacto?
- ¿Qué riesgos de privacidad aparecen en logs y APIs y cómo los mitigarías?
- ¿Cómo decidirías cuánto tiempo conservar un dato personal?

## Sigue aprendiendo

- [Fundamentos de privacidad](FUNDAMENTOS-PRIVACIDAD.md)
- [Datos personales y privacidad en México](PRIVACIDAD-DATOS-MEXICO.md)
- [DevSecOps](../appsec-devsecops/DEVSECOPS.md)
- [Riesgo y controles](../grc/RIESGO-CONTROLES.md)
