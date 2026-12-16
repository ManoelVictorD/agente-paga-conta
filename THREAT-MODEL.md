# Threat model — Agente Paga Conta

## 1. O que é / superfície

Demo SaaS estática (Vite + JS puro) de medição de retorno por agente de IA para PMEs: baseline, execuções, horas liberadas, custo de revisão, licença, retorno, payback e veredito escalar/manter/cortar. Sem servidor, sem conta real, sem API nesta versão; estado em `localStorage`. Superfícies: página pública (Pages), importação de JSON colado pelo usuário, exportações (CSV/Markdown/JSON) e a cadeia de suprimentos (npm + GitHub Actions).

## 2. Ativos e minimização (LGPD)

O ativo sensível seria o conteúdo que o agente processa (conversa de cliente) e a estrutura de custos da PME — por isso o desenho **não coleta** conteúdo, nome de cliente, CPF, e-mail nem telefone: só métrica agregada (contagens, minutos, valores). `textoSeguro` recusa CPF/e-mail/documento longo em nome/processo/equipe; importação revalida e descarta campos desconhecidos; exportação só emite campos conhecidos. Risco residual: o operador pode escrever texto identificável no nome do processo — mitigado por aviso na UI, rodapé e relatório; não há como impedir texto livre sem coletar mais dado. Custo/hora e licença são dado comercial da própria PME, guardado só no aparelho dela.

## 3. Ameaças e controles

- **XSS via nome/importação:** UI só com `textContent`/`createElement` (sem `innerHTML` com dado), CSP via meta sem `unsafe-inline`, frame-buster (Pages não permite header; `frame-ancestors` fora da meta — A39), Semgrep + CodeQL security-extended no CI.
- **Injeção em exportação:** CSV com escape de aspas e prefixo anti-fórmula (`= + - @`); Markdown só com texto normalizado.
- **Dado inconsistente/hostil:** funções puras totais (null/lixo → recusa ou padrão), fuzzing de 2000 iterações no CI, limites de tamanho/contagem (200 agentes, 120 meses/agente, valores com teto).
- **Conta inflada (baseline falsa):** o veredito é tão honesto quanto a baseline declarada — limiares declarados no código, conta aberta linha a linha e limites honestos na UI/README; o painel mede, não audita a saída do agente.
- **Segredo vazado:** Gitleaks (histórico completo, trava A51) + TruffleHog verified/unknown + secret scanning com push protection + pre-commit. Nenhum segredo no repo; canário nunca é credencial.
- **Cadeia de suprimentos:** Actions pinadas por SHA + `actions.lock` (workflows **e** dependencies), Dependabot com cooldown de 7 dias, `npm audit --audit-level=high`, Trivy, Socket Firewall, dependency review, SBOM CycloneDX, zizmor, Scorecard.
- **Site ao vivo:** ZAP DAST semanal (falha em HIGH), uptime horário com issue de alerta, console silencioso verificado com Chromium real (A39).
- **Canary token (A49):** geração tentada em 16/12/2026 pela rota web do canarytokens.org (POST /generate, tipo web) — a tentativa não retornou token no ambiente (aprovação/retorno travado). Ressalva registrada; plantar na próxima passada em que a rota responder (URL tipo web no README + THREAT-MODEL, nunca credencial, nunca acessada por nós). A trava `canary-trava.yml` falha se este registro sumir.

## 4. Cobertura por catálogo (A57–A64)

- **A57 catálogo de ameaças:** superfície mapeada acima; categorias sem superfície (auth, banco/RLS, API, upload, pagamento, firmware) são N/A por inexistência, não por improbabilidade.
- **A58 ASVS:** nível alvo L1 para demo estática sem autenticação; controles de validação, codificação de saída e configuração verificados por teste/fuzz/SAST.
- **A59 LLM/agente:** o produto **mede** agentes de terceiros, mas não executa modelo, prompt nem ferramenta — sem superfície de prompt injection própria; o risco do agente medido entra como custo de revisão declarado.
- **A60 KEV/ameaça nova:** Dependabot + auditoria bloqueante + varredura diária do programa; dependência com HIGH/CRITICAL reprova o CI.
- **A61 SLSA/proveniência:** SBOM CycloneDX por build de CI; Actions pinadas por SHA com lockfile verificado; sem artefato de release binário (N/A reprodutibilidade de binário).
- **A62 superfícies:** web pública, importação local, exportações e CI cobertas; mobile/desktop nativo e IoT inexistentes.
- **A63 humano:** operador é o risco residual (baseline inflada, texto identificável, arquivo exportado compartilhado) — avisos na UI, conta aberta e minimização por código; nenhum dado sensível é pedido.
- **A64 resposta exercitada:** plano em `docs/INCIDENT-RESPONSE.md`; teste adversário registrado em `docs/TESTE-ADVERSARIO.md`.

## 5. Limites honestos

Sem servidor não há como revogar acesso, sincronizar equipes entre aparelhos nem provar quem alterou a baseline — evolução multi-tenant documentada exige autenticação, autorização por equipe, trilha de auditoria e a mesma agregação (nunca conteúdo). Retorno calculado é decisão gerencial, não garantia financeira.
