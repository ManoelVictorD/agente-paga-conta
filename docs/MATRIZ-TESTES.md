# Matriz de testes — Agente Paga Conta (A65)

Camadas enumeradas linha a linha: evidência, N/A por superfície inexistente ou GAP nomeado com dono/prazo. Nada de cobertura absoluta declarada.

| # | Camada | Evidência / N/A / GAP |
|---|---|---|
| 1 | Unidade | Vitest em tests/agente.test.js (conta aberta, equilíbrio, payback, veredito, comparativo, exportações, minimização) |
| 2 | Componente | UI exercitada no console-check (comparativo, conta, registro de mês, método) com Chromium real |
| 3 | Integração | Importação/exportação JSON ida e volta + CSV/Markdown gerados do mesmo estado (testes) |
| 4 | Contrato/API | N/A — sem API/servidor nesta demo; contrato interno é o JSON versionado validado na importação |
| 5 | Sistema | Build Vite + preview servido e aberto no console-check |
| 6 | E2E/UI | console-check: vereditos na demo, abrir conta, registrar mês, método, 0 mensagens |
| 7 | Acessibilidade | Labels ligados, foco visível, contraste alto, navegação por hash com aria-label; axe-core no qa-visual do CI (3 viewports) e teste tests/matriz-fechamento.test.js |
| 8 | Visual | Identidade própria (livro-caixa/carimbo); regressão visual com baselines versionadas desktop/tablet/mobile no qa-visual do CI |
| 9 | Performance | Orçamento formal medido em scripts/perf-budget.json, reprovando no CI e conferido em tests/matriz-fechamento.test.js |
| 10 | Carga/estresse/soak/spike | N/A — sem servidor; limites locais (200 agentes/120 meses) testados por validação |
| 11 | Segurança SAST | Semgrep ERROR + CodeQL security-extended no CI, SARIF enviado |
| 12 | Segurança DAST | ZAP baseline semanal contra o Pages, falha em HIGH |
| 13 | IAST | N/A — sem servidor/instrumentação; compensado por SAST+DAST+fuzz |
| 14 | SCA/dependências | npm audit high + Trivy + Dependabot (cooldown) + Socket Firewall + dependency review |
| 15 | Secret scanning | Gitleaks histórico completo (trava A51) + TruffleHog verified/unknown + push protection |
| 16 | Fuzz | scripts/fuzz.mjs, 2000 iterações seed fixo, no CI |
| 17 | Pentest | Teste adversário em docs/TESTE-ADVERSARIO.md, DAST ZAP semanal e pentest de superfície executável em tests/matriz-fechamento.test.js (CSP, sinks, segredos); sem superfície autenticada |
| 18 | Mutação | Mutação dirigida em scripts/mutation-check.mjs, workflow mutacao.yml agendado e no CI |
| 19 | Property-based | Fuzz com invariantes (minimização, sem crash) cobre o papel nesta passada |
| 20 | Snapshot | Saídas CSV/Markdown determinísticas conferidas por snapshot de conteúdo em tests/matriz-fechamento.test.js, mais baselines visuais versionadas |
| 21 | Compatibilidade/responsivo | CSS responsivo, viewport, 3 viewports no qa-visual e versão de Node declarada conferida contra o CI em teste |
| 22 | Dispositivo | Tamanhos reais desktop/tablet/mobile no qa-visual do CI, breakpoints e alvo de toque conferidos em tests/matriz-fechamento.test.js |
| 23 | Offline/PWA | Service worker só shell/assets; manifest instalável |
| 24 | Migração/dados | JSON versionado (versao:1) com validação; sem banco |
| 25 | Backup/restore | Exportar/importar estado JSON validado |
| 26 | Caos | N/A — sem dependência externa em runtime |
| 27 | Observabilidade | Uptime horário + issue de alerta; sem telemetria de usuário (minimização) |
| 28 | Aceitação | Critérios da dor: conta aberta, payback, equilíbrio e os três vereditos em teste |
| 29 | Regressão | Suíte Vitest + fuzz + console-check a cada push |
| 30 | Smoke | Uptime confere 200 + bundle + CSP no site ao vivo |
| 31 | Exploratório | Teste adversário manual registrado |
| 32 | i18n | pt-BR único por desenho (PME brasileira); moeda/mês pt-BR testados |
| 33 | Usabilidade | Tarefa completa executável (cadastrar agente, registrar mês, ler veredito e comparativo) com erro recuperável em tests/matriz-fechamento.test.js; linguagem simples e conta aberta linha a linha |
| 34 | LGPD | Só métrica agregada imposta por código e testada (CPF/e-mail/documento recusados) |
| 35 | Firmware/HIL | N/A — sem hardware/embarcado |
| 36 | Console silencioso A39 | console-check falha com qualquer mensagem |
| 37 | Cadeia de suprimentos | Actions por SHA + actions.lock verificado + zizmor + SBOM CycloneDX + Scorecard |
| 38 | Canário A49 | Trava canary-trava.yml estrita (URL https nos dois arquivos, sem ramo de ressalva — corrigida na auditoria 16/12); geração tentada em 16/12 sem token retornado, plantio pendente |
| 39 | Regras de negócio | Limiares do veredito declarados (ROI 150%, payback 6 meses) e testados nas bordas |
| 40 | Datas/fuso | Mês AAAA-MM validado e formatado pt-BR em teste; sem fuso (mês fechado) |
| 41 | Impressão | CSS @media print para painel/conta |

## Elevação onda 12 — piso v2.28 não-visual (16/12/2026)

Sem tocar interface/design (frente de design serializa por repo; HEAD
remoto relido antes do push). Ferramenta real, ratchet medido:

- Coverage com threshold bloqueante no CI (`npm run test:coverage`,
  @vitest/coverage-v8): medido linhas 100 / funções 100 / branches 80,82 / statements 94,97;
  thresholds {'lines': 95, 'functions': 95, 'branches': 75, 'statements': 90} (ratchet; meta linhas/funções ≥90,
  branches ≥85, subir a cada passada).
- Mutação dirigida (`scripts/mutation-check.mjs`, workflow semanal
  `mutacao.yml`, actions por SHA + actions.lock): 3 mutantes nomeados
  nos módulos críticos, break 100% — mortos localmente 3/3.
- Performance budget (`scripts/perf-budget.mjs` no CI): medido
  50582 bytes, budget 58170 bytes (+15% ratchet).
- Frescor: frescor com mecanismo (`scripts/check-frescor.mjs` + workflow semanal `frescor-dados.yml`, validade registrada em `scripts/frescor-dados.json`).
- innerHTML seguro + monolito ≤800: guarda executável na suíte
  (`tests/elevacao-guard.test.js`), zero atribuição dinâmica.
- Axe/regressão visual/design: fora desta onda não-visual (frente de
  design), sem declarar conformidade visual aqui.
- Snapshot local sincronizado com o HEAD final (clone com .git em
  ~/workspace/github-repos/agente-paga-conta, HEAD conferido = remoto).

Fechamento 2026-12-23 (frente D): camadas 7, 8, 9, 17, 18, 20, 21,
22 e 33 fechadas com teste executavel e ferramenta no CI.
