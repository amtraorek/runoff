// Adaptador de ejemplo: registra un día UTC, sin IP ni otros metadatos del visitante.
// El adaptador de almacenamiento se inyecta. No hay un binding de producción.
export function makeMiddleware(appendDay, clock = () => new Date()) {
  return async function onRequest({ next }) {
    const day = clock().toISOString().slice(0, 10);
    await appendDay(day);
    return next();
  };
}
