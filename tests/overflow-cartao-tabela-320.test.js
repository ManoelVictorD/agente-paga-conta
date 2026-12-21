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
