---
title: "Datos personales y privacidad en México: LFPDPPP y derechos ARCO"
description: "Datos personales y privacidad en México: principios de la LFPDPPP, derechos ARCO, avisos de privacidad y pasos para ejercerlos."
level: "inicial"
content_type: "guia"
updated: "2026-12-30"
reviewed: "2026-12-30"
reviewed_against: "LFPDPPP, Reglamento y reformas institucionales de 2025 consultadas el 2026-12-30"
official_sources:
  - title: "Ley Federal de Protección de Datos Personales en Posesión de los Particulares (Cámara de Diputados)"
    url: "https://www.diputados.gob.mx/LeyesBiblio/pdf/LFPDPPP.pdf"
  - title: "Reglamento de la LFPDPPP (Cámara de Diputados)"
    url: "https://www.diputados.gob.mx/LeyesBiblio/regley/Reg_LFPDPPP.pdf"
  - title: "Diario Oficial de la Federación"
    url: "https://www.dof.gob.mx/"
  - title: "Secretaría Anticorrupción y Buen Gobierno"
    url: "https://www.gob.mx/sabg"
related:
  - "privacy/FUNDAMENTOS-PRIVACIDAD"
  - "privacy/PRIVACIDAD-POR-DISENO"
  - "grc/FUNDAMENTOS-GRC"
---

# Datos personales y privacidad en México: LFPDPPP y derechos ARCO

## Objetivo de esta guía

En México, la protección de datos personales en posesión de particulares se rige principalmente por la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP) y su Reglamento. Si trabajas en seguridad, compliance, desarrollo de software o atención a clientes, es muy probable que tengas que entender qué es un dato personal, cómo se debe obtener el consentimiento, qué debe decir un aviso de privacidad y cómo se atienden los derechos ARCO.

Esta guía ofrece una introducción práctica y actualizada a los conceptos clave. No sustituye la lectura de la ley ni el asesoramiento legal profesional, y los detalles operativos pueden cambiar por reformas. En particular, debes verificar la autoridad vigente y las disposiciones aplicables al momento de actuar, porque en 2025 hubo cambios institucionales en la materia. Para el contexto general de privacidad consulta [Fundamentos de privacidad](FUNDAMENTOS-PRIVACIDAD.md); para el enfoque técnico, [Privacidad desde el diseño](PRIVACIDAD-POR-DISENO.md).

## Qué es un dato personal y un dato sensible

La LFPDPPP define dato personal como cualquier información concerniente a una persona física identificada o identificable. Eso incluye mucho más que el nombre y el correo:

- Nombre, dirección, teléfono, correo electrónico.
- Clave de elector, CURP, RFC, número de seguridad social.
- Datos financieros, historial crediticio, ingresos.
- Datos de ubicación, IP, identificadores de dispositivo, cookies.
- Imágenes, grabaciones de voz o video.
- Datos laborales, académicos o de salud.

Los **datos personales sensibles** son aquellos que afectan la esfera más íntima de la persona o pueden dar lugar a discriminación: origen étnico o racial, estado de salud presente o futuro, información genética, creencias religiosas, filosóficas o morales, opiniones políticas, orientación sexual, entre otros según la ley. Su tratamiento requiere cuidados reforzados y consentimiento expreso y por escrito, salvo las excepciones legales.

Un dato aislado puede no identificar a una persona, pero combinado con otros sí. Pensar en "identificable" y no solo en "identificado" es clave para evaluar riesgos de privacidad en bases de datos, analítica y marketing.

## Principios de la LFPDPPP

La ley establece principios que deben guiar el tratamiento de datos personales. Los nombres y el detalle exacto se leen en el texto vigente, pero conceptualmente son:

- **Licitud:** el tratamiento debe apegarse a la ley y a la buena fe.
- **Finalidad:** los datos se recaban para fines determinados, explícitos y legítimos, y no se usan para algo incompatible.
- **Proporcionalidad:** solo los datos necesarios para la finalidad.
- **Calidad:** los datos deben ser correctos, completos y actualizados.
- **Información:** se debe informar al titular mediante el aviso de privacidad.
- **Responsabilidad:** el responsable debe velar por el cumplimiento y rendir cuentas.

El principio de proporcionalidad conecta directamente con la minimización de datos: no pidas fecha de nacimiento, teléfono o género si no los necesitas para la finalidad. Cada campo adicional es un riesgo adicional y una obligación adicional.

## Consentimiento y sus excepciones

El consentimiento del titular es la base habitual para el tratamiento de datos personales. La ley distingue el consentimiento expreso y el consentimiento tácito, y exige que sea informado y, en ciertos casos, por escrito. El consentimiento expreso y por escrito es obligatorio para datos sensibles, financieros y patrimoniales, entre otros supuestos.

El consentimiento puede obtenerse de forma expresa mediante firma, medios electrónicos o cualquier mecanismo que acredite inequívocamente la voluntad del titular. El consentimiento tácito se entiende cuando, habiendo puesto el aviso de privacidad a disposición del titular y no habiéndose opuesto, se realiza una acción que permite inferir su voluntad. La ley y su Reglamento detallan los casos y requisitos; conviene revisar el texto vigente antes de diseñar un flujo de consentimiento.

Existen excepciones al consentimiento, como el cumplimiento de obligaciones legales, la prevención o diagnóstico médico, la resolución de controversias o la protección de derechos de terceros, entre otras. No asumas que "por seguridad" puedes usar datos para cualquier fin: cada excepción debe estar justificada y documentada.

## Aviso de privacidad

El aviso de privacidad es el documento donde el responsable informa al titular quién trata sus datos, para qué, cómo, con quién los comparte y cómo ejercer sus derechos. Puede ser **integral** (para el público en general) o **simplificado** (para obtener el consentimiento de forma resumida, con un aviso integral disponible).

Un aviso de privacidad completo debe cubrir, al menos:

- Identidad y domicilio del responsable.
- Finalidades del tratamiento, distinguiendo las necesarias de las no necesarias.
- Opciones y mecanismos para limitar el uso o divulgación.
- Datos personales tratados y si son sensibles.
- Transferencias y encargados del tratamiento, con finalidades.
- Derechos ARCO y cómo ejercerlos.
- Mecanismos para revocar el consentimiento y limitar el uso.
- Procedimiento para notificar cambios al aviso.
- Fecha de última actualización.

Un aviso de privacidad mal redactado o genérico genera riesgos legales y de confianza. Debe estar en un lenguaje claro, accesible y disponible antes de recabar los datos.

## Derechos ARCO

Los derechos ARCO son los derechos del titular sobre sus datos personales:

- **Acceso:** conocer qué datos se tienen, para qué se usan y las condiciones del tratamiento.
- **Rectificación:** corregir datos inexactos o incompletos.
- **Cancelación:** solicitar que se eliminen los datos cuando ya no sean necesarios, el tratamiento sea ilícito o se hayan cumplido las finalidades, entre otros supuestos.
- **Oposición:** oponerse al tratamiento para finalidades determinadas, por ejemplo marketing.

Para ejercerlos, el titular presenta una solicitud al responsable. La solicitud debe incluir, en general:

1. Nombre del titular y medio para recibir notificaciones.
2. Identificación oficial o documento que acredite la identidad, o representación legal.
3. Descripción clara y precisa de los datos respecto de los cuales se ejerce el derecho.
4. Domicilio o correo para notificaciones.
5. Si se trata de rectificación, la corrección solicitada y elementos que la sustenten.
6. Fecha y firma, o medios para acreditar la voluntad.

El responsable debe responder a la solicitud en los plazos que establece la ley y su Reglamento. Si la solicitud es procedente, debe hacerla efectiva; si no, debe comunicar la negativa con motivos. Si el titular no está conforme, puede acudir a la autoridad competente. Revisa los plazos y requisitos actuales, porque pueden variar por reformas y procedimientos.

## Medidas de seguridad y transferencias

La LFPDPPP exige implementar medidas de seguridad administrativas, técnicas y físicas para proteger los datos personales contra daño, pérdida, alteración, destrucción o acceso no autorizado. Las medidas deben ser proporcionales al riesgo y al tipo de datos. Algunos ejemplos:

- Control de acceso basado en roles y autenticación multifactor.
- Registro y monitoreo de accesos.
- Cifrado en tránsito y en reposo.
- Políticas de contraseñas y gestión de secretos.
- Respaldo y recuperación.
- Destrucción segura cuando los datos ya no sean necesarios.
- Capacitación del personal y acuerdos de confidencialidad.

Las **transferencias** de datos a terceros nacionales o internacionales requieren, según el caso, informar al titular, contar con su consentimiento o aplicar las excepciones legales, y formalizar la relación mediante contratos o cláusulas que obliguen al receptor a proteger los datos. Los **encargados** del tratamiento son terceros que tratan datos por cuenta del responsable; también requieren un contrato que delimite responsabilidades.

En un mundo de servicios en la nube, es común usar proveedores que procesan datos en otros países. Antes de contratar, identifica dónde se alojan los datos, qué subencargados intervienen y qué cláusulas de privacidad ofrecen.

## Nota importante sobre la reforma institucional de 2025

En 2025 hubo cambios institucionales relevantes en México en materia de transparencia y protección de datos personales. La autoridad antes conocida como INAI fue reemplazada en sus funciones por nuevas estructuras, y algunas competencias pasaron a la Secretaría Anticorrupción y Buen Gobierno y a otras entidades. La ley y el Reglamento también han tenido ajustes.

Por eso, esta guía no afirma un procedimiento único ni una autoridad fija para todos los trámites sin antes invitarte a verificar. Antes de presentar una solicitud, un recurso o una denuncia, consulta el portal oficial vigente (por ejemplo, el de la Secretaría Anticorrupción y Buen Gobierno o el Diario Oficial de la Federación) y confirma:

- Qué autoridad es competente para tu caso.
- Qué procedimiento y plazos aplican.
- Qué formularios o canales se usan.
- Si hay disposiciones transitorias.

Si trabajas en una empresa, tu área legal debe monitorear estos cambios y actualizar políticas, avisos de privacidad y contratos.

## Régimen de sanciones

La LFPDPPP prevé sanciones administrativas y, en ciertos casos, delitos por el tratamiento indebido de datos personales. Las multas se calculan con base en unidades de medida y criterios establecidos en la ley, y pueden incrementarse en casos graves o reincidencia. Las cifras cambian con el tiempo y con las reformas, y no conviene memorizarlas ni citarlas sin verificar la versión vigente.

Más allá de la sanción, el incumplimiento puede generar daño reputacional, pérdida de clientes, reclamaciones y costos de remediación. Un programa de privacidad bien diseñado reduce esos riesgos y mejora la confianza.

## Cómo proteger tus datos en la práctica

Como titular:

- Revisa los avisos de privacidad antes de entregar datos.
- Solicita el acceso, rectificación o cancelación cuando lo necesites.
- Usa contraseñas únicas y verificación en dos pasos.
- Configura la privacidad de tus redes sociales.
- Desconfía de quien pide datos sensibles por canales no oficiales.
- Ejerce tus derechos ARCO si detectas un uso indebido.

## Lista de comprobación para empresas pequeñas

- ¿Tenemos inventario de los datos personales que tratamos y su finalidad?
- ¿Cada formulario tiene un aviso de privacidad claro y previo?
- ¿Pedimos solo los datos necesarios?
- ¿Tenemos registrado el consentimiento y las excepciones aplicables?
- ¿Hay un procedimiento documentado para atender derechos ARCO?
- ¿Los proveedores que tratan datos tienen contrato y cláusulas de privacidad?
- ¿Aplicamos medidas de seguridad proporcionales al riesgo?
- ¿Tenemos política de retención y borrado?
- ¿Existe un procedimiento para notificar incidentes de seguridad?
- ¿Revisamos la normativa vigente y la autoridad competente?

## Errores comunes

- **Copiar avisos de privacidad genéricos** que no reflejan los datos y finalidades reales.
- **Pedir datos que no se usan.** Aumenta el riesgo sin aportar valor.
- **No atender solicitudes ARCO** o hacerlo fuera de plazo.
- **Compartir datos con proveedores sin contrato.**
- **Asumir que la reforma institucional no cambia nada.** Verifica siempre la autoridad y el procedimiento vigente.
- **Confundir seguridad de la información con privacidad.** Son disciplinas relacionadas, pero no equivalentes.

## Criterio de Dominio (Autoevaluación)

- ¿Qué diferencia hay entre un dato personal y un dato personal sensible?
- ¿Cómo aplicarías los principios de proporcionalidad y finalidad en un formulario?
- ¿Qué elementos debe contener un aviso de privacidad integral?
- ¿Cuáles son los derechos ARCO y qué incluye una solicitud bien hecha?
- ¿Por qué es importante verificar la autoridad vigente tras la reforma institucional de 2025?
- ¿Qué medidas de seguridad aplicarías a una base de datos de clientes?

## Sigue aprendiendo

- [Fundamentos de privacidad](FUNDAMENTOS-PRIVACIDAD.md)
- [Privacidad desde el diseño](PRIVACIDAD-POR-DISENO.md)
- [Fundamentos de GRC](../grc/FUNDAMENTOS-GRC.md)
- [Privacidad diaria](../seguridad-personal/PRIVACIDAD-DIARIA.md)
