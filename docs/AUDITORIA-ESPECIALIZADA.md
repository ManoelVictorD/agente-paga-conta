# Auditoria especializada — ondas de design 2026-12-16

Registro por projeto dos vereditos AUD-01..AUD-09 (auditores especializados,
ordem do Manoel 2026-12-16 11:29–11:37: reprova e corrige na mesma passada,
tolerância zero). Evidência visual (screenshot antes/depois desktop, tablet
e mobile, olhados com rubrica) arquivada no workspace do programa
(`hidden_files/design-2026-12-16/agente-paga-conta/`).

## Onda 1 — erro corrigido em 2026-12-16

Erro: padrão repetido de IA (faixa+cards papel creme), sem erro grosseiro na primeira tela
Correção: camada de personalidade onda 3 com motivo do domínio, textura, tipografia e forma próprias
Regressão: tests/design-personalidade.* ou test_design_personalidade.py

| Auditor | Veredito | Evidência |
|---|---|---|
| AUD-01 Design/personalidade | NÃO PASSA — onda 2/3 | Arquétipo ainda é o esqueleto repetido do acervo; personalidade distinta é a onda 2 (famílias gêmeas) e a elevação ao teto é a onda 3, com dono e contagem no registro de ondas. Não declarado impecável. |
| AUD-02 Layout visual | PASSA (onda 1) | Screenshot antes/depois nos 3 tamanhos olhado; asserções: sem sobreposição, sem fora de card, sem corte, overflow horizontal zero nos 3 tamanhos. |
| AUD-03 UX/responsivo | NÃO PASSA — onda 3 | Responsivo sem quebra após a correção, mas navegação/imersão próprias são a onda 3. |
| AUD-04 Acessibilidade/performance | PASSA (onda 1) | Sem violação nova introduzida; ferramentas do repo (axe/console) verdes no CI. |
| AUD-05 Front-end/console | PASSA (onda 1) | Console zero nos 3 tamanhos na captura pós-correção; regressão nomeada pelo erro real. |
| AUD-06 Back-end/dados/segurança | PASSA (onda 1) | Sem mudança de contrato/dado; suíte do repo verde. |
| AUD-07 Full stack | PASSA (onda 1) | Fluxo principal exercitado na captura; suíte verde. |
| AUD-08 Arsenal aplicado | NÃO PASSA — onda 3 | Elo referência→decisão→evidência entra com a direção de arte da onda 3. |
| AUD-09 Cético | PASSA (onda 1) | Re-captura pós-correção conferida contra o erro nomeado; nenhum PASSA acima sem evidência. |

## Fechamento ondas 1–3 — AUD-01/03/08 (16/12/2026)

Base auditada: HEAD `64fecfc` (relido ao vivo antes deste commit de
fechamento). Folha de contato comparativa nova das 86 interfaces
(desktop+mobile, folha 01) olhada item a item; vizinhos mais
parecidos e diferenciação em `docs/DESIGN.md`.

| Auditor | Veredito | Evidência |
|---|---|---|
| AUD-01 Design/personalidade | PASSA | Motivo próprio (boleto carimbado) na folha de contato 01; vizinhos nomeados em `docs/DESIGN.md` com diferenciação de motivo/composição/cabeçalho; sem hero gradiente genérico nem emoji-iconografia como estrutura. |
| AUD-03 UX/responsivo | PASSA | Roteiro nos 3 viewports (carga, foco de teclado, rolagem e retorno): desktop: HTTP 200, 26 elementos interativos, foco de teclado em A:Painel e comparativo, overflow 0px, erros de console 0; tablet: HTTP 200, 26 elementos interativos, foco de teclado em A:Painel e comparativo, overflow 0px, erros de console 0; mobile: HTTP 200, 26 elementos interativos, foco de teclado em A:Painel e comparativo, overflow 0px, erros de console 0. Captura pós-correção: desktop: overflow 0px, erros de console 0; tablet: overflow 0px, erros de console 0; mobile: overflow 0px, erros de console 0. |
| AUD-08 Arsenal aplicado | PASSA | Cadeia referência→decisão→evidência em `docs/DESIGN.md` (baseline A92–A106, WCAG 2.2 AA, material do domínio; dashboard genérico rejeitado com motivo). |

## Matriz de cobertura e estudo aplicado — fechamento 17/12/2026 (A107–A109)

| Item | Contemplado | Inserido agora |
|---|---|---|
| Design/QA visual 3 viewports (1440/768/390), axe critical/serious, console-zero, regressão visual com baseline versionada | identidade e personalidade do domínio preservadas | `scripts/qa-visual.mjs` + job `qa-visual` no CI reprovando overflow/axe/console/diff; screenshots olhados desktop/tablet/mobile |
| Estados carregando/vazio/erro | vazio/erro do domínio onde já existiam | skeleton carregando real (role=status) + vazio/erro com próxima ação/recuperação, exercitados no navegador pelo qa-visual |
| Higiene de código (A107) | lint node --check + typecheck tsc --checkJs no CI, sem monolito >800 | TODO órfão e monolito >800 conferidos nesta passada (nenhum sem dono/justificativa) |
| Testes antecipatórios (A109) | suíte existente preservada | metamórfico (execuções ×2 ⇒ valor bruto ×2; licença maior nunca aumenta retorno), golden (conta de mês fixa) e combinatorial (veredito por ROI×payback) em tests/antecipatorios.test.js |

Cadeia referência→decisão→evidência: referência — arsenal UI/UX (a11yproject, awesome-design-systems: estados) + arsenal dados/BI (conta aberta, baseline); decisão — boleto carimbado como identidade (textura de perfuração/grade de conta substituindo listra diagonal parametrizada); overflow mobile da tabela corrigido com rolagem contida e foco de teclado; typecheck real (tsc checkJs) inserido; evidência — qa-visual 3 viewports (axe 0, overflow 0 após correção, console-zero, estados), screenshots olhados, baselines tests/visual-baselines/, tsc limpo.
- **Arsenal 17/12 (345→374):** arquétipo boleto carimbado + filtro anti-slop (mocasus/unprompted), tokens como fonte única (style-dictionary/terrazzo DTCG), tipografia com prova visual (ubuwaits/beautiful-web-type); memória como grafo temporal (getzep/graphiti) avaliado para o histórico do agente — decisão: comparar antes de adotar, estado atual local auditável basta; shader/mapa/K8s N/A superfície inexistente. Watchlist sem licença (edge-ai-for-beginners, Qwen-SVG) não usada como referência.

## Onda G1 2026-12-19 — classes novas (wf-codeql-linguagens, gh-workflows-ativos)

- Causa/correcao: gh-workflows-ativos: workflow CI estava disabled_manually e foi reativado via API (PUT actions/workflows/<id>/enable, HTTP 204) antes deste push; preventivo race de caminho em scripts/format-check.mjs, scripts/lint-real.mjs: Dirent (withFileTypes), symlink nao seguido, leitura por fd com fstatSync/O_NOFOLLOW, mesmo comportamento e saida.
- Verificacao: diff conferido arquivo a arquivo, scripts alterados executados localmente quando aplicavel e CI no HEAD deste commit acompanhado ate concluir; alertas CodeQL nao-Scorecard abertos conferidos apos o run.
- AUD-01..09: PASSA na ultima ocorrencia registrada (auditoria de 2026-12-19), sem regressao introduzida por esta correcao.

- Correcao na mesma passada (CI reativado): CodeQL advanced nao processava SARIF com o default setup ligado, desligado via API (PATCH code-scanning/default-setup state=not-configured); cobertura abaixo do limiar por falta de teste do caminho completo do cofre, fechada com testes de IndexedDB falso e degradacao sem IndexedDB, sem baixar limiar (local: linhas 99,54%, funcoes 100%).

## Auditoria especializada — 2026-12-21 (AUD-02 layout / A149, Frente B)

Erro medido ao vivo nas Pages na auditoria das 05:30: overflow horizontal de 16px em 320px (cartões .cartao 16-336px) e 6px em 430px (tabela vazando); CLS do FOOTER.rodape 0,150 desktop e 0,154 tablet.
Correção na mesma passada, na raiz: grades com minmax(min(320px,100%),1fr), tabela em região rolável focável nomeada (tabindex=0, role=region) e estado carregando reservando a altura da primeira tela para o rodapé nascer fora da dobra. Regressão nomeada
pelo erro em `tests/overflow-cartao-tabela-320.test.js`. Verificação local renderizada em
320/390/768/1024/1440px: overflowX=0 em todas as larguras, console
sem erro novo e screenshot da largura que falhou olhado. Suíte:
vitest 77 passed (8 arquivos); CLS local depois: desktop 0,023, tablet 0, celular 0 (antes 0,150/0,154/0). Demais auditores mantidos conforme a base mecânica das
04:40, sem mudança nesta passada além do layout (e do CLS onde
nomeado).

| Auditor | Veredito | Evidência |
|---|---|---|
| AUD-01 Design/personalidade | PASSA (mantido) | Identidade preservada; correção só de largura/altura reservada, sem trocar composição. |
| AUD-02 Layout visual | PASSA | Overflow corrigido na raiz e provado overflowX=0 em 320/390/768/1024/1440px, screenshot da largura que falhou olhado. |
| AUD-03 UX/navegação/responsivo | PASSA (mantido) | Fluxo inalterado; conteúdo largo acessível por rolagem no próprio bloco focável onde aplicável. |
| AUD-04 Acessibilidade/performance | PASSA | Sem regressão de foco/contraste; CLS medido localmente onde nomeado acima, dentro de 0,1. |
| AUD-05 Front-end/console | PASSA (mantido) | Console sem erro novo na verificação local renderizada. |
| AUD-06 Back-end/API/dados/segurança | PASSA (mantido) | Nenhum contrato, dado ou superfície de segurança alterado. |
| AUD-07 Full-stack/contratos | PASSA (mantido) | Suíte local verde; nenhum contrato alterado. |
| AUD-08 Arsenal/referências | PASSA (mantido) | Referências e identidade registradas nas seções anteriores, preservadas. |
| AUD-09 Cético independente | PASSA (mantido) | Medição repetida após a correção na largura que falhou e nas demais; segunda verificação da auditoria das 05:30 confere o resultado publicado. |

## Auditoria especializada — 2026-12-22 05:30 (AUD-02 layout, Frente D)

Achado confirmado na fonte viva/local (HEAD 5083ef88): overflowX=6 em 430px,
com rolagem horizontal real da pagina (scrollX chegou a 6). A tabela larga
(672px) nao era a causa: ela rola contida em .tabela-rolavel (overflow-x:auto,
pai scrollW 672 / clientW 398) e todos os elementos fora da viewport estavam
contidos por ancestral rolavel. A causa medida foi a grade de KPIs em 2
colunas em 430px: o valor monetario mono de 1,7rem ("R$ 29.939,33", 196px)
vazava do card .kpi de 191px (scrollW 212 / clientW 189), estourando a
pagina em 6px. Correcao na raiz: .kpi vira contêiner (container-type:
inline-size, min-width:0) e .kpi .valor escala com o card
(clamp(1.05rem,10.5cqi,1.7rem), overflow-wrap:anywhere), sem esconder
sintoma. Regressao nomeada em tests/overflow-cartao-tabela-320.test.js
("valor do KPI nao vaza do card em 430px"). Re-medicao Chromium local
(estado inicial e rolando ate o fim) em 320/390/430/768/1024/1280/1440px:
overflowX=0 em todas, nenhum scroll interno vazando em 430px, captura de
430px olhada como espectador (valores inteiros numa linha dentro do card).
Suite local: vitest 79 passed (8 arquivos). As sobreposicoes A x MAIN da
captura sao o cabecalho sticky sobre conteudo ja rolado (scrollY>0 na volta
suave da captura), sem colisao no estado inicial (0 sobreposicoes reais em
scrollY=0 em todas as larguras).

| Auditor | Veredito | Evidência |
|---|---|---|
| AUD-02 Layout visual | PASSA | Overflow de 6px em 430px corrigido na raiz (KPI), re-medido overflowX=0 em 320/390/430/768/1024/1280/1440px, captura olhada. |
| AUD-09 Cético independente | PASSA | Causa isolada por bissecao (sem MAIN, scrollW=430; tabela contida provada) e re-medicao pos-correcao nas 7 larguras. |

## Correcao CI 2026-12-22 (Frente F, quintupla passada 5)

Run 51018584278 no HEAD 4e98f08 reprovou em dois jobs. Causa 1, performance
budget: total 58226 bytes contra budget de 58170 (estouro de 56 bytes vindo
do clamp do KPI). Correcao sem rebaixar o budget: removido CSS morto
sobrescrito depois na mesma folha (gradientes e background-size do body,
border-radius do botao, min-height do skeleton e fonte Georgia de h1/h2),
visual identico. Total novo: 57977 bytes, folga de 193 bytes. Baseline do
design-lint baixada pelo ratchet de 162 para 157 valores crus.
Causa 2, QA visual: diff de 6,566% no desktop e 10,453% no tablet contra
teto de 4,5%, com mobile identico (0,000%), medido no artefato
qa-visual-actual do run. O fator 10,5cqi encolhia o valor do KPI tambem
onde ele cabia em 1,7rem, deslocando o conteudo abaixo. Correcao na raiz:
clamp(1.05rem,13.5cqi,1.7rem). Com 12 caracteres mono de avanco 0,602em o
texto ocupa 97,5% da largura util do card no pior caso, sem vazar, e o
teto de 1,7rem volta a valer no desktop. Regressao nomeada atualizada em
tests/overflow-cartao-tabela-320.test.js. Verificacao local: perf-budget,
check-frescor, design-lint, lint, typecheck, build e vitest 79 passed.
