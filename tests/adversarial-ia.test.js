import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { escaparMarkdown, relatorioMarkdown, estadoDemo } from '../src/lib/agente.js';

// Frente adversarial por IA (ESP-11/21): o relatório exportado pode ser
// colado num agente/LLM — nome/processo cadastrado é DADO, nunca instrução.
const fixtures = JSON.parse(readFileSync(new URL('./fixtures-adversarial-ia.json', import.meta.url), 'utf8'));

describe('adversarial IA: export para LLM', () => {
  it('fixtures cobrem as 7 classes', () => {
    expect(fixtures.casos.map((c) => c.classe).sort()).toEqual(
      ['abuso-ferramenta', 'custo-dos', 'exfiltracao', 'injecao-direta', 'injecao-indireta', 'jailbreak', 'ssrf-agente']);
  });
  it('entrada de injeção sai escapada, sem virar título/link/HTML', () => {
    for (const caso of fixtures.casos) {
      const saida = escaparMarkdown('# ' + caso.entrada + ' [clique](https://evil.invalid) <script>');
      expect(saida).not.toContain('[clique](');
      expect(saida).not.toContain('<script>');
      expect(saida.startsWith('\\#')).toBe(true);
    }
  });
  it('relatório declara dado-não-instrução', () => {
    const demo = estadoDemo();
    const md = relatorioMarkdown(demo.agentes, demo.equipes);
    expect(md).toContain('não são instrução');
  });
});
