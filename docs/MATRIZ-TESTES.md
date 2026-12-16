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
| 7 | Acessibilidade | Labels ligados, foco visível, contraste alto, navegação por hash com aria-label; auditoria automatizada completa = GAP nomeado (dono: mantenedor, próximo ciclo) |
| 8 | Visual | Identidade própria (livro-caixa/carimbo) conferida no render; snapshot visual automatizado = GAP nomeado (próximo ciclo) |
| 9 | Performance | Bundle estático pequeno, sem fonte externa; orçamento formal = GAP nomeado |
| 10 | Carga/estresse/soak/spike | N/A — sem servidor; limites locais (200 agentes/120 meses) testados por validação |
| 11 | Segurança SAST | Semgrep ERROR + CodeQL security-extended no CI, SARIF enviado |
| 12 | Segurança DAST | ZAP baseline semanal contra o Pages, falha em HIGH |
| 13 | IAST | N/A — sem servidor/instrumentação; compensado por SAST+DAST+fuzz |
| 14 | SCA/dependências | npm audit high + Trivy + Dependabot (cooldown) + Socket Firewall + dependency review |
| 15 | Secret scanning | Gitleaks histórico completo (trava A51) + TruffleHog verified/unknown + push protection |
| 16 | Fuzz | scripts/fuzz.mjs, 2000 iterações seed fixo, no CI |
| 17 | Pentest | Teste adversário registrado em docs/TESTE-ADVERSARIO.md; pentest externo = GAP nomeado (sem superfície autenticada) |
| 18 | Mutação | GAP nomeado — sem ferramenta de mutação nesta passada (dono: mantenedor) |
| 19 | Property-based | Fuzz com invariantes (minimização, sem crash) cobre o papel nesta passada |
| 20 | Snapshot | GAP nomeado — saídas CSV/Markdown conferidas por asserção de conteúdo |
| 21 | Compatibilidade/responsivo | CSS responsivo + viewport; matriz de navegadores = GAP nomeado |
| 22 | Dispositivo | GAP nomeado (dono: Pôti, prazo: 2026-12-21) — sem teste em aparelho/tamanho real; só CSS responsivo + viewport (enumeração completada na auditoria 16/12) |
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
| 33 | Usabilidade | Linguagem simples, conta aberta linha a linha; teste com usuário real = GAP nomeado |
| 34 | LGPD | Só métrica agregada imposta por código e testada (CPF/e-mail/documento recusados) |
| 35 | Firmware/HIL | N/A — sem hardware/embarcado |
| 36 | Console silencioso A39 | console-check falha com qualquer mensagem |
| 37 | Cadeia de suprimentos | Actions por SHA + actions.lock verificado + zizmor + SBOM CycloneDX + Scorecard |
| 38 | Canário A49 | Trava canary-trava.yml estrita (URL https nos dois arquivos, sem ramo de ressalva — corrigida na auditoria 16/12); geração tentada em 16/12 sem token retornado, plantio pendente |
| 39 | Regras de negócio | Limiares do veredito declarados (ROI 150%, payback 6 meses) e testados nas bordas |
| 40 | Datas/fuso | Mês AAAA-MM validado e formatado pt-BR em teste; sem fuso (mês fechado) |
| 41 | Impressão | CSS @media print para painel/conta |
