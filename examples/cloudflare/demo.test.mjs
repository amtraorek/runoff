import test from 'node:test';
import assert from 'node:assert/strict';
import { makeMiddleware } from './_middleware.js';
import { summarizeDays } from './admin-logs.js';

test('la middleware registra solo el día UTC y entrega la respuesta', async () => {
  const events = [];
  const middleware = makeMiddleware(
    async (day) => { events.push(day); },
    () => new Date('2000-01-02T03:04:05Z'),
  );
  const response = await middleware({ next: async () => new Response('RUNOFF') });
  assert.equal(await response.text(), 'RUNOFF');
  assert.deepEqual(events, ['2000-01-02']);
});

test('la consulta agrupa, filtra y ordena sin exponer eventos individuales', () => {
  const events = ['2000-01-03', '2000-01-02', '2000-01-03', '2000-01-06'];
  assert.deepEqual(summarizeDays(events, { from: '2000-01-02', to: '2000-01-03' }), {
    total: 3,
    byDay: { '2000-01-02': 1, '2000-01-03': 2 },
  });
});

test('un intervalo sin peticiones devuelve un resumen vacío', () => {
  assert.deepEqual(summarizeDays(['2000-01-02'], { from: '2000-01-03' }), {
    total: 0,
    byDay: {},
  });
});
