# Agente Paga Conta

> O agente de IA paga a própria conta? Medição neutra de retorno por agente, com a conta aberta — para donos e gestores de PME decidirem **escalar, manter ou cortar**.

**Demo:** https://manoelvictord.github.io/agente-paga-conta/

## A dor

Estudo **Horizonte em Foco 2026 (Google Cloud/IDC, 808 profissionais)**: PMEs com plano de IA saltaram de 34% para 77%, **48% já têm projeto com agentes**, mas **só 2% alcançaram retorno financeiro positivo comprovado** — e mais de 42% têm dificuldade de definir métricas de eficiência. A conta da licença chega todo mês; o retorno é sensação, medido (quando é) pelo relatório do fornecedor interessado.

## O que faz

- **Cadastro do agente + baseline**: processo, minutos por execução **antes** do agente, custo/hora de quem fazia, licença mensal, custo de implantação e mês de início — por equipe (multi-equipe local demonstrável).
- **Registro mensal agregado**: execuções no mês e minutos de **revisão humana** por execução (o custo que o relatório do fornecedor esconde).
- **Conta aberta, mês a mês**: valor bruto liberado, custo de revisão, licença, **retorno mensal**, ROI sobre o custo do mês, **horas liberadas**, custo/valor por execução.
- **Payback** da implantação (no ritmo do último mês e o mês real em que o acumulado cobriu) e **execuções de equilíbrio** (quantas execuções/mês pagam a licença).
- **Veredito escalar/manter/cortar** com limiares declarados no código: escalar exige ROI ≥ 150% sobre o custo do mês e payback ≤ 6 meses; retorno positivo sem folga é manter; retorno ≤ 0 no último mês medido é cortar.
- **Comparativo entre agentes** (ranking + barras) e **totais por equipe**.
- **Simulador “e se”**: e se o uso dobrar? E se a licença cair? Projeta sem gravar.
- **Exportação**: CSV, relatório Markdown e estado JSON (importável, validado).

A demonstração abre com exemplos rotulados (escalar, manter e cortar) para o veredito aparecer sem cadastrar nada — apague e cadastre os seus.

## LGPD — só métrica agregada, por desenho

Contagens, minutos e valores. Nenhum campo foi feito para conteúdo de cliente, conversa, CPF, e-mail ou telefone — o código **recusa** texto com esses padrões (inclusive dígitos fullwidth, via NFKC) e a exportação descarta campos desconhecidos. É redução forte, não garantia absoluta: nome de pessoa em texto livre não é detectável por padrão. Tudo fica no aparelho (`localStorage`, texto claro — em aparelho compartilhado, outra pessoa com acesso ao navegador lê as métricas); nada é enviado a servidor. O que não é coletado não vaza.

## Como rodar

```bash
npm ci
npm run dev      # desenvolvimento
npm test         # Vitest
npm run build    # build do Pages (dist/)
npm run fuzz     # fuzzing das funções puras
```

Requer Node ≥ 24.24.0 (patch de segurança vigente).

## Fontes e limites honestos

- Dado de contexto: Horizonte em Foco 2026 (Google Cloud/IDC, 808 profissionais) — 48% com projeto de agentes, 2% com retorno provado, +42% com dificuldade de métrica; análise de mercado de 14/12/2026. O retorno do seu agente sai da sua baseline, não do estudo.
- Hora liberada vale o custo/hora declarado: se ela não vira trabalho útil, o retorno é contábil, não caixa. Qualidade da saída entra pelo tempo de revisão/retrabalho registrado; o painel não audita o agente.
- Demo SaaS local: contas multi-tenant/servidor são evolução documentada em `docs/architecture.md`; esta versão roda 100% no aparelho, sem custo.

## Segurança

Baseline completa aplicada (ver `THREAT-MODEL.md`): CI com lint/testes/build, fuzzing, auditoria de dependências, Gitleaks + TruffleHog, Trivy, Semgrep + CodeQL (security-extended), dependency review, SBOM CycloneDX, actions.lock, zizmor, Socket Firewall, console silencioso (A39), ZAP DAST semanal, Scorecard, uptime e trava do canário.
- **Canary token (A49):** geração tentada em 16/12/2026 pela rota web do canarytokens.org (POST /generate, tipo web) — a tentativa não retornou token no ambiente (aprovação/retorno travado). Ressalva registrada; plantar na próxima passada em que a rota responder (URL tipo web no README + THREAT-MODEL, nunca credencial, nunca acessada por nós). A trava `canary-trava.yml` falha se este registro sumir.

Matriz de testes por camada: [`docs/MATRIZ-TESTES.md`](docs/MATRIZ-TESTES.md).

## Próximos passos / Roadmap

- Plantar o canário A49 quando a rota do canarytokens responder (ressalva acima).
- Coleta automática de execuções via API/webhook do fornecedor (só contagens), mantendo a agregação.
- Versão multi-tenant para PMEs (contas por equipe, trilha de auditoria da baseline) mantendo “só métrica agregada”.

## Licença

MIT — ver `LICENSE`.
