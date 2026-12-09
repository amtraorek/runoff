# RUNOFF

> Editor web interactivo inspirado en CTSS RUNOFF (MIT, 1964), con vista previa en directo y un caso de análisis de tráfico en Cloudflare.

[![Demo en directo](https://img.shields.io/badge/Demo-RUNOFF-e65300?style=flat)](https://runoff.pages.dev/)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Cloudflare Pages](https://img.shields.io/badge/Cloudflare-Pages-F38020?style=flat&logo=cloudflare&logoColor=white)
![Workers KV](https://img.shields.io/badge/Workers-KV-24292f?style=flat)

**Estado:** demo publicada · Proyecto académico de Lenguajes de Marcas

[**Probar el editor**](https://runoff.pages.dev/) · [Leer el caso técnico](docs/caso-tecnico.md)

![Editor RUNOFF con comandos a la izquierda y el documento renderizado a la derecha](assets/01-demo.jpg)

*Editor y vista previa del documento en directo.*

---

## Descripción

En Lenguajes de Marcas presentamos CTSS RUNOFF. En vez de quedarnos en las diapositivas, montamos una demo para que la clase pudiera escribir comandos de formato y ver qué hacían en el momento. Es una recreación didáctica en el navegador, no un emulador completo de CTSS.

Después del despliegue añadí un registro de peticiones para ver qué tráfico le llegaba al sitio. En seis días registré **más de 600 peticiones HTTP**, sin contar las mías. Entre ellas había ráfagas que solicitaban archivos de configuración en distintas rutas. Esa parte se convirtió en un pequeño caso de observación de tráfico real.

## Índice

- [Funcionalidades](#funcionalidades)
- [Arquitectura](#arquitectura)
- [Del aula al tráfico real](#del-aula-al-tráfico-real)
- [Estructura del repositorio](#estructura-del-repositorio)
- [Créditos](#créditos)

## Funcionalidades

| Función | Qué puedes hacer |
|---|---|
| **Editor y terminal en vivo** | Escribir comandos a la izquierda y ver cómo se transforma el documento a la derecha, sin pulsar «Ejecutar». |
| **Formato de documentos** | Crear títulos, capítulos, secciones, listas, notas y avisos. También puedes centrar texto y marcar saltos de línea o de página. |
| **Comandos abreviados** | Usar, por ejemplo, `.TITLE` o `.TI`, y `.SECTION` o `.SE`. |
| **Manual integrado** | Escribir `help` para consultar la guía de comandos en la propia terminal. |
| **Contador de palabras** | Ver cuántas palabras hay en la entrada mientras escribes. |

<details>
<summary>Ver la captura del manual integrado</summary>

![Guía de comandos RUNOFF en la terminal, con los nombres completos y abreviados](assets/02-manual.jpg)

</details>

## Arquitectura

![Arquitectura de RUNOFF: despliegue desde GitHub, demo en Cloudflare Pages y registro de peticiones en Workers KV](assets/arquitectura-runoff.svg)

[Diagrama editable en draw.io](docs/arquitectura-runoff.drawio)

![Despliegue de producción de RUNOFF en Cloudflare Pages desde la rama main](assets/05-despliegue-cloudflare-pages.jpg)

*Cloudflare Pages despliega automáticamente desde la rama `main`.*

| Capa | Implementación | Qué se incluye aquí |
|---|---|---|
| **Interfaz** | HTML, CSS y JavaScript | El editor interpreta los comandos y genera la vista previa en el navegador. |
| **Despliegue** | Cloudflare Pages conectado a GitHub | La demo se actualiza automáticamente desde `main` del repo de origen. |
| **Registro** | Pages Functions y Workers KV | Un ejemplo separado que registra solo el día UTC en un almacén ficticio. |
| **Consulta** | Función de administración con acceso protegido | Un ejemplo que filtra fechas y devuelve totales diarios con datos ficticios. |

El backend real, la configuración privada y los registros de producción no forman parte de esta copia. Los ejemplos no se conectan a Cloudflare.

## Del aula al tráfico real

| Observación | Cómo la interpreto |
|---|---|
| **Más de 600 peticiones en seis días** | Es un recuento de peticiones, no de personas ni de visitas únicas. |
| **Ráfagas buscando archivos de configuración** | La misma clase de archivo aparecía solicitada en varias rutas. Solicitar una ruta no demuestra que existiera el archivo ni que se hubiera expuesto. |

El [caso técnico](docs/caso-tecnico.md) muestra la vinculación a Workers KV, un extracto del registro y una ráfaga de peticiones. Las IP están ocultas en ambas capturas de registros. El caso también está contado en la [publicación de LinkedIn](https://www.linkedin.com/feed/update/urn:li:activity:7512772980796612608/).

[Ver la captura de tráfico HTTP en Cloudflare](docs/caso-tecnico.md#tr%C3%A1fico-http-en-cloudflare) (17–19 de noviembre de 2026, periodo independiente del caso de octubre).

## Estructura del repositorio

```text
runoff-demo/
├── README.md
├── index.html                      # Editor y vista previa
├── assets/                         # Demo, manual y capturas con IPs ocultas
├── docs/
│   ├── caso-tecnico.md              # Despliegue y observaciones de tráfico
│   └── arquitectura-runoff.drawio  # Diagrama editable
└── examples/cloudflare/
    ├── _middleware.js               # Ejemplo: registra el día UTC
    ├── admin-logs.js                # Ejemplo: filtra y agrupa por día
    ├── demo.test.mjs                # Pruebas con datos ficticios
    └── package.json
```

## Créditos

Proyecto de Lenguajes de Marcas de **Amadou Traore Keita** y **Nadir Fathallah**. Monté la interfaz con ayuda de OpenCode y trabajé en VS Code en el registro y la consulta de peticiones.

---

<div align="center">

Proyecto realizado en octubre de 2026.

**Última actualización:** 09/12/2026

---

### Author

**Amadou Traore Keita**

ASIR Student / SMR Technician · IT Infrastructure · Systems Administration

[![LinkedIn](https://img.shields.io/badge/LinkedIn-amtraorek-0A66C2?style=flat&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/amtraorek/) [![Email](https://img.shields.io/badge/Email-amtraorek-EA4335?style=flat&logo=gmail&logoColor=white)](mailto:amtraorek@gmail.com)

</div>
