import { describe, it, expect } from 'vitest';
import { cifrarComChave, decifrarComChave, ehCifrado } from '../src/lib/cofre.js';

describe('cofre local (ESP-13)', () => {
  it('cifra e decifra com AES-GCM; texto claro não vaza no salvo', async () => {
    const chave = await crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
    const salvo = await cifrarComChave(chave, '{"nome":"Empresa Secreta"}');
    expect(ehCifrado(salvo)).toBe(true);
    expect(salvo).not.toContain('Empresa Secreta');
    expect(await decifrarComChave(chave, salvo)).toBe('{"nome":"Empresa Secreta"}');
    expect(ehCifrado('{"nome":"x"}')).toBe(false);
  });
});

// Cobertura do caminho completo (onda G1 2026-12-19): o CI reativado
// mostrou que chaveDoAparelho/cifrarTexto/decifrarTexto nao tinham teste
// e derrubavam a cobertura abaixo do limiar. IndexedDB falso minimo,
// fiel ao contrato usado (open/upgrade/transaction/get/put/oncomplete).
function indexedDBFalso({ erroAoAbrir = false, erroNoGet = false, erroNaTx = false } = {}) {
  const guardado = new Map();
  return {
    guardado,
    open() {
      const req = {};
      queueMicrotask(() => {
        if (erroAoAbrir) { req.error = new Error('abrir falhou'); req.onerror(); return; }
        req.result = {
          createObjectStore() {},
          transaction() {
            const tx = {};
            tx.objectStore = () => ({
              get(chave) {
                const get = {};
                queueMicrotask(() => {
                  if (erroNoGet) { get.error = new Error('get falhou'); get.onerror(); return; }
                  get.result = guardado.get(chave);
                  get.onsuccess();
                });
                return get;
              },
              put(valor, chave) {
                guardado.set(chave, valor);
                queueMicrotask(() => {
                  if (erroNaTx) { tx.error = new Error('tx falhou'); tx.onerror(); return; }
                  tx.oncomplete();
                });
              },
            });
            return tx;
          },
        };
        if (req.onupgradeneeded) req.onupgradeneeded();
        req.onsuccess();
      });
      return req;
    },
  };
}

describe('cofre local: caminho completo e degradacao', () => {
  it('sem IndexedDB devolve o texto (nunca perde o estado) e decifrar devolve null', async () => {
    const { cifrarTexto, decifrarTexto } = await import('../src/lib/cofre.js');
    delete globalThis.indexedDB;
    expect(await cifrarTexto('{"a":1}', 'db-teste')).toBe('{"a":1}');
    expect(await decifrarTexto('{"__cofre":1,"iv":"AA==","ct":"AA=="}', 'db-teste')).toBeNull();
    expect(await decifrarTexto('texto claro', 'db-teste')).toBeNull();
    expect(ehCifrado('lixo')).toBe(false);
    expect(ehCifrado('null')).toBe(false);
    expect(ehCifrado('{"__cofre":1}')).toBe(false);
    expect(ehCifrado('{"__cofre":1,"iv":"x","ct":"y"}')).toBe(true);
  });

  it('com IndexedDB gera a chave uma vez, cifra e decifra reusando a mesma chave', async () => {
    const { cifrarTexto, decifrarTexto } = await import('../src/lib/cofre.js');
    const falso = indexedDBFalso();
    globalThis.indexedDB = falso;
    try {
      const salvo = await cifrarTexto('{"nome":"Empresa Secreta"}', 'db-teste');
      expect(ehCifrado(salvo)).toBe(true);
      expect(salvo).not.toContain('Empresa Secreta');
      expect(falso.guardado.has('principal')).toBe(true);
      expect(await decifrarTexto(salvo, 'db-teste')).toBe('{"nome":"Empresa Secreta"}');
      const salvo2 = await cifrarTexto('outro', 'db-teste');
      expect(await decifrarTexto(salvo2, 'db-teste')).toBe('outro');
    } finally { delete globalThis.indexedDB; }
  });

  it('erro ao abrir, no get ou na transacao degrada sem perder o texto', async () => {
    const { cifrarTexto, decifrarTexto } = await import('../src/lib/cofre.js');
    for (const opcoes of [{ erroAoAbrir: true }, { erroNoGet: true }, { erroNaTx: true }]) {
      globalThis.indexedDB = indexedDBFalso(opcoes);
      try {
        expect(await cifrarTexto('{"a":1}', 'db-teste')).toBe('{"a":1}');
        expect(await decifrarTexto('{"__cofre":1,"iv":"AA==","ct":"AA=="}', 'db-teste')).toBeNull();
      } finally { delete globalThis.indexedDB; }
    }
  });
});
