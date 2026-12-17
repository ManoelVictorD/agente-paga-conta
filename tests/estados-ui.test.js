// Estados da UI (A95): carregando (skeleton de boot), vazio e erro com
// recuperação — exercitados no navegador real por scripts/qa-visual.mjs
// (job qa-visual no CI); aqui, guarda de regressão da presença dos três.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const qa = JSON.parse(readFileSync(new URL('../scripts/qa-visual.json', import.meta.url), 'utf8'));

describe('estados-ui: carregando, vazio, erro', () => {
  it('carregando: skeleton role=status no HTML inicial, removido ao renderizar', () => {
    expect(html).toContain('data-estado="carregando"');
    expect(html).toContain('role="status"');
    expect(main).toContain('app.replaceChildren()');
    expect(qa.estados.bloquear.length).toBeGreaterThan(0);
  });
  it('vazio: nenhum agente cadastrado com próxima ação', () => {
    expect(main).toContain("vazio.dataset.estado = 'vazio'");
    expect(qa.estados.vazio.esperarTexto).toContain('Nenhum agente');
  });
  it('erro: agente inexistente com recuperação (voltar ao painel)', () => {
    expect(main).toContain("erro.dataset.estado = 'erro'");
    expect(main).toContain('Voltar ao painel');
    expect(qa.estados.erro.esperarTexto).toContain('não existe');
  });
});
