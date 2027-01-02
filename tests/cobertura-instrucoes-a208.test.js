// Cobertura de instrucoes (ESP-14, ISTQB CTFL v4.0, baseline A208).
// Inventario das instrucoes exercitadas, modulo src/lib/agente.js:
// vereditoDe: retorno sem dados, retorno cortar, roi nulo virando zero,
// payback nulo aceito, payback dentro do limiar, payback acima do
// limiar, roi acima do limiar escalando e retorno positivo mantendo.
// execucoesEquilibrio: agente invalido, revisao invalida, margem zero
// ou negativa, licenca zero e teto inteiro das execucoes de equilibrio.
// Nivel aceito declarado: toda instrucao das duas decisoes ao menos uma
// vez. Instrucao nunca exercitada nas duas: nenhuma. Cem por cento aqui
// nao prova correcao, so que cada instrucao rodou.
import { describe, it, expect } from 'vitest';
import { execucoesEquilibrio, vereditoDe } from '../src/lib/agente.js';

const agente = {
  nome: 'Triagem', processo: 'fila de chamados', equipeId: 'operacao',
  minutosAntes: 30, custoHora: 60, licencaMensal: 300,
  custoImplantacao: 0, mesInicio: '2026-12', meses: [],
};

describe('cobertura de instrucoes das decisoes de retorno', () => {
  it('vereditoDe executa cada retorno', () => {
    expect(vereditoDe(null, null).codigo).toBe('sem-dados');
    expect(vereditoDe({ retorno: 0, roiPct: 0 }, 1).codigo).toBe('cortar');
    expect(vereditoDe({ retorno: -10, roiPct: null }, null).codigo).toBe('cortar');
    expect(vereditoDe({ retorno: 900, roiPct: 200 }, null).codigo).toBe('escalar');
    expect(vereditoDe({ retorno: 900, roiPct: 200 }, 6).codigo).toBe('escalar');
    expect(vereditoDe({ retorno: 900, roiPct: 200 }, 7).codigo).toBe('manter');
    expect(vereditoDe({ retorno: 10, roiPct: null }, 1).codigo).toBe('manter');
    expect(vereditoDe({ retorno: 10, roiPct: 149 }, 1).codigo).toBe('manter');
  });
  it('execucoesEquilibrio executa cada retorno', () => {
    expect(execucoesEquilibrio(null, 5)).toBeNull();
    expect(execucoesEquilibrio(agente, 'abc')).toBeNull();
    expect(execucoesEquilibrio(agente, 30)).toBeNull();
    expect(execucoesEquilibrio(agente, 45)).toBeNull();
    expect(execucoesEquilibrio({ ...agente, licencaMensal: 0 }, 5)).toBe(0);
    expect(execucoesEquilibrio(agente, 5)).toBe(12);
  });
});
