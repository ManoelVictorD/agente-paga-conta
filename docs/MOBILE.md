# Mobile/PWA — molde ESP-07

Breakpoint movel testado, safe-area, manifest com icones maskable
distintos, service worker com cache versionado quando PWA, alvo de
toque >= 44px e texto legivel sem zoom forcado.

## ESP-07, baseline A125 (2026-12-20)

Manifest com atalhos de aplicativo (shortcuts) para as tarefas
frequentes reais e capturas de tela (screenshots) larga e estreita
da própria página, geradas da baseline visual versionada do
repositório. share_target: N/A justificado, pois o painel não recebe texto, link ou arquivo compartilhado de outro aplicativo; a entrada de dados é cadastro e importação de JSON feita dentro da própria página.
Criar um manipulador decorativo sem essa superfície não é feito.
