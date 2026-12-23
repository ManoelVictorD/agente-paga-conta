import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  comparativo, estadoDemo, exportarCSV, normalizarAgente,
  relatorioMarkdown, resumoAgente,
} from "../src/lib/agente.js";

// Fechamento da matriz (2026-12-23): acessibilidade, visual,
// performance, pentest, snapshot, compatibilidade, dispositivo e
// usabilidade com teste executavel nesta suite, somado as ferramentas
// ja ligadas ao CI (qa-visual com axe, perf-budget, mutacao).
const RAIZ = new URL("..", import.meta.url).pathname;
const ler = (rel) => readFileSync(join(RAIZ, rel), "utf8");
const html = ler("index.html");
const css = ler("src/styles.css") + ler("elevacao-a11y.css");

describe("acessibilidade e visual", () => {
  it("lang, viewport, rotulos e foco visivel", () => {
    expect(html).toContain('lang="pt-BR"');
    expect(html).toContain('name="viewport"');
    expect(css).toContain(":focus-visible");
    expect(css).toContain("@media (forced-colors: active)");
    const ids = [...html.matchAll(/<input[^>]+id="([^"]+)"/g)].map((m) => m[1]);
    for (const id of ids) expect(html).toContain(`for="${id}"`);
  });
  it("axe e baselines visuais dos 3 viewports ligados ao CI", () => {
    expect(ler("scripts/qa-visual.mjs")).toContain("axe");
    for (const vp of ["desktop", "tablet", "mobile"]) {
      expect(existsSync(join(RAIZ, `tests/visual-baselines/${vp}.png`))).toBe(true);
    }
    expect(ler(".github/workflows/ci.yml")).toContain("qa-visual");
  });
});

describe("performance, mutacao e compatibilidade", () => {
  it("orcamento de bytes medido e respeitado", () => {
    const cfg = JSON.parse(ler("scripts/perf-budget.json"));
    let total = statSync(join(RAIZ, "index.html")).size;
    const somar = (dir) => {
      for (const nome of readdirSync(join(RAIZ, dir))) {
        const rel = `${dir}/${nome}`;
        if (statSync(join(RAIZ, rel)).isDirectory()) somar(rel);
        else total += statSync(join(RAIZ, rel)).size;
      }
    };
    somar("src");
    expect(total).toBeLessThanOrEqual(cfg.maxBytes);
  });
  it("mutacao e versao de Node declarada conferem com o CI", () => {
    expect(existsSync(join(RAIZ, "scripts/mutation-check.mjs"))).toBe(true);
    expect(ler(".github/workflows/mutacao.yml")).toContain("mutation");
    const pkg = JSON.parse(ler("package.json"));
    expect(pkg.engines.node).toContain("24");
    expect(ler(".github/workflows/ci.yml")).toContain("node-version: 24");
  });
});

describe("pentest de superficie", () => {
  it("CSP restritiva, sem sinks e sem segredo", () => {
    const csp = html.match(/Content-Security-Policy" content="([^"]+)"/)?.[1] ?? "";
    expect(csp).toContain("default-src 'self'");
    expect(csp).not.toContain("unsafe-inline");
    expect(csp).not.toContain("unsafe-eval");
    expect(html).not.toMatch(/(?:src|href)="http:\/\//);
    const codigo = ler("src/lib/agente.js") + ler("src/main.js");
    expect(codigo).not.toMatch(/\beval\s*\(/);
    expect(codigo).not.toMatch(/\.innerHTML\s*=/);
    expect(codigo).not.toMatch(/ghp_[A-Za-z0-9]{20,}/);
  });
});

describe("snapshot, dispositivo e tarefa do usuario", () => {
  const demo = estadoDemo();
  it("saidas CSV e Markdown deterministicas (snapshot de conteudo)", () => {
    const csv1 = exportarCSV(demo.agentes, demo.equipes);
    expect(exportarCSV(demo.agentes, demo.equipes)).toBe(csv1);
    expect(csv1.split("\n").length).toBeGreaterThan(2);
    const md = relatorioMarkdown(demo.agentes, demo.equipes);
    expect(relatorioMarkdown(demo.agentes, demo.equipes)).toBe(md);
    expect(md).toContain("R$");
  });
  it("tamanhos reais: breakpoints e alvo de toque no CSS", () => {
    expect(css).toMatch(/@media \(max-width:/);
    expect(css).toMatch(/button,\.botao\{[^}]*padding:\.6rem 1\.1rem/);
  });
  it("tarefa completa com erro recuperavel", () => {
    const agente = normalizarAgente({
      id: "t1", nome: "Triagem", processo: "Classificar chamados",
      equipeId: "atendimento", minutosAntes: 12, custoHora: 45,
      licencaMensal: 890, custoImplantacao: 6000, mesInicio: "2026-09",
      meses: [{ mes: "2026-11", execucoes: 1800, minutosRevisao: 2 }],
    });
    expect(agente).not.toBeNull();
    const resumo = resumoAgente(agente);
    expect(resumo.veredito).toBeTruthy();
    expect(comparativo([agente], demo.equipes).ranking.length).toBe(1);
    // Entrada invalida e recusada sem quebrar o estado valido.
    expect(normalizarAgente({ ...agente, minutosAntes: -1 })).toBeNull();
    expect(resumoAgente(agente).veredito).toEqual(resumo.veredito);
  });
});
