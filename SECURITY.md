# Segurança — Agente Paga Conta

## Como reportar uma vulnerabilidade

Use o **reporte privado de vulnerabilidades** do GitHub (aba *Security* → *Report a vulnerability*). Se não conseguir, escreva para **victorduarterabelo@gmail.com** com o assunto `[segurança] agente-paga-conta`. Não abra issue pública com detalhe explorável. Prazo de primeira resposta: até 72 horas; correção de falha crítica em até 24 horas após a confirmação.

## O que o projeto faz com dados

Nada sai do aparelho. O estado local guarda só métrica agregada: nome do agente/processo/equipe, baseline (minutos e custo/hora), licença, implantação e, por mês, contagem de execuções e minutos de revisão. Conteúdo de cliente, conversa, CPF, e-mail ou telefone são **recusados pelo código**. Sem servidor, sem conta, sem analytics, sem fonte externa. O service worker cacheia só o shell e assets públicos versionados.

## Controles

CI bloqueante (lint, testes, build, fuzzing, `npm audit --audit-level=high`, Gitleaks com trava A51, TruffleHog verified/unknown, Trivy CRITICAL/HIGH, Semgrep ERROR + SARIF, CodeQL security-extended, dependency review, SBOM, actions.lock, zizmor, Socket Firewall, console silencioso A39, trava do canário A49), Dependabot com cooldown, secret scanning + push protection, branch protection por status checks, ZAP DAST semanal contra o site ao vivo, OSSF Scorecard e monitoramento de uptime. Detalhe e limites em `THREAT-MODEL.md`; resposta a incidente em `docs/INCIDENT-RESPONSE.md`.
