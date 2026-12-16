// Fuzzing (A46): entrada hostil nunca quebra nem fura a minimização LGPD.
import { normalizarAgente, normalizarEquipe, contaDoMes, resumoAgente,
  comparativo, simularMes, exportarEstado, exportarCSV, relatorioMarkdown,
  validarImportacao, execucoesEquilibrio } from '../src/lib/agente.js';
let seed = 20261216; const rand = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
const ALF = 'abc019 .-/()@<>"\'\u0000áéç=+-'; const lixo = (m = 80) => Array.from({ length: Math.floor(rand() * m) }, () => ALF[Math.floor(rand() * ALF.length)]).join('');
const valor = () => { const r = rand(); return r < .5 ? lixo() : r < .65 ? Math.floor(rand() * 1e9) - 5e8 : r < .75 ? null : r < .85 ? { nome: lixo(8) } : [lixo(8)]; };
let falhas = 0;
for (let i = 0; i < 2000; i++) {
  try {
    const agente = normalizarAgente({
      id: lixo(20), nome: rand() < .3 ? '123.456.789-09' : lixo(30),
      processo: lixo(40), equipeId: lixo(15),
      minutosAntes: valor(), custoHora: valor(), licencaMensal: valor(),
      custoImplantacao: valor(), mesInicio: rand() < .7 ? '2026-09' : lixo(10),
      meses: [{ mes: lixo(10), execucoes: valor(), minutosRevisao: valor() }],
      conversa: lixo(50), cpf: lixo(11),
    });
    if (agente && /\d{11}/.test(agente.nome.replace(/\D/g, ''))) throw new Error('nome com documento aceito');
    const equipe = normalizarEquipe({ id: lixo(10), nome: lixo(30) });
    const agentes = agente ? [agente] : [];
    const exp = exportarEstado(equipe ? [equipe] : [], agentes);
    if (exp.includes('conversa') || exp.includes('"cpf"')) throw new Error('exportou campo proibido');
    contaDoMes(agente, valor()); resumoAgente(agente);
    comparativo(agentes, equipe ? [equipe] : []);
    simularMes(agente, { execucoes: valor(), minutosRevisao: valor(), licencaMensal: valor() });
    execucoesEquilibrio(agente, valor());
    exportarCSV(agentes, []); relatorioMarkdown(agentes, []);
    validarImportacao(valor()); validarImportacao(lixo(200));
  } catch (e) { falhas++; console.error('FUZZ FALHOU:', e.message); }
}
if (falhas) { console.error(`FUZZ: ${falhas} falha(s)`); process.exit(1); }
console.log('FUZZ OK: 2000 iterações sem crash nem furo na minimização LGPD.');
