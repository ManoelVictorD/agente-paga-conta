// Testes antecipatórios (A109): metamórfico, golden e combinatorial
// sobre a conta aberta do agente — relações para qualquer entrada.
import { describe, expect, it } from 'vitest';
import { contaDoMes, simularMes, vereditoDe } from '../src/lib/agente.js';

const agente = {
  nome: 'Triagem', processo: 'Classificar chamados', equipeId: 'atendimento',
  minutosAntes: 12, custoHora: 45, licencaMensal: 890, custoImplantacao: 0,
  mesInicio: '2026-11', meses: [],
};

describe('antecipatório metamórfico: relações da conta', () => {
  it('dobrar execuções dobra o valor bruto liberado', () => {
    const a = simularMes(agente, { execucoes: 100, minutosRevisao: 2 });
    const b = simularMes(agente, { execucoes: 200, minutosRevisao: 2 });
    expect(b.valorBruto).toBeCloseTo(a.valorBruto * 2, 2);
  });
  it('licença maior nunca aumenta o retorno', () => {
    const a = simularMes(agente, { execucoes: 100, minutosRevisao: 2, licencaMensal: 500 });
    const b = simularMes(agente, { execucoes: 100, minutosRevisao: 2, licencaMensal: 1500 });
    expect(b.retorno).toBeLessThan(a.retorno);
  });
  it('revisão igual à baseline zera as horas liberadas', () => {
    const a = simularMes(agente, { execucoes: 100, minutosRevisao: 12 });
    expect(a.horasLiberadas).toBe(0);
  });
});

describe('antecipatório golden: conta de mês fixa', () => {
  it('100 execuções, baseline 12min, revisão 2min, R$45/h, licença R$890', () => {
    const c = contaDoMes(agente, { mes: '2026-11', execucoes: 100, minutosRevisao: 2 });
    expect(c.valorBruto).toBe(900);
    expect(c.custoRevisao).toBe(150);
    expect(c.retorno).toBe(-140);
  });
});

describe('antecipatório combinatorial: veredito ROI × payback', () => {
  it('retorno não-positivo é sempre cortar, qualquer payback', () => {
    for (const payback of [0, 1, 6, 24, null]) {
      expect(vereditoDe({ retorno: 0, roiPct: 0 }, payback).codigo).toBe('cortar');
      expect(vereditoDe({ retorno: -10, roiPct: -5 }, payback).codigo).toBe('cortar');
    }
  });
});
