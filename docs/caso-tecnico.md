# RUNOFF · Del aula al tráfico real

Cloudflare Pages despliega la demo automáticamente desde la rama `main` del repositorio privado. Una Pages Function registra las peticiones en Workers KV, y otra función permite consultar y agrupar esa actividad. La contraseña del acceso de administración se configura como secreto en Cloudflare, no en el código.

```text
GitHub (main) → Cloudflare Pages → demo RUNOFF
                        ↓
               Pages Function → Workers KV
                                     ↓
                              consulta protegida
```

## Lo que observé

En seis días registré más de 600 peticiones, sin contar las mías. Son peticiones HTTP, no visitas únicas. Entre ellas había ráfagas que solicitaban archivos de configuración en varias rutas. Una petición a una ruta no demuestra que el archivo existiera ni que se hubiera expuesto.

### Vinculación con Workers KV

![Vinculación de Pages Functions con el espacio de nombres de Workers KV](../assets/07-vinculacion-pages-workers-kv.jpg)

La vinculación `IP_LOGS` conecta la función de Pages con el almacén de peticiones en Workers KV.

### Registros en Workers KV

![Panel de Cloudflare Workers KV con claves e IP ocultas](../assets/03-cloudflare-kv.png)

### Una ráfaga de peticiones

![Extracto de peticiones a rutas de configuración, sin IP](../assets/04-patron-peticiones.png)

[Publicación con el caso original](https://www.linkedin.com/feed/update/urn:li:activity:7512772980796612608/)

## Tráfico HTTP en Cloudflare

Del 17 al 19 de noviembre de 2026 (GMT+1), Cloudflare mostró 30 solicitudes HTTP estimadas para `runoff.pages.dev`. Es una medición de otro periodo y no forma parte del recuento de más de 600 peticiones de octubre.

![Gráfica de tráfico HTTP de RUNOFF en Cloudflare, del 17 al 19 de noviembre](../assets/06-trafico-http-cloudflare.jpg)

## Ejemplos reproducibles

Los archivos de `examples/cloudflare/` muestran la instrumentación y la consulta con un almacén ficticio. No consultan Cloudflare ni usan el código, los registros o las credenciales de producción.

Desde la raíz, ejecuta `node --test examples/cloudflare/demo.test.mjs`.
