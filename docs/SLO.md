# SLO e recuperação — Agente Paga Conta

- **Objetivo:** demonstração/serviço disponível e íntegro; orçamento
  de erro mensal de 1% das verificações de uptime (quando há uptime).
- **Detecção:** workflow de uptime/console do CI; falha abre alerta e
  só fecha com recuperação verificada, nunca por silêncio.
- **Recuperação:** rollback pela release anterior (docs/ROLLBACK.md);
  dado local do usuário não é tocado pela recuperação.
- **Revisão:** SLO e orçamento revistos a cada rotação de especialistas.

## Critério de chamado humano (2026-12-26)

A conta que este produto faz é local, no navegador de quem usa; por
isso, chamar uma pessoa só faz sentido quando a página publicada cai
ou passa a mostrar veredito errado de forma reproduzível, com impacto
em quem está decidindo se o agente se paga e uma ação concreta
esperando (rollback ou correção do cálculo). Falha isolada do uptime
horário, recuperação automática na verificação seguinte ou divergência
de captura visual entram na issue e aguardam prioridade pelo
orçamento de erro. Sem urgência, sem ação e sem impacto visível ao
mesmo tempo, não há chamado: há registro.
