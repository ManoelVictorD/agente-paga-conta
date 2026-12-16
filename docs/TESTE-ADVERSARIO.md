# Teste adversário — Agente Paga Conta (16/12/2026)

Vetores tentados contra o núcleo puro e a UI (automatizados em `tests/` e `scripts/fuzz.mjs`, 2000 iterações com seed fixo):

- Nome/processo com CPF formatado/cru, e-mail e documento/telefone de 11 dígitos → **recusado** (`normalizarAgente` retorna null), inclusive na importação.
- Importação com lixo estrutural, agente de equipe inexistente e campos extras (`conversa`, `cpf`) → recusa ou descarte; exportação nunca contém esses campos.
- Nome começando com `=`, `+`, `-`, `@` → CSV prefixa apóstrofo (anti-fórmula); aspas escapadas.
- Texto com controle/NUL, meses impossíveis (2026-13), valores negativos/absurdos → normalização com teto/recusa, sem crash (fuzz).
- HTML/script no nome → UI usa só `textContent`; CSP sem `unsafe-inline` (console-check com Chromium real, 0 mensagens).
- Mês sem execução, revisão maior que a baseline, licença zero → conta aberta mostra o prejuízo/equilíbrio impossível em vez de esconder (teste).

Resultado: nenhum vetor burlado sem correção nesta passada. Limite: baseline inflada pelo operador não é detectável pelo código — mitigado por conta aberta, limiares declarados e limites honestos.
