# Threat model — Agente Paga Conta

## 1. O que é / superfície

Demo SaaS estática (Vite + JS puro) de medição de retorno por agente de IA para PMEs: baseline, execuções, horas liberadas, custo de revisão, licença, retorno, payback e veredito escalar/manter/cortar. Sem servidor, sem conta real, sem API nesta versão; estado em `localStorage`. Superfícies: página pública (Pages), importação de JSON colado pelo usuário, exportações (CSV/Markdown/JSON) e a cadeia de suprimentos (npm + GitHub Actions).

## 2. Ativos e minimização (LGPD)

O ativo sensível seria o conteúdo que o agente processa (conversa de cliente) e a estrutura de custos da PME — por isso o desenho **não coleta** conteúdo, nome de cliente, CPF, e-mail nem telefone: só métrica agregada (contagens, minutos, valores). `textoSeguro` recusa CPF/e-mail/documento longo em nome/processo/equipe; importação revalida e descarta campos desconhecidos; exportação só emite campos conhecidos. Risco residual: o operador pode escrever texto identificável no nome do processo — mitigado por aviso na UI, rodapé e relatório; não há como impedir texto livre sem coletar mais dado. Custo/hora e licença são dado comercial da própria PME, guardado só no aparelho dela.

## 3. Ameaças e controles

- **Canary token (A49) plantado em 16/12/2026:** https://jit4ag3nuawn505d6172guu6p.canarytokens.com/ — tripwire de detecção (web bug, memo conforme o repositório); se alguém acessar, o alerta chega ao e-mail do mantenedor. Nunca acessada por nós; a trava `canary-trava` confere a presença aqui e no README sem acessar a URL.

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

## Canário A49

Canary token (web bug) A49 plantado em 16/12/2026 — tripwire de detecção: https://canarytokens.com/feedback/stuff/9u97o3nn2hh7sso5yg62wyfg0/index.html (URL nunca acessada pela manutenção; o workflow `canary-trava.yml` confere a presença nos dois arquivos e falha se ela sumir em silêncio).
