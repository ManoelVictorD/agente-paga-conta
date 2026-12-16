# Arquitetura — Agente Paga Conta

Demo SaaS estática e local: `index.html` + `src/main.js` (UI, só `textContent`) + `src/lib/agente.js` (núcleo puro: normalização com minimização, conta aberta do mês, equilíbrio, payback, veredito com limiares declarados, comparativo por agente/equipe, simulador, CSV/Markdown/JSON) + `src/styles.css` (livro-caixa: papel quadriculado, tinta verde-garrafa, carimbo de veredito — identidade própria). Estado em `localStorage`; service worker cacheia só shell/assets públicos. Sem servidor, sem conta real, sem conteúdo de cliente — por desenho.

Evolução SaaS multi-tenant (documentada, não fingida): contas por PME/equipe com autenticação forte, autorização por equipe, coleta automática de execuções por API/webhook (só contagens), trilha de auditoria da baseline (quem mudou o “antes” e quando) e alertas de veredito — mantendo a agregação: nunca conteúdo de cliente no banco, custo zero na demo pública.
