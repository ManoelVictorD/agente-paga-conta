# Reuso de software bem protegido, ESP-12, 2027-01-02

Base: HEAD 2234b414838a6890e8ce1ee73c2e297a160050f4. Pratica PW.4 do SSDF: componente de terceiro so
entra avaliado no contexto de uso, com configuracao segura como
codigo e conformidade conferida ao longo do ciclo de vida.

Reaproveitado e por que e bem protegido: WebCrypto do navegador para
AES-GCM e geracao de chave do cofre, em vez de criptografia caseira;
Vite para empacotar, Vitest com cobertura V8 para testar, axe-core
para acessibilidade e TypeScript para tipos, todos so em
desenvolvimento e fixados no lockfile. Runtime publicado: zero
dependencia de terceiro. Procedencia: SBOM no CI e na release,
Dependabot com revisao de dependencia em pull request e actions
fixadas por SHA. Configuracao segura: lockfile versionado e corte de
severidade alta na revisao. Recusado: biblioteca de criptografia em
JavaScript puro, por ja existir primitiva nativa auditada. Ultima
conferencia de conformidade: 2027-01-02, nesta passada. Reavaliar se
o cofre passar a guardar dado de terceiro ou sincronizar entre
aparelhos.
