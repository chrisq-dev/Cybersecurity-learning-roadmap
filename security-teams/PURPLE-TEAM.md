---
title: "Purple team: cómo colaboran Red Team y Blue Team"
description: "Purple team en la práctica: cómo Red Team y Blue Team colaboran, comparten TTP de MITRE ATT&CK y convierten hallazgos en detecciones medibles."
level: "intermedio"
content_type: "guia"
updated: "2026-12-30"
reviewed: "2026-12-30"
reviewed_against: "MITRE ATT&CK, NIST SP 800-115 y Atomic Red Team consultados el 2026-12-30"
official_sources:
  - title: "MITRE ATT&CK"
    url: "https://attack.mitre.org/"
  - title: "NIST SP 800-115: Technical Guide to Information Security Testing and Assessment"
    url: "https://csrc.nist.gov/pubs/sp/800/115/final"
  - title: "Atomic Red Team"
    url: "https://github.com/redcanaryco/atomic-red-team"
  - title: "MITRE Center for Threat-Informed Defense"
    url: "https://ctid.mitre.org/"
related:
  - "security-teams/TEAMS-Y-HATS"
  - "blue-team/DETECTION-ENGINEERING"
  - "blue-team/THREAT-HUNTING"
  - "red-team/METODOLOGIA-ETICA"
---
# Purple team: cómo colaboran Red Team y Blue Team

## Objetivo de esta guía

Un ejercicio de seguridad que termina en un informe archivado y sin cambios reales en la defensa es tiempo perdido. El purple team nace para evitar precisamente eso: convertir el conocimiento ofensivo en detecciones, controles y procedimientos que sigan funcionando cuando un adversario real intente entrar.

Esta guía explica qué es el purple team (y qué no es), cómo se diferencia del trabajo aislado de Red Team y Blue Team, cómo se organiza un ciclo de trabajo con técnicas de MITRE ATT&CK y Atomic Red Team, qué métricas usar y cómo empezar incluso en una organización pequeña. El enfoque es defensivo y parte de una premisa incuestionable: nada se prueba sin autorización por escrito.

## Qué es (y qué no es) un purple team

El purple team es una función colaborativa en la que profesionales con experiencia ofensiva y defensiva trabajan sobre un objetivo común: comprobar si una técnica de adversario deja rastro, si ese rastro genera una alerta y si la alerta permite responder a tiempo. No es necesario crear un equipo nuevo ni un puesto permanente; muchas organizaciones lo operan como una metodología con roles rotativos entre el Red Team, el Blue Team y los ingenieros de detección. Cuando existe un equipo dedicado, suele actuar como facilitador y no como sustituto de las funciones ofensivas o defensivas.

Conviene despejar varios malentendidos:

- **No es un color que reemplace a los otros dos.** El Red Team aporta creatividad ofensiva y el Blue Team aporta conocimiento de la telemetría y de las operaciones; el purple team es el espacio donde ambos se sientan a trabajar con la misma información.
- **No es un pentest con otro nombre.** Un pentest busca vulnerabilidades y las prioriza; un ejercicio purple busca validar la capacidad de detectar, alertar y responder a una técnica concreta.
- **No es automatizar ataques sin objetivo.** Ejecutar pruebas porque sí, sin hipótesis ni criterios de éxito, solo añade ruido.
- **No es una herramienta que se compra.** Existen plataformas que ayudan, pero sin proceso, autorización y seguimiento no cambian nada.
- **No elimina la tensión sana entre atacar y defender.** Cambia el adversario por un compañero de mesa: la información se comparte antes, durante y después.

| Pregunta | Red Team | Blue Team | Purple Team |
|---|---|---|---|
| ¿Qué busca? | Demostrar que una ruta de ataque es posible | Detectar, contener y recuperarse | Medir y mejorar la defensa frente a una técnica concreta |
| ¿Cómo trabaja? | Simulación autorizada, a menudo sigilosa | Monitoreo, investigación y respuesta | Sesiones conjuntas y repetibles, con telemetría compartida |
| ¿Cuál es su salida? | Hallazgos y recomendaciones | Alertas, detecciones, playbooks | Detecciones ajustadas, controles y métricas de cobertura |
| ¿Cómo se mide? | Objetivos alcanzados dentro del alcance | Tiempos de detección y respuesta | Técnicas priorizadas que pasan de no detectadas a detectadas y accionables |

## Por qué colaborar en lugar de culparse

El modelo tradicional separa a los equipos por diseño: el Red Team no avisa cuándo ataca y el Blue Team no comparte sus reglas para no "sesgar" la prueba. Esa separación tiene valor para evaluar la preparación real, pero cuando se convierte en la única forma de trabajar produce dos problemas frecuentes. El primero es el informe que nadie implementa: el equipo ofensivo documenta una debilidad, el equipo defensivo no tiene contexto ni prioridad para corregirla y el documento caduca. El segundo es la cultura de culpa: "el rojo entró por donde quería" y "el azul no ve nada", sin que nadie traduzca esas frases en acciones concretas.

La colaboración resuelve ambos problemas porque crea un canal de comunicación antes de que ocurra un incidente real. El Blue Team aprende qué señales genera una técnica y dónde tiene puntos ciegos; el Red Team entiende qué datos existen, qué cuesta implementar una detección y qué impacto operativo tiene cada prueba. Además, el trabajo conjunto prioriza la inversión: no se compran herramientas para cubrir técnicas que ya se detectan bien, sino para cerrar brechas demostradas.

Esto no significa que todo deba hacerse siempre en modo colaborativo. Los ejercicios de evaluación sin aviso previo siguen siendo útiles para medir la preparación real. La recomendación práctica es alternar: evaluaciones independientes para saber dónde estás y sesiones purple para mejorar rapidamente donde hace falta. En ambos casos se aplican las reglas de autorización y alcance descritas en [Metodología y ética del Red Team](../red-team/METODOLOGIA-ETICA.md).

## Modelo de madurez del purple team

No existe un estándar único que certifique el nivel de madurez de un purple team. Lo que sigue es un modelo de autoevaluación con cinco niveles progresivos, útil para decidir el siguiente paso razonable y no para presumir de escalón alcanzado.

| Nivel | Nombre | Características observables | Señal de que estás ahí |
|---|---|---|---|
| 1 | Inicial | Ejercicios aislados, sin guion ni seguimiento | Hubo una prueba hace meses y no sabes qué cambió |
| 2 | Repetible | Pruebas periódicas con alcance definido y bitácora | Puedes repetir el mismo ejercicio con resultados comparables |
| 3 | Definido | Proceso documentado, técnicas priorizadas por riesgo, roles claros | Cualquier miembro sabe qué paso sigue y quién decide |
| 4 | Medido | Métricas de cobertura, detección y cierre de brechas | Dirección recibe un tablero con tendencia y acciones pendientes |
| 5 | Optimizado | Validación continua integrada al ciclo de detección y al registro de riesgos | Las brechas se detectan y cierran sin depender de una campaña anual |

El salto entre niveles requiere más disciplina que presupuesto. Un equipo que empieza en el nivel 2 y lo hace con constancia suele avanzar más que otro que intenta automatizar todo desde el primer día sin proceso ni dueño. Para saber qué técnicas elegir y cómo escribir la detección resultante, conviene apoyarse en las guías de [Detection Engineering](../blue-team/DETECTION-ENGINEERING.md) y de [Threat Hunting](../blue-team/THREAT-HUNTING.md).

## El ciclo de trabajo purple team

Un ejercicio purple bien hecho sigue un ciclo que se repite en cada técnica o grupo de técnicas. Los pasos no son rígidos, pero omitir cualquiera suele dejar el ejercicio incompleto.

1. **Seleccionar la técnica o TTP.** El punto de partida no es "probar algo divertido", sino una necesidad justificada: inteligencia de amenazas sobre un sector o proveedor relevante, un hallazgo previo de auditoría, un riesgo registrado o una brecha conocida. Se elige la técnica con su identificador de MITRE ATT&CK y se escribe una hipótesis: "si un adversario ejecuta esta técnica, esperamos detectarla en menos de X minutos mediante la regla Y".
2. **Planear el ejercicio.** Se define alcance (activos, cuentas, ventanas horarias), autorización escrita, reglas de enfrentamiento, condiciones para abortar, datos que se pueden observar y criterios de éxito. NIST SP 800-115 aporta un marco útil para documentar la planificación, la ejecución y el reporte de pruebas de seguridad autorizadas.
3. **Preparar la línea base y la telemetría.** Antes de ejecutar se confirma que las fuentes de datos necesarias están activas y llegando al SIEM o al almacén correspondiente: eventos de proceso, registros de autenticación, flujos de red, registros de aplicación. Si falta visibilidad, ese ya es un hallazgo.
4. **Ejecutar de forma controlada.** La ejecución debe ser observable, limitada en tiempo e intensidad y reversible. En entornos de producción se usan cuentas de prueba, ventanas acordadas y mecanismos de parada; en laboratorio se aísla la red y se toman instantáneas antes de cada prueba.
5. **Observar la telemetría.** Un miembro del equipo registra qué eventos aparecieron, cuándo y en qué fuente. Lo importante no es solo si hubo alerta, sino si existió la evidencia cruda que permitiría investigar el caso.
6. **Evaluar las detecciones.** Para cada técnica se responde: ¿se generó telemetría?, ¿existía una regla aplicable?, ¿la regla se disparó?, ¿con qué retraso?, ¿la alerta tenía contexto suficiente?, ¿qué ocurrió con los falsos positivos? El resultado suele caer en una de cuatro categorías: detectado y alertado, telemetría presente sin regla, regla que no se disparó o sin visibilidad alguna.
7. **Ajustar y cerrar brechas.** Las acciones típicas son escribir o corregir una regla de detección, añadir una fuente de datos, afinar umbrales, actualizar un playbook de respuesta o cambiar una configuración de seguridad. Cada acción necesita responsable, fecha y ticket asociado.
8. **Documentar y repetir.** Se registra el resultado con evidencia y se programa una repetición para verificar que la detección sigue funcionando cuando cambien la herramienta, el proveedor o la versión del sistema.

La regla de oro es sencilla: ningún ejercicio termina hasta que cada hallazgo tiene un dueño y una fecha. El informe es un medio, no el producto final.

## MITRE ATT&CK y Atomic Red Team en el laboratorio

MITRE ATT&CK es una base de conocimiento de tácticas y técnicas de adversario observadas en el mundo real. Las tácticas describen el porqué de una acción (por ejemplo, acceso inicial o movimiento lateral) y las técnicas describen el cómo; muchas tienen subtécnicas con identificadores propios. ATT&CK también documenta grupos, software y procedimientos observados, además de fuentes de datos que pueden ayudar a detectar cada técnica. Para el purple team es, ante todo, un lenguaje común: cuando el equipo ofensivo dice "T1110.001" y el defensivo responde con la misma referencia, se elimina ambigüedad en la conversación.

Su uso práctico recomendado es el siguiente:

- **Priorizar, no coleccionar.** No hace falta cubrir las catorce tácticas de la matriz Enterprise de inmediato. Se eligen las técnicas que un actor creíble para la organización realmente usaría contra los activos que sí existen.
- **Mapear la detección existente.** Para cada técnica se anota qué regla, fuente de datos o control la cubre, y con qué confianza. Las herramientas de mapeo visual de ATT&CK, como ATT&CK Navigator, facilitan ver huecos y concentraciones de cobertura.
- **Revisar los procedimientos de ejemplo.** ATT&CK describe cómo distintos grupos han ejecutado una técnica; esa información ayuda a diseñar una prueba realista y a entender qué variantes conviene detectar.
- **Conectar con el riesgo.** Una técnica sin relación con los activos, datos o dependencias de la organización es una curiosidad, no una prioridad.

Atomic Red Team es una biblioteca abierta de pruebas pequeñas y reproducibles, llamadas "atomics", mapeadas a técnicas de ATT&CK y mantenida por Red Canary con contribución de la comunidad. Cada prueba intenta reproducir un comportamiento concreto, no una intrusión completa; por eso se usa para validar detecciones de forma granular. Su ejecución suele automatizarse con el marco Invoke-AtomicRedTeam, aunque leer la prueba antes de lanzarla es obligatorio: algunas requieren privilegios, otras modifican configuración del sistema y otras pueden ser ruidosas o dejar artefactos persistentes.

| Recurso | Qué aporta | Precauciones de uso |
|---|---|---|
| MITRE ATT&CK | Lenguaje común, contexto, procedimientos observados y fuentes de datos | No es una lista de comprobación; hay que contextualizarla al riesgo propio |
| Atomic Red Team | Pruebas atómicas para validar técnicas una por una | Leer el código, revisar requisitos, ejecutar solo en laboratorio o con autorización y limpiar |
| ATT&CK Navigator | Capas para visualizar cobertura y brechas | La capa refleja lo que se declaró, no necesariamente lo que funciona |
| Reglas de detección abiertas (por ejemplo Sigma) | Formato común para expresar lógica de detección | Requieren traducción, validación y ajuste al entorno |

Un flujo de laboratorio habitual comienza con una instantánea de la máquina virtual, activa la telemetría (por ejemplo, registros de PowerShell y eventos de creación de procesos), ejecuta una prueba atómica de la técnica elegida y compara lo observado con la detección esperada. Si el laboratorio es propio, revisa [Home lab: cómo montar tu laboratorio de ciberseguridad](../laboratorios/HOME-LAB.md) antes de instalar nada; si el ejercicio se hace en la red corporativa, la autorización y la ventana de pruebas son siempre el primer paso.

## Métricas de cobertura y detección

Las métricas deben servir para tomar decisiones y no para adornar presentaciones. Un conjunto pequeño, bien definido y comparado contra sí mismo mes a mes es más útil que docenas de indicadores sin contexto.

| Métrica | Cómo se calcula | Para qué sirve |
|---|---|---|
| Cobertura probada | Técnicas priorizadas ejecutadas ÷ técnicas priorizadas en el plan | Saber cuánto del plan se validó realmente |
| Tasa de detección | Técnicas con alerta válida ÷ técnicas ejecutadas | Medir si la telemetría y las reglas convierten la actividad en señal |
| Brechas por categoría | Casos sin visibilidad, con telemetría sin regla o con regla que falla | Decidir si falta instrumentar, escribir reglas o corregir lógica |
| Retraso de detección | Tiempo entre la ejecución y la primera alerta o revisión | Evaluar si la detección es oportuna para la respuesta |
| Calidad de alerta | Alertas verdaderas ÷ alertas totales generadas por la prueba | Evitar que la nueva regla sature al SOC |
| Tiempo de cierre | Días entre el hallazgo y la acción correctiva cerrada | Saber si el programa produce cambios o solo reportes |
| Repetición superada | Técnicas que vuelven a detectarse en la revalidación ÷ técnicas revalidadas | Comprobar que la detección no se degradó con el tiempo |

Un ejemplo ilustrativo: de diez técnicas priorizadas, en seis se obtuvo alerta válida, en dos había telemetría suficiente pero ninguna regla, y en dos no había visibilidad. El titular "60 % de cobertura" esconde información valiosa: las dos brechas de telemetría son problemas de instrumentación, las dos de reglas son trabajo de ingeniería de detección y las seis detectadas deben revalidarse. Presentar solo el porcentaje global invita a maquillar cifras; presentar las categorías permite asignar trabajo.

También conviene evitar métricas vanidosas como "cantidad de pruebas ejecutadas" sin relación con el riesgo. Un programa que ejecuta cientos de pruebas irrelevantes para su negocio no es más maduro que uno que valida diez técnicas críticas y cierra sus brechas.

## Comunicación, roles y formato de sesión

El purple team funciona o fracasa según la calidad de la conversación entre sus participantes. Para eso conviene definir roles, acuerdos y un formato de sesión repetible.

| Rol | Responsabilidad principal | Decisión que le corresponde |
|---|---|---|
| Facilitador | Conduce el ciclo, controla tiempos y acuerdos | Pausar o cerrar la sesión si se sale del guion |
| Operador ofensivo | Ejecuta la técnica autorizada y explica qué hace | Detener la prueba si cambia el impacto esperado |
| Defensor o ingeniero de detección | Observa telemetría, evalúa reglas y propone ajustes | Priorizar qué regla se corrige primero |
| Escriba | Documenta evidencia, resultados y acciones | Dejar constancia fiel de lo ocurrido |
| Patrocinador o representante de riesgo | Valida prioridades y asignación de recursos | Aprobar excepciones y plazos |

En organizaciones pequeñas estos roles pueden rotar entre dos o tres personas, pero nunca conviene que una sola persona ejecute, evalúe y apruebe sus propios resultados. El formatos de sesión pueden ser taller de mesa (se discute una técnica y los datos disponibles sin ejecutar), ejercicio en vivo (se ejecuta y se observa a la vez), validación automatizada (se lanzan pruebas programadas) o revalidación (se repite un ejercicio para confirmar el ajuste). Una sesión típica de noventa minutos puede repartirse así: contexto y objetivo, confirmación del alcance y condiciones de aborto, ejecución, revisión de evidencia, decisión de ajustes y cierre documental.

Durante la sesión se recomienda hablar siempre con evidencia: "observé el evento a las 10:14 en el host de laboratorio", no "creo que eso habría alertado". Se acuerdan de antemano las condiciones de aborto (por ejemplo, comportamiento inesperado en un servicio compartido, impacto en usuarios reales o pérdida de conectividad fuera del alcance) y se dispone de un canal de parada conocido por todos. Al terminar, el resumen debe separar tres listas: qué detectamos, qué no detectamos y qué haremos al respecto. El idioma común de ATT&CK ayuda a que las acciones se refieran a técnicas concretas y no a impresiones generales.

## Ejemplo de ejercicio autorizado: fuerza bruta contra un servicio de laboratorio

El siguiente escenario es ilustrativo y se desarrolla en un laboratorio aislado o en un entorno de pruebas expresamente autorizado. Supongamos que la organización quiere validar la detección de intentos de adivinación de contraseña contra un servicio de autenticación interno, correspondiente a la técnica T1110.001 de MITRE ATT&CK.

1. **Autorización y alcance.** El dueño del laboratorio y el responsable de seguridad firman el alcance: una máquina virtual con servicio de autenticación, una cuenta señuelo sin privilegios y una ventana de treinta minutos. Se excluye cualquier sistema de producción.
2. **Definir la hipótesis.** "Si se generan múltiples intentos fallidos de autenticación contra la cuenta señuelo desde un único origen, el SIEM debe alertar y el analista debe poder identificar origen, cuenta y servicio."
3. **Preparar el entorno.** Se toma una instantánea, se confirma que el servicio registra inicios de sesión fallidos y que esos eventos llegan al SIEM junto con su lógica de correlación. Se anota la línea base de alertas para no confundir ruido previo con el ejercicio.
4. **Ejecutar la prueba.** Durante la ventana acordada, un script de prueba genera intentos fallidos con contraseñas ficticias contra la cuenta señuelo, a un ritmo limitado para no agotar el servicio. No se usan credenciales reales ni se intenta acceder a cuentas de empleados.
5. **Observar.** Se registran las marcas de tiempo de inicio y fin, los eventos de autenticación fallida, la alerta o su ausencia y la hora exacta en que llegó al SIEM.
6. **Evaluar.** Se compara lo observado con la hipótesis: ¿hubo alerta?, ¿con qué retraso?, ¿incluía la cuenta y la IP de origen?, ¿se habría escalado según el playbook?
7. **Ajustar.** Si el umbral de alerta era demasiado alto o no existía, se escribe o modifica la regla, se prueba contra los eventos del ejercicio y se revisa que no dispare falsos positivos con actividades Legítimas como errores de tecleo. Una lógica orientativa puede ser contar eventos de autenticación fallida por cuenta y origen en una ventana de tiempo y alertar al superar un umbral acordado, complementado con una regla que detecte inicio de sesión exitoso después de varios fallos.
8. **Documentar.** Se registra evidencia (consulta, capturas o exportaciones controladas), resultado antes y después, acción tomada, responsable y fecha de revalidación.

El ejercicio puede adaptarse a una técnica de PowerShell, como T1059.001, si la organización necesita validar la detección de ejecución de scripts. En ese caso se prefiere una prueba atómica revisada que ejecute una acción observable y benigna en una máquina de laboratorio, con registro de bloques de script activado, y se evalúa la alerta a partir de la línea de comandos, el proceso padre y el contenido del script. En ambos ejemplos, la prueba no consiste en comprometer sistemas ajenos, sino en producir una señal conocida para comprobar si la defensa la ve.

## Cómo empezar en una organización pequeña

No hace falta un centro de operaciones propio ni un equipo rojo completo para dar el primer paso. La clave está en la constancia y en la disciplina de seguimiento.

1. **Consigue un patrocinador.** Sin alguien con autoridad para aprobar horas de trabajo y financiar ajustes, el programa se queda en el entusiasmo de un analista.
2. **Inventaría tu visibilidad real.** Antes de elegir técnicas, revisa qué registros existen, cuáles se conservan y cuáles se consultan con facilidad. Muchos equipos pequeños descubren que su mayor brecha es de recolección, no de reglas.
3. **Elige pocas técnicas relevantes.** Con ayuda de inteligencia de amenazas creíble y del conocimiento de los activos críticos, selecciona un primer grupo reducido, por ejemplo cinco técnicas de acceso inicial, ejecución y persistencia que coincidan con el riesgo del negocio.
4. **Empieza en laboratorio o en una ventana aislada.** Las pruebas atómicas y los ejercicios en vivo deben ejecutarse primero donde un error sea reversible. Si no hay laboratorio propio, un entorno de pruebas con instantáneas y red segmentada es suficiente para comenzar.
5. **Usa lo que ya tienes.** Atomic Red Team, las matrices de ATT&CK y las reglas abiertas reducen el trabajo de partida. Un proveedor de servicios gestionados puede encargarse de la ejecución controlada si el equipo interno no tiene experiencia ofensiva.
6. **Define un ritmo sostenible.** Una sesión al mes bien preparada vale más que una campaña intensiva que nadie repite. Fija un calendario y respétalo.
7. **Cierra el ciclo.** Cada sesión debe salir con tickets para detecciones, visibilidad, playbooks o configuraciones, y con una fecha de revalidación.
8. **Reporta en lenguaje de riesgo.** En lugar de "probamos diez técnicas", explica "validamos diez de las técnicas más relevantes para nuestro sector; cerramos cuatro brechas de detección y quedan dos en seguimiento". Esa es la información que dirección puede usar.

Como referencia orientativa, un primer trimestre puede dividirse en tres tramos: preparación y autorización durante las primeras semanas, ejecución de un primer grupo de técnicas con su documentación en las siguientes, y cierre de brechas con revalidación en el último. Los plazos son ajustables según el tamaño del equipo y no constituyen un estándar.

## Errores comunes

- **Ejercicios sin objetivo.** Ejecutar pruebas porque "hay que probar" produce informes largos y cero mejoras. Sin hipótesis y criterio de éxito no hay aprendizaje.
- **Hallazgos sin seguimiento.** El informe se entrega, se celebra la sesión y la brecha sigue abierta. Sin ticket, dueño y fecha, el hallazgo se pierde.
- **Probar solo lo que ya se detecta.** Un ejercicio cómodo confirma lo que se sabe y no descubre nada. Hay que incluir técnicas con visibilidad dudosa.
- **Datos sensibles en el reporte.** Las capturas y exportaciones pueden contener credenciales, datos personales o información de clientes. El informe debe compartirse con etiqueta de manejo y con la información mínima necesaria.
- **Confundir cobertura con seguridad.** Tener una regla escrita no garantiza que funcione ni que alguien la revise. La cobertura debe medirse con ejecución real y revalidación.
- **Automatizar sin control.** Lanzar pruebas atómicas contra producción sin leerlas, sin ventana y sin autorización puede causar indisponibilidad o daño.
- **Convertirlo en una auditoría con culpables.** Si la sesión se usa para señalar al analista que falló, los participantes dejan de reportar brechas y el programa muere.
- **No versionar.** Cambiar una regla sin registrar la versión ni la prueba que la motivó impide entender por qué está escrita así.

## Ética y autorización

Todo lo anterior se apoya en un principio: las pruebas de seguridad solo son legítimas cuando existe autorización verificable del propietario del sistema, dentro de un alcance definido y bajo reglas de enfrentamiento documentadas. NIST SP 800-115 recomienda planificar las pruebas, obtener autorización y documentar hallazgos; en el caso del purple team, esa disciplina se aplica tanto a las técnicas de laboratorio como a las que se ejecuten en entornos corporativos.

Antes de cada ejercicio conviene verificar estos puntos:

- **Autorización escrita.** Firmada por alguien con autoridad sobre los sistemas incluidos, no solo por un colega entusiasta. El alcance debe indicar activos, cuentas, horarios y técnicas permitidas.
- **Minimización de impacto.** Preferir datos de prueba, cuentas señuelo y cargas reversibles. Si una técnica puede borrar información, modificar servicios o agotar recursos, se prueba primero en laboratorio aislado y con mecanismos de recuperación.
- **Protección de datos y personas.** La telemetría puede revelar hábitos de empleados o información personal. Se accede solo a lo necesario, se restringe quién ve los resultados y se define su retención y destrucción.
- **Condiciones de parada.** Deben ser explícitas y conocidas por todos. Si la prueba se sale del alcance o produce un efecto inesperado, se detiene y se escala de inmediato al responsable del sistema.
- **Separación de responsabilidades.** Quien ejecuta no debe ser la única persona que juzga el resultado ni quien aprueba el cierre. En organizaciones maduras, otra persona revisa la evidencia.
- **Escalamiento si algo falla.** Si una prueba revela un compromiso real o provoca un incidente, el proceso purple se detiene y se activa la respuesta a incidentes según el plan de la organización, coordinado con el rol descrito en [CERT y CSIRT](./CERT-Y-CSIRT.md).
- **Divulgación responsable.** Los hallazgos se comparten por los canales internos definidos y no se publican ni se filtran. Si participa un tercero, el contrato debe cubrir confidencialidad, tratamiento de datos y devolución o destrucción de evidencia.

El purple team no es una excusa para relajar controles ni un atajo legal: es una forma disciplinada de usar conocimiento ofensivo para proteger mejor a la organización y a las personas que dependen de ella.

## Criterio de Dominio (Autoevaluación)

1. Explica con tus palabras la diferencia entre un pentest, un ejercicio de Red Team y una sesión purple. ¿En qué caso cada uno aporta más valor?
2. Tu equipo solo tiene un analista SOC y un administrador de sistemas. ¿Cómo podrías montar un purple team mínimo sin crear puestos nuevos y sin concentrar toda la responsabilidad de aprobación en una persona?
3. En un ejercicio de fuerza bruta contra una cuenta señuelo no se generó ninguna alerta, pero los eventos de autenticación fallida sí llegaron al SIEM. ¿En qué categoría de brecha se encuentra y qué pasos concretos siguen?
4. Un ejercicio purple de PowerShell genera alertas correctas, pero el 80 % son falsos positivos del software de administración. ¿Qué métrica usarías para evidenciar el problema y cómo ajustarías la regla sin perder detección?
5. Un proyecto con proveedor externo propone ejecutar pruebas atómicas en producción sin ventana de mantenimiento ni autorización formal. ¿Qué responderías y qué elementos mínimos exigirías antes de continuar?

## Sigue aprendiendo

- [Equipos de seguridad: los juegos de guerra](./TEAMS-Y-HATS.md)
- [Detection Engineering: el ingeniero de trampas](../blue-team/DETECTION-ENGINEERING.md)
- [Threat Hunting: caza de amenazas](../blue-team/THREAT-HUNTING.md)
- [Metodología y ética: el ladrón profesional](../red-team/METODOLOGIA-ETICA.md)
