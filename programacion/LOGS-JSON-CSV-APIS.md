---
title: "Analizar logs, JSON, CSV y APIs con Python para ciberseguridad"
level: "inicial"
content_type: "guia"
updated: "2026-12-30"
---

# Analizar logs, JSON, CSV y APIs con Python para ciberseguridad

## Objetivo de esta Guía

aquí vamos a aprender la habilidad número uno de un analista de seguridad defensiva (Blue Team): Leer, filtrar y entender archivos de texto gigantescos de forma automática.

Cuando trabajas en una empresa grande? Un Firewall de nivel empresarial no genera "un par" de alertas al día. Genera **20 millones de líneas de texto diarias** anotando cada paquete de red que entró o salió. Nadie en el mundo lee eso con sus propios ojos. Tu trabajo es escribir un script en Python que lea el archivo, separe la basura de la evidencia real, y te entregue un reporte de 5 líneas con las Direcciones IP de los verdaderos atacantes. A esto se le llama **Parseo (Parsing)**.

**Por qué esto importa:** Sin parseo, estas ciego. Es como tratar de encontrar una aguja en un pajar del tamaño de un edificio, pero sin saber que es una aguja.

---

## 1. Archivos CSV: La Hoja de Excel Fea

un archivo CSV (Comma-Separated Values) es simplemente una tabla de Excel, pero guardada como texto puro donde las columnas están separadas por comas. Es el formato favorito de los firewalls antiguos para exportar sus bitácoras. Es feo, pero funciona.

**Ejemplo de log.csv:**
```text
Fecha,Hora,IP_Origen,Puerto_Destino,Accion
2024-10-12,14:30:21,192.168.1.5,443,Permitido
2024-10-12,14:30:22,8.8.8.8,22,Denegado
2024-10-12,14:30:23,45.2.1.9,22,Denegado
```

### Parseando el CSV con Python
Si quieres saber todas las IPs que fueron "Denegadas", no abres Excel. Usas Python:

```python
import csv # Librería oficial de Python para leer CSVs

# Abrimos el archivo
with open('log.csv', mode='r') as archivo:
 lector = csv.DictReader(archivo)

 print("Las siguientes IPs fueron bloqueadas por intentar entrar:")
 for fila in lector: # Un Bucle FOR para leer fila por fila
 if fila['Accion'] == "Denegado":
 print(fila['IP_Origen'])
```
**Resultado en pantalla:**
`8.8.8.8`
`45.2.1.9`

En menos de 5 líneas de código, Python acaba de hacer el trabajo que a un humano le tomaría tres horas si el archivo tuviera 100,000 líneas.

---

## 2. JSON: El Idioma Universal de Internet

CSV es viejo. Hoy en día, casi todos los sistemas modernos (AWS, Azure, APIs web) se comunican enviándose archivos en formato **JSON** (JavaScript Object Notation).

es lo mejor? Que JSON parece un diccionario de la vida real. Tiene una "Llave" (La palabra) y un "Valor" (La definición). Si entiendes un diccionario, entiendes JSON.

**Ejemplo de un log de AWS en JSON:**
```json
{
 "usuario": "juan.perez",
 "ip_conexion": "187.20.10.5",
 "exito": false,
 "razon": "Contrasena incorrecta"
}
```

En Python, trabajar con JSON es un sueño porque se convierte automáticamente en un **Diccionario** (Otra "caja" de almacenamiento, como las Listas). Si quieres saber la IP del atacante, simplemente le preguntas al diccionario por su llave: `print(log["ip_conexion"])`.

---

## 3. APIs: Hablando con otros Robots (VirusTotal)

una **API (Application Programming Interface)** es un enchufe o un puerto de servicio. Es la forma en que un robot (tu script de Python) le habla a otro robot en internet sin necesidad de interfaces gráficas.

Es como tener un amigo que trabaja en un club exclusivo. En vez de hacer fila y mostrar tu ID, le mandas un mensaje de texto (la API request) y el te deja pasar directo.

### El Caso Práctico: Threat Intelligence
Usando el script de la sección 1, acabas de aislar 500 IPs que fueron "Denegadas" por tu Firewall hoy. El problema es que no sabes si son simples errores de empleados, o si son hackers rusos reales.

La solución es preguntarle a la base de datos de malware más grande del mundo: **VirusTotal**. Pero no vas a entrar a la página web 500 veces. Vas a usar su API y tu librería `requests`.

```python
import requests

# Supongamos que esta IP salió de nuestro archivo CSV
ip_sospechosa = "45.2.1.9"

# La URL mágica de la API de VirusTotal para revisar IPs
url_api = "https://www.virustotal.com/api/v3/ip_addresses/" + ip_sospechosa

# Nuestra contraseña de acceso (API Key) para que VirusTotal nos deje pasar
headers = {
 "x-apikey": "tu_codigo_secreto_aqui12345"
}

# Hacemos la pregunta a internet (usando requests)
respuesta = requests.get(url_api, headers=headers)

# VirusTotal siempre responde en formato JSON (El idioma universal).
# Así que usamos.json para leerlo
datos = respuesta.json()

# Parseamos la respuesta para ver cuántos antivirus mundiales marcaron esta IP como "Maliciosa"
votos_maliciosos = datos['data']['attributes']['last_analysis_stats']['malicious']

print("Esta IP fue marcada como virus por " + str(votos_maliciosos) + " empresas de seguridad.")
```

> **El Ángulo de Ciberseguridad (SOAR):**
> Lo anterior muestra una pieza básica de enriquecimiento que puede integrarse en un flujo SOAR. Las organizaciones combinan automatización con revisión humana, listas de permitidos, manejo de errores y criterios de confianza antes de bloquear; una reputación externa por sí sola no demuestra que una IP sea maliciosa.
>
> **Por qué esto importa:** Esto es literalmente magia digital. Tu script le habla a VirusTotal, VirusTotal le responde, y tu firewall bloquea la IP automáticamente. Todo sin que nadie toque un teclado.

---

## 4. Criterio de Dominio (Autoevaluación)

Revisa si tu mente ya piensa como un Analista de Datos de Seguridad:

1. ¿Cuál es la diferencia visual y de estructura básica entre un archivo CSV (viejo) y un archivo JSON (moderno)?
2. En el script de VirusTotal, ¿para qué sirve la variable secreta llamada `API Key` y qué pasaría si no la enviaras en la petición web?
3. Tienes un archivo JSON gigante de un servidor web. El archivo contiene un diccionario con la llave `"user_agent"` que guarda qué navegador usó el usuario (Ej. Chrome, Firefox). Estás buscando un atacante que usó una herramienta hacker llamada "Nmap". ¿Cómo usarías un bucle `for` y una condicional `if` mentalmente para cazarlo?
4. ¿Por qué es infinitamente más valioso para un analista *Junior* de ciberseguridad aprender a parsear JSONs y CSVs que aprender a desarrollar videojuegos en C++?
