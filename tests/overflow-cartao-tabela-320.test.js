// Regressao AUD-02 21/12/2026: cartoes 16-336px em 320px (grade com
// minimo fixo de 320px) e tabela larga vazando em 320/430px.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const css = readFileSync('src/styles.css', 'utf8');
const main = readFileSync('src/main.js', 'utf8');

describe('AUD-02 regressao: overflow cartao e tabela', () => {
  it('grade nunca passa do conteiner', () => {
    expect(css).toContain('minmax(min(320px,100%),1fr)');
    expect(css).not.toContain('minmax(320px,1fr)');
  });
  it('tabela rola em regiao focavel nomeada', () => {
    expect(css).toContain('.tabela-rolavel{overflow-x:auto');
    expect(main).toContain("el('div', 'tabela-rolavel')");
    expect(main).toContain("regiaoTabela.setAttribute('role', 'region')");
  });
});

describe('AUD-04 regressao: CLS do rodape no carregamento', () => {
  it('estado carregando reserva a altura da primeira tela', () => {
    expect(css).toContain('main#app[aria-busy="true"]{min-height:calc(100svh - 8rem)}');
  });
});

// Regressao AUD-02 22/12/2026: em 430px a grade de KPIs vira 2 colunas e o
// valor monetario mono de 1,7rem ("R$ 29.939,33", 196px) vazava do card de
// 191px, gerando rolagem horizontal da pagina de 6px (scrollX=6 medido).
// A tabela larga nao era a causa: ela rola contida em .tabela-rolavel.
describe('AUD-02 regressao 22/12: valor do KPI nao vaza do card em 430px', () => {
  it('card KPI e contêiner e o valor escala com a largura do card', () => {
    expect(css).toContain('container-type:inline-size');
    expect(css).toContain('clamp(1.05rem,10.5cqi,1.7rem)');
    expect(css).toContain('overflow-wrap:anywhere');
    expect(css).not.toContain('font:700 1.7rem/1.2');
  });
});
