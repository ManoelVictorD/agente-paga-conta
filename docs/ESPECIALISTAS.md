# Especialistas por disciplina — vereditos (A110/F93)

Fechamento total 17/12/2026. Base: HEAD `6bff1cc5ba39b51ea94824591a3744c079517b1a` (relido antes do push
desta passada; o commit desta passada é o HEAD seguinte). Cada
departamento aplicável com veredito e cadeia
referência→decisão→evidência, com método nomeado, critério verificável
e ferramenta real; N/A só por superfície inexistente nomeada. Correção
serializada por um dono por repo; especialistas leem em paralelo.
Divergência resolve-se por evidência/critério da disciplina, nunca média.

| Departamento | Veredito | Referência/método → decisão → evidência/critério |
|---|---|---|
| ESP-01 Produto/requisitos | PASSA | método JTBD/critérios de aceite, dor real (retorno de agente de IA para PME) → escopo preservado, só refinamento → README + suíte verde |
| ESP-02 Arquitetura de software | PASSA | método fronteiras/ADR (arsenal arquitetura) → módulos preservados, QA isolado em scripts/ → docs de arquitetura/DESIGN + build verde |
| ESP-03 UX/UI/design system | PASSA | método design system por tokens + rubrica personalidade/overflow/sobreposição/corte (arsenal UI/UX: awesome-design-systems, a11yproject, lucide) → identidade própria do domínio, estados reais → qa-visual + screenshots do runner olhados 1440/768/390, baselines adotadas do artefato do CI após revisão |
| ESP-04 Front-end | PASSA | método console-zero A39/A96, critério zero mensagens (Playwright page.on console/pageerror/requestfailed) → qa-visual + screenshots do runner olhados 1440/768/390, baselines adotadas do artefato do CI após revisão |
| ESP-05 Back-end/API | N/A — sem back-end/API neste repo (superfície inexistente) | — |
| ESP-06 Dados/BI | PASSA | método qualidade/frescor de dados, critério fonte+data+validade declaradas → UI/docs + testes de dados da suíte |
| ESP-07 Mobile/PWA | PASSA | método PWA (manifest+service worker, offline) → skeleton de boot sem layout shift → qa-visual mobile 390 sem overflow |
| ESP-08 Desktop | N/A — sem app desktop (superfície inexistente) | — |
| ESP-09 IoT/embarcado | N/A — sem firmware/hardware (superfície inexistente) | — |
| ESP-10 Cloud/DevOps/SRE | PASSA | método CI/CD custo zero, actions pinadas por SHA + actions.lock, critério CI verde no HEAD → workflows do repo |
| ESP-11 Segurança ofensiva | PASSA | método abuse cases/adversarial (OWASP), critério suíte adversarial/fuzz verde → CI |
| ESP-12 Segurança defensiva/AppSec | PASSA | método AppSec OWASP ASVS (SAST/DAST/SCA/secret-scan/canário A49), critério workflows de segurança verdes → CI do HEAD |
| ESP-13 Privacidade/LGPD/governança IA | PASSA | método LGPD minimização/base legal (ANPD), critério nenhum dado pessoal novo coletado → THREAT-MODEL/README |
| ESP-14 QA/testes | PASSA | método matriz 51 camadas + antecipatórios A109 (metamórfico/golden/combinatorial), critério suíte verde local e no CI |
| ESP-15 Performance | PASSA | método performance budget medido (bytes/load, ratchet), critério dentro do teto → CI |
| ESP-16 Acessibilidade | PASSA | método WCAG 2.1 AA (a11yproject/W3C), ferramenta axe-core, critério zero critical/serious nos 3 viewports → qa-visual + screenshots do runner olhados 1440/768/390, baselines adotadas do artefato do CI após revisão |
| ESP-17 Código limpo/higiene | PASSA | método A107 (lint/format/type reais, TODO com dono, sem monolito >800), critério CI verde + conferência nesta passada |
| ESP-18 Documentação/DX | PASSA | método DX/onboarding (README, exemplos), critério matriz de cobertura A108 registrada → docs/AUDITORIA-ESPECIALIZADA.md |
| ESP-19 Release/supply chain | PASSA | método supply chain (pinning exato, lockfile, SBOM/Scorecard), critério deps novas justificadas e fixadas → CI |
| ESP-20 Observabilidade/incidente | PASSA | método SRE observabilidade (uptime, console-zero, runbook), critério workflows ativos → repo |
| ESP-21 Dados/ML/IA | N/A — sem modelo ML/IA executando neste repo (superfície inexistente) | — |

## Elevação aplicada em 2026-12-18 (ESP-01–21 + catálogo de boas práticas)

Aplicado e verificado nesta passada (sem parecer aguardando decisão):
CONTRIBUTING, CODE_OF_CONDUCT, SUPPORT, templates de issue/PR, CODEOWNERS,
ADR 0001, docs/PRODUTO, PRIVACY, SLO/ROLLBACK, release fechada por tag
SemVer com SBOM + atestação (actions por SHA), concurrency nos workflows,
ZAP fail_action, npm ci --ignore-scripts, skip link + foco visível +
movimento reduzido + CSP + lang + safe-area, teclado/lint/format
executáveis, lighthouserc CWV, editorconfig/gitattributes, robots/OG
quando há UI, dicionário de dados quando há dados. Via API: vulnerability
alerts, automated security fixes, private vulnerability reporting, secret
scanning + push protection, code scanning, branch protection
anti-force/delete, topics/homepage/descrição coerentes.
Cofre AES-GCM do estado local (ESP-13) + teste adversarial IA do export para LLM (ESP-11/21).
N/A só por superfície inexistente, registrado no relatório do grupo 3.

## Onda G1 2026-12-19 — classes novas (wf-codeql-linguagens, gh-workflows-ativos)

- Causa/correcao: gh-workflows-ativos: workflow CI estava disabled_manually e foi reativado via API (PUT actions/workflows/<id>/enable, HTTP 204) antes deste push; preventivo race de caminho em scripts/format-check.mjs, scripts/lint-real.mjs: Dirent (withFileTypes), symlink nao seguido, leitura por fd com fstatSync/O_NOFOLLOW, mesmo comportamento e saida.
- Verificacao: diff conferido arquivo a arquivo, scripts alterados executados localmente quando aplicavel e CI no HEAD deste commit acompanhado ate concluir; alertas CodeQL nao-Scorecard abertos conferidos apos o run.
- AUD-01..09: PASSA na ultima ocorrencia registrada (auditoria de 2026-12-19), sem regressao introduzida por esta correcao.

- Correcao na mesma passada (CI reativado): CodeQL advanced nao processava SARIF com o default setup ligado, desligado via API (PATCH code-scanning/default-setup state=not-configured); cobertura abaixo do limiar por falta de teste do caminho completo do cofre, fechada com testes de IndexedDB falso e degradacao sem IndexedDB, sem baixar limiar (local: linhas 99,54%, funcoes 100%).

## ESP-16 Acessibilidade: cores forçadas (2026-12-22)

- Veredito: PASSA. Suporte real a `@media (forced-colors: active)` em
  `elevacao-a11y.css`, folha que a interface já carrega, sem redesenho e sem tocar
  na identidade fora desse modo.
- Critério: borda em `CanvasText`, fundo `Canvas`, link `LinkText`,
  botão `ButtonFace`/`ButtonText`, campo `Field`/`FieldText`, foco
  `:focus-visible` com contorno de 3px em `Highlight`, estado atual e
  selecionado com contorno `Highlight`, desabilitado em `GrayText`,
  selo/status/alerta com borda própria para nenhuma informação depender
  só de cor de fundo, e `canvas`/`svg`/`img` com
  `forced-color-adjust: auto`. Nenhum `forced-color-adjust: none`: a
  paleta escolhida pela pessoa nunca é anulada.
- Gate executável: `tests/forced-colors-esp16.test.js` cobra a media query, o foco visível em
  `Highlight`, as cores do sistema e a ligação da folha na página, na
  suíte de testes que o CI já executa. Remover o bloco reprova o CI.
- Prova de render: Chromium headless local com emulação
  `forced-colors: active` via CDP sobre a página real do repositório,
  com `matchMedia` ativo e estilos computados conferidos; números e
  HEAD final no relatório da passada de 2026-12-22 16:30, frente B.

Operacao: procedimento em [RUNBOOK.md](RUNBOOK.md) (ESP-20, 2026-12-23).

## ESP-17 Código limpo: knip como gate (2026-12-23)

- Veredito: PASSA. Código morto e dependência sem uso viraram gate
  executável: knip 6.57.0 fixado em devDependencies, configuração em
  `knip.json` com as entradas reais do projeto, script `npm run knip` e
  passo próprio no CI (`.github/workflows/ci.yml`) que reprova em
  qualquer achado. Gate rodado localmente com dependências instaladas
  antes do commit.
- Achados da primeira rodada e destino de cada um: 2 dependências apontadas, axe-core e pngjs, carregadas fora de import em scripts/qa-visual.mjs, exceções nomeadas em ignoreDependencies ao lado de k6 (binário externo do teste de carga). 1 export morto, LIMITES em src/lib/agente.js, com uso interno mantido e export removido.
- Exceção nomeada na configuração, quando existe, é só para dependência
  carregada fora de import (leitura do arquivo em `node_modules` ou
  `requireTools`), uso real que o knip não enxerga. Nenhum achado foi
  silenciado sem justificativa e o gate não foi enfraquecido.

## Passada de 2026-12-26, ESP-15 a ESP-21

A pergunta do produto é se o agente de IA paga a própria conta; a
passada conferiu se a página responde isso sem tropeçar no básico.

- ESP-15, imagem responsiva: N/A. Nenhuma imagem de conteúdo entra na
  página; o fundo é gradiente em CSS e os raster são ícones e
  capturas do manifesto. Sem elemento de imagem, não há srcset.
- ESP-16, título por vista: PASSA com correção. Painel, método e
  detalhe do agente são rotas por hash e dividiam o mesmo título;
  renderizar agora atualiza document.title por vista, mantendo o
  título principal na entrada.
- ESP-17, exceção capturada: PASSA com correção. Varredura executada;
  a navegação do QA visual que aborta o script de propósito falhava
  calada e ganhou a justificativa no catch. Os blocos de
  armazenamento já declaravam seguir em memória sem quebrar.
- ESP-18, variáveis de ambiente: PASSA com correção. `.env.example`
  novo registra CHROME_PATH, CHROMIUM_EXECUTABLE e o CI da
  plataforma, únicas leituras do código, todas de script de QA.
- ESP-19, revisão de dependência: PASSA. Job dependency-review no
  ci.yml, só em pull request, SHA completo no actions.lock, corte em
  severidade alta para dependência nova ou atualizada.
- ESP-20, alerta acionável: PASSA com correção. O SLO passou a
  separar issue de chamado: página fora ou veredito errado
  reproduzível, com rollback ou correção nomeados, é o que chama
  uma pessoa.
- ESP-21, esquema de treino e serviço: N/A. O agente aqui é conta
  determinística de custo e receita, sem modelo treinado nem serviço
  de inferência por trás.

## Passada ESP-08 a ESP-14 de 2027-01-02, praticas da A208

Base conferida antes de mexer: HEAD 2234b414838a6890e8ce1ee73c2e297a160050f4. A calculadora de retorno
de agente foi relida na superficie real, do cofre cifrado ao veredito
de escalar, manter ou cortar.

- ESP-08 desktop: N/A nomeado. Nenhum Electron, nenhuma janela
  empacotada e nenhum download iniciado por aplicativo de mesa; a
  entrega e pagina no navegador e o relatorio sai como arquivo que a
  propria pessoa salva.
- ESP-09 IoT: N/A nomeado. Nao ha aparelho, sensor nem firmware
  neste produto; execucao, licenca e hora de revisao sao numeros
  digitados pela PME.
- ESP-10 SRE: PASSA. O modo degradado da pagina publicada entrou em
  `docs/SLO.md`: sem armazenamento ou com dado velho, a conta segue
  com o mes em memoria e o veredito marcado como parcial.
- ESP-11 ofensiva: N/A nomeado. Sem conta, sem senha e sem cookie de
  sessao nao existe identificador para fixar antes da entrada; o
  cofre local guarda texto cifrado, nao sessao.
- ESP-12 AppSec: PASSA. `docs/REUSO-SOFTWARE.md` registra o que foi
  reaproveitado de terceiros, inclusive WebCrypto do navegador para
  AES-GCM em vez de criptografia caseira, com SBOM e Dependabot.
- ESP-13 LGPD: N/A nomeado. Ferramenta local, metrica agregada da
  propria empresa e nenhum dado pessoal de terceiro tratado por
  controlador; a fronteira ficou no `PRIVACY.md`.
- ESP-14 QA: PASSA. `tests/cobertura-instrucoes-a208.test.js`
  exercita cada instrucao de `vereditoDe` e `execucoesEquilibrio`,
  com inventario no cabecalho do teste.
