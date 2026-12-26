// Agente Paga Conta — UI (só textContent/createElement: nenhum dado
// do usuário entra como HTML). Estado em localStorage; demo rotulada
// na primeira visita para o veredito aparecer sem cadastrar nada.
import {
  comparativo, resumoAgente, simularMes, normalizarAgente, normalizarEquipe,
  normalizarMes, exportarCSV, relatorioMarkdown, exportarEstado,
  validarImportacao, estadoDemo, formatarBRL, formatarHoras, formatarMes,
  FONTE_DADO, LIMIARES,
} from './lib/agente.js';
import { cifrarTexto, decifrarTexto, ehCifrado } from './lib/cofre.js';

const CHAVE = 'agente-paga-conta-v1';
const app = document.getElementById('app');
const toastEl = document.getElementById('toast');

function carregar() {
  try {
    const bruto = localStorage.getItem(CHAVE);
    if (bruto) {
      const estado = validarImportacao(bruto);
      if (estado) return estado;
    }
  } catch { /* armazenamento indisponível: segue com a demo em memória */ }
  return estadoDemo();
}

let estado = carregar();

function salvar() {
  const texto = exportarEstado(estado.equipes, estado.agentes);
  void cifrarTexto(texto, 'cofre-agente-paga-conta').then((cifrado) => {
    try { localStorage.setItem(CHAVE, cifrado); } catch { /* sem persistência, sem quebrar */ }
  });
}

function toast(texto) {
  toastEl.textContent = texto;
  toastEl.classList.add('mostrar');
  setTimeout(() => toastEl.classList.remove('mostrar'), 3400);
}

function el(tag, classe, texto) {
  const node = document.createElement(tag);
  if (classe) node.className = classe;
  if (texto !== undefined) node.textContent = texto;
  return node;
}

function baixar(nome, conteudo, tipo) {
  const url = URL.createObjectURL(new Blob([conteudo], { type: tipo }));
  const a = document.createElement('a');
  a.href = url; a.download = nome;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function campo(rotulo, ajuda, input) {
  const label = el('label', null, rotulo);
  if (ajuda) label.appendChild(el('small', null, ajuda));
  label.appendChild(input);
  return label;
}

function entrada(id, tipo, valor, extras = {}) {
  const input = document.createElement('input');
  input.id = id; input.type = tipo; input.value = valor ?? '';
  for (const [k, v] of Object.entries(extras)) input.setAttribute(k, v);
  return input;
}

function nomeEquipe(id) {
  return estado.equipes.find((e) => e.id === id)?.nome ?? id;
}

function linhaConta(rotulo, valor, classe = '') {
  const div = el('div', classe);
  div.append(el('span', null, rotulo), el('span', null, valor));
  return div;
}

function cartaoAgente(r, maiorRetorno) {
  const cartao = el('article', 'cartao');
  cartao.appendChild(el('span', `carimbo ${r.veredito.codigo}`, r.veredito.rotulo));
  cartao.appendChild(el('h3', null, r.agente.nome));
  cartao.appendChild(el('p', 'meta',
    `${nomeEquipe(r.agente.equipeId)} · ${r.agente.processo} · baseline ${r.agente.minutosAntes} min a ${formatarBRL(r.agente.custoHora)}/h · licença ${formatarBRL(r.agente.licencaMensal)}/mês`));
  if (r.ultimo) {
    const conta = el('div', 'conta');
    conta.append(
      linhaConta(`Valor liberado (${formatarMes(r.ultimo.mes)})`, formatarBRL(r.ultimo.valorBruto)),
      linhaConta('− Revisão humana', formatarBRL(r.ultimo.custoRevisao)),
      linhaConta('− Licença', formatarBRL(r.ultimo.licenca)),
      linhaConta('= Retorno do mês', formatarBRL(r.ultimo.retorno), 'total'),
    );
    cartao.appendChild(conta);
    const barra = el('div', 'barra');
    const preenchimento = document.createElement('i');
    const pct = maiorRetorno > 0 ? Math.min(100, Math.abs(r.ultimo.retorno) / maiorRetorno * 100) : 0;
    preenchimento.style.width = `${pct}%`;
    if (r.ultimo.retorno < 0) preenchimento.className = 'neg';
    barra.appendChild(preenchimento);
    cartao.appendChild(barra);
    cartao.appendChild(el('p', 'meta',
      `${r.ultimo.execucoes} execuções · ${formatarHoras(r.ultimo.horasLiberadas)} liberadas · ROI ${r.ultimo.roiPct ?? '-'}% · acumulado ${formatarBRL(r.retornoAcumulado)}`
      + (r.paybackMeses !== null ? ` · payback ${r.paybackMeses} mês(es)` : '')
      + (r.equilibrio !== null ? ` · equilíbrio ${r.equilibrio} exec./mês` : '')));
  } else {
    cartao.appendChild(el('p', 'aviso', r.veredito.motivo));
  }
  const link = el('a', 'botao secundario', 'Abrir a conta');
  link.href = `#/agente/${encodeURIComponent(r.agente.id)}`;
  cartao.appendChild(link);
  return cartao;
}

function formularioEquipe() {
  const form = el('form');
  form.appendChild(el('h3', null, 'Nova equipe'));
  const campos = el('div', 'campos');
  const nome = entrada('eq-nome', 'text', '', { maxlength: '60', required: '', placeholder: 'Ex.: Suporte' });
  campos.appendChild(campo('Nome da equipe', 'Só o nome da área, nenhum dado de cliente.', nome));
  form.append(campos, el('button', null, 'Adicionar equipe'));
  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const equipe = normalizarEquipe({ nome: nome.value });
    if (!equipe) { toast('Nome recusado: use só o nome da área, sem documento ou contato.'); return; }
    if (estado.equipes.some((e) => e.id === equipe.id)) { toast('Essa equipe já existe.'); return; }
    estado.equipes.push(equipe); salvar(); renderizar();
    toast(`Equipe ${equipe.nome} adicionada.`);
  });
  return form;
}

function formularioAgente() {
  const form = el('form');
  form.appendChild(el('h3', null, 'Cadastrar agente + baseline'));
  form.appendChild(el('p', 'meta', 'Baseline é o processo ANTES do agente: quantos minutos uma execução levava na mão e quanto custa a hora de quem fazia. Sem baseline, não há retorno, há sensação.'));
  const campos = el('div', 'campos');
  const nome = entrada('ag-nome', 'text', '', { maxlength: '80', required: '', placeholder: 'Ex.: Triagem de chamados' });
  const processo = entrada('ag-processo', 'text', '', { maxlength: '120', required: '', placeholder: 'Ex.: Classificar chamados repetidos' });
  const equipe = document.createElement('select'); equipe.id = 'ag-equipe';
  for (const e of estado.equipes) {
    const opt = el('option', null, e.nome); opt.value = e.id; equipe.appendChild(opt);
  }
  const minutos = entrada('ag-minutos', 'number', '', { min: '0.01', step: 'any', required: '', placeholder: '12' });
  const custoHora = entrada('ag-custo-hora', 'number', '', { min: '0.01', step: 'any', required: '', placeholder: '45' });
  const licenca = entrada('ag-licenca', 'number', '', { min: '0', step: 'any', required: '', placeholder: '890' });
  const implantacao = entrada('ag-implantacao', 'number', '0', { min: '0', step: 'any' });
  const inicio = entrada('ag-inicio', 'month', '2026-11', { required: '' });
  campos.append(
    campo('Nome do agente', '', nome),
    campo('Processo que ele executa', 'Descrição do processo, sem conteúdo de cliente.', processo),
    campo('Equipe dona', '', equipe),
    campo('Baseline: minutos por execução (antes)', '', minutos),
    campo('Custo da hora de quem fazia (R$)', 'Salário + encargos ÷ horas úteis.', custoHora),
    campo('Licença mensal (R$)', '', licenca),
    campo('Custo de implantação (R$)', 'Único: setup, integração, treinamento.', implantacao),
    campo('Mês de início', '', inicio),
  );
  form.append(campos, el('button', null, 'Cadastrar agente'));
  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const agente = normalizarAgente({
      nome: nome.value, processo: processo.value, equipeId: equipe.value,
      minutosAntes: minutos.value, custoHora: custoHora.value,
      licencaMensal: licenca.value, custoImplantacao: implantacao.value,
      mesInicio: inicio.value, meses: [],
    });
    if (!agente) { toast('Cadastro recusado: confira os números e tire qualquer documento/contato dos textos.'); return; }
    if (estado.agentes.some((a) => a.id === agente.id)) agente.id = `${agente.id}-${estado.agentes.length + 1}`;
    estado.agentes.push(agente); salvar();
    location.hash = `#/agente/${encodeURIComponent(agente.id)}`;
    toast('Agente cadastrado. Agora registre o primeiro mês.');
  });
  return form;
}

function vistaPainel() {
  const frag = document.createDocumentFragment();
  const { ranking, porEquipe, totais } = comparativo(estado.agentes, estado.equipes);
  const hero = el('section', 'hero');
  hero.appendChild(el('h1', null, 'O agente paga a própria conta?'));
  const dado = el('p', 'dado');
  dado.append(
    document.createTextNode(`${FONTE_DADO.comProjetoAgentesPct}% das PMEs já têm projeto com agentes de IA, mas só `),
    el('strong', null, `${FONTE_DADO.retornoProvadoPct}% provaram retorno financeiro positivo`),
    document.createTextNode(`, e mais de ${FONTE_DADO.dificuldadeMetricaPct}% têm dificuldade de definir métricas de eficiência (${FONTE_DADO.estudo}, ${FONTE_DADO.amostra}). Aqui a conta é aberta: baseline, execuções, horas liberadas, revisão humana e licença, mês a mês, com veredito.`),
  );
  hero.appendChild(dado);
  frag.appendChild(hero);

  const kpis = el('section', 'kpis');
  const kpi = (rotulo, valor, nota, negativo = false) => {
    const caixa = el('div', 'kpi');
    caixa.append(el('div', 'rotulo', rotulo), el('div', `valor${negativo ? ' negativo' : ''}`, valor), el('div', 'nota', nota));
    return caixa;
  };
  kpis.append(
    kpi('Retorno do último mês medido', formatarBRL(totais.retornoUltimoMes), `${totais.agentes} agente(s) em ${porEquipe.length} equipe(s)`, totais.retornoUltimoMes < 0),
    kpi('Retorno acumulado', formatarBRL(totais.retornoAcumulado), 'soma de todos os meses registrados', totais.retornoAcumulado < 0),
    kpi('Horas liberadas', formatarHoras(totais.horasLiberadas), 'baseline − revisão humana'),
    kpi('Licenças por mês', formatarBRL(totais.licencasMes), `${totais.escalar} escalar · ${totais.manter} manter · ${totais.cortar} cortar`),
  );
  frag.appendChild(kpis);

  frag.appendChild(el('h2', null, 'Comparativo entre agentes'));
  if (!ranking.length) {
    const vazio = el('p', 'aviso', 'Nenhum agente cadastrado ainda. Cadastre o primeiro abaixo, com a baseline do processo antes dele.');
    vazio.dataset.estado = 'vazio';
    frag.appendChild(vazio);
  } else {
    const maior = Math.max(...ranking.map((r) => Math.abs(r.ultimo?.retorno ?? 0)), 0);
    const grade = el('div', 'grade');
    for (const r of ranking) grade.appendChild(cartaoAgente(r, maior));
    frag.appendChild(grade);
  }

  frag.appendChild(el('h2', null, 'Por equipe'));
  const tabela = el('table');
  const regiaoTabela = el('div', 'tabela-rolavel');
  regiaoTabela.tabIndex = 0;
  regiaoTabela.setAttribute('role', 'region');
  regiaoTabela.setAttribute('aria-label', 'Tabela por equipe (role para ver todas as colunas)');
  const cab = el('tr');
  for (const t of ['Equipe', 'Agentes', 'Retorno último mês', 'Acumulado', 'Horas liberadas', 'Licenças/mês']) cab.appendChild(el('th', null, t));
  tabela.appendChild(cab);
  for (const e of porEquipe) {
    const tr = el('tr');
    tr.append(
      el('td', null, e.equipeNome), el('td', null, String(e.agentes)),
      el('td', e.retornoUltimoMes < 0 ? 'negativo' : 'positivo', formatarBRL(e.retornoUltimoMes)),
      el('td', null, formatarBRL(e.retornoAcumulado)),
      el('td', null, formatarHoras(e.horasLiberadas)),
      el('td', null, formatarBRL(e.licencas)),
    );
    tabela.appendChild(tr);
  }
  regiaoTabela.appendChild(tabela);
  frag.appendChild(regiaoTabela);

  const duas = el('div', 'duas');
  duas.append(formularioAgente(), formularioEquipe());
  frag.appendChild(duas);

  frag.appendChild(el('h2', null, 'Exportar e importar'));
  const acoes = el('div');
  const botao = (rotulo, fn, classe = '') => {
    const b = el('button', classe, rotulo); b.type = 'button';
    b.addEventListener('click', fn); return b;
  };
  acoes.append(
    botao('Exportar CSV', () => baixar('agente-paga-conta.csv', exportarCSV(estado.agentes, estado.equipes), 'text/csv;charset=utf-8')),
    botao('Relatório Markdown', () => baixar('agente-paga-conta.md', relatorioMarkdown(estado.agentes, estado.equipes), 'text/markdown;charset=utf-8')),
    botao('Exportar estado JSON', () => baixar('agente-paga-conta.json', exportarEstado(estado.equipes, estado.agentes), 'application/json')),
    botao('Restaurar demonstração', () => { estado = estadoDemo(); salvar(); renderizar(); toast('Demonstração restaurada.'); }, 'secundario'),
    botao('Apagar tudo', () => { estado = { equipes: [], agentes: [] }; salvar(); renderizar(); toast('Tudo apagado deste aparelho.'); }, 'perigo'),
  );
  frag.appendChild(acoes);
  const formImport = el('form');
  formImport.appendChild(el('h3', null, 'Importar estado JSON'));
  const texto = document.createElement('textarea');
  texto.id = 'import-json'; texto.rows = 4;
  texto.placeholder = 'Cole aqui o JSON exportado (só métrica agregada é aceita; campos desconhecidos são descartados).';
  formImport.append(campo('JSON exportado', '', texto), el('button', null, 'Importar'));
  formImport.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const importado = validarImportacao(texto.value);
    if (!importado) { toast('Importação recusada: JSON inválido ou de outro aplicativo.'); return; }
    estado = importado; salvar(); renderizar();
    toast(`Importado: ${importado.agentes.length} agente(s), ${importado.equipes.length} equipe(s).`);
  });
  frag.appendChild(formImport);
  return frag;
}

function vistaAgente(id) {
  const agente = estado.agentes.find((a) => a.id === id);
  const frag = document.createDocumentFragment();
  if (!agente) {
    const erro = el('p', 'erro', 'Esse agente não existe neste aparelho. Volte ao painel para continuar.');
    erro.dataset.estado = 'erro';
    frag.append(el('h1', null, 'Agente não encontrado'), erro);
    const voltar = el('a', 'botao', 'Voltar ao painel'); voltar.href = '#/';
    frag.appendChild(voltar);
    return frag;
  }
  const r = resumoAgente(agente);
  const hero = el('section', 'hero');
  hero.appendChild(el('span', `carimbo ${r.veredito.codigo}`, r.veredito.rotulo));
  hero.appendChild(el('h1', null, agente.nome));
  hero.appendChild(el('p', null,
    `${nomeEquipe(agente.equipeId)} · ${agente.processo}. Baseline: ${agente.minutosAntes} min/execução a ${formatarBRL(agente.custoHora)}/h. `
    + `Licença ${formatarBRL(agente.licencaMensal)}/mês · implantação ${formatarBRL(agente.custoImplantacao)} · início ${formatarMes(agente.mesInicio)}.`));
  hero.appendChild(el('p', null, r.veredito.motivo));
  if (r.mesPaybackReal) hero.appendChild(el('p', null, `A implantação se pagou em ${formatarMes(r.mesPaybackReal)} (acumulado real). Saldo sobre a implantação: ${formatarBRL(r.saldoImplantacao)}.`));
  else if (agente.custoImplantacao > 0) hero.appendChild(el('p', null, `Implantação ainda não coberta: saldo ${formatarBRL(r.saldoImplantacao)}${r.paybackMeses !== null ? ` · no ritmo do último mês, payback em ${r.paybackMeses} mês(es)` : ''}.`));
  if (r.equilibrio !== null) hero.appendChild(el('p', null, `Equilíbrio: ${r.equilibrio} execuções/mês pagam a licença (na revisão do último mês).`));
  frag.appendChild(hero);

  frag.appendChild(el('h2', null, 'Conta aberta, mês a mês'));
  if (!r.contas.length) {
    frag.appendChild(el('p', 'aviso', 'Nenhum mês registrado. Sem medição, o retorno é sensação, registre o primeiro mês abaixo.'));
  } else {
    const tabela = el('table');
  const regiaoTabela = el('div', 'tabela-rolavel');
  regiaoTabela.tabIndex = 0;
  regiaoTabela.setAttribute('role', 'region');
  regiaoTabela.setAttribute('aria-label', 'Tabela por equipe (role para ver todas as colunas)');
    const cab = el('tr');
    for (const t of ['Mês', 'Execuções', 'Horas liberadas', 'Valor bruto', 'Revisão', 'Licença', 'Retorno', 'ROI']) cab.appendChild(el('th', null, t));
    tabela.appendChild(cab);
    for (const c of r.contas) {
      const tr = el('tr');
      tr.append(
        el('td', null, formatarMes(c.mes)), el('td', null, String(c.execucoes)),
        el('td', null, formatarHoras(c.horasLiberadas)), el('td', null, formatarBRL(c.valorBruto)),
        el('td', null, formatarBRL(c.custoRevisao)), el('td', null, formatarBRL(c.licenca)),
        el('td', c.retorno < 0 ? 'negativo' : 'positivo', formatarBRL(c.retorno)),
        el('td', null, c.roiPct === null ? '-' : `${c.roiPct}%`),
      );
      tabela.appendChild(tr);
    }
    frag.appendChild(tabela);
  }

  const duas = el('div', 'duas');
  const formMes = el('form');
  formMes.appendChild(el('h3', null, 'Registrar mês'));
  formMes.appendChild(el('p', 'meta', 'Só agregados do mês: quantas execuções e quantos minutos de revisão humana por execução. Nunca o conteúdo.'));
  const camposMes = el('div', 'campos');
  const mes = entrada('mes-mes', 'month', '2026-12', { required: '' });
  const execucoes = entrada('mes-execucoes', 'number', '', { min: '0', step: '1', required: '', placeholder: '1800' });
  const revisao = entrada('mes-revisao', 'number', '', { min: '0', step: 'any', required: '', placeholder: '2' });
  camposMes.append(
    campo('Mês', '', mes),
    campo('Execuções no mês', '', execucoes),
    campo('Minutos de revisão por execução', 'Tempo humano conferindo/corrigindo cada saída.', revisao),
  );
  formMes.append(camposMes, el('button', null, 'Registrar mês e recalcular'));
  formMes.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const registro = normalizarMes({ mes: mes.value, execucoes: execucoes.value, minutosRevisao: revisao.value });
    if (!registro) { toast('Mês recusado: confira mês, execuções e revisão.'); return; }
    agente.meses = [...agente.meses.filter((m) => m.mes !== registro.mes), registro];
    salvar(); renderizar();
    toast(`Mês ${formatarMes(registro.mes)} registrado.`);
  });

  const formSim = el('form');
  formSim.appendChild(el('h3', null, 'Simulador “e se”'));
  formSim.appendChild(el('p', 'meta', 'Projeta um mês sem gravar nada: e se o uso dobrar? E se a licença cair?'));
  const camposSim = el('div', 'campos');
  const simExec = entrada('sim-execucoes', 'number', String(r.ultimo?.execucoes ?? 500), { min: '0', step: '1', required: '' });
  const simRev = entrada('sim-revisao', 'number', String(r.ultimo?.minutosRevisao ?? 2), { min: '0', step: 'any', required: '' });
  const simLic = entrada('sim-licenca', 'number', String(agente.licencaMensal), { min: '0', step: 'any', required: '' });
  camposSim.append(
    campo('Execuções no mês', '', simExec),
    campo('Minutos de revisão por execução', '', simRev),
    campo('Licença mensal (R$)', '', simLic),
  );
  const saidaSim = el('div', 'conta');
  const atualizarSim = () => {
    const s = simularMes(agente, { execucoes: simExec.value, minutosRevisao: simRev.value, licencaMensal: simLic.value });
    saidaSim.replaceChildren();
    if (!s) { saidaSim.appendChild(el('div', null, 'Cenário inválido.')); return; }
    saidaSim.append(
      linhaConta('Valor liberado', formatarBRL(s.valorBruto)),
      linhaConta('− Revisão humana', formatarBRL(s.custoRevisao)),
      linhaConta('− Licença', formatarBRL(s.licenca)),
      linhaConta('= Retorno projetado', formatarBRL(s.retorno), 'total'),
      linhaConta('Horas liberadas', formatarHoras(s.horasLiberadas)),
      linhaConta('Equilíbrio', s.equilibrio === null ? 'nunca empata' : `${s.equilibrio} exec./mês`),
    );
  };
  for (const input of [simExec, simRev, simLic]) input.addEventListener('input', atualizarSim);
  formSim.append(camposSim, saidaSim);
  atualizarSim();
  duas.append(formMes, formSim);
  frag.appendChild(duas);

  const excluir = el('button', 'perigo', 'Excluir este agente');
  excluir.type = 'button';
  excluir.addEventListener('click', () => {
    estado.agentes = estado.agentes.filter((a) => a.id !== agente.id);
    salvar(); location.hash = '#/';
    toast('Agente excluído deste aparelho.');
  });
  const voltar = el('a', 'botao secundario', 'Voltar ao painel'); voltar.href = '#/';
  frag.append(voltar, excluir);
  return frag;
}

function vistaMetodo() {
  const frag = document.createDocumentFragment();
  frag.appendChild(el('h1', null, 'Método e fontes'));
  frag.appendChild(el('h2', null, 'A conta, sem caixa-preta'));
  const conta = el('div', 'conta');
  conta.append(
    linhaConta('Valor bruto liberado', 'execuções × baseline (min) ÷ 60 × custo/hora'),
    linhaConta('Custo de revisão humana', 'execuções × revisão (min) ÷ 60 × custo/hora'),
    linhaConta('Retorno do mês', 'valor bruto − revisão − licença', 'total'),
    linhaConta('Horas liberadas', 'execuções × (baseline − revisão) ÷ 60'),
    linhaConta('Payback', 'implantação ÷ retorno do último mês'),
    linhaConta('Equilíbrio', 'licença ÷ margem por execução'),
  );
  frag.appendChild(conta);
  frag.appendChild(el('p', null,
    `Veredito: escalar exige ROI de pelo menos ${LIMIARES.roiEscalarPct}% sobre o custo do mês (licença + revisão) e payback da implantação em até ${LIMIARES.paybackEscalarMeses} meses no ritmo do último mês; `
    + 'retorno positivo abaixo disso é manter; retorno zero ou negativo no último mês medido é cortar. Os limiares são declarados no código, não escondidos.'));
  frag.appendChild(el('h2', null, 'Fonte do dado de contexto'));
  frag.appendChild(el('p', null,
    `${FONTE_DADO.estudo} (${FONTE_DADO.amostra}): PMEs com plano de IA saltaram de 34% para 77%; ${FONTE_DADO.comProjetoAgentesPct}% já têm projeto com agentes; `
    + `só ${FONTE_DADO.retornoProvadoPct}% alcançaram retorno financeiro positivo comprovado; mais de ${FONTE_DADO.dificuldadeMetricaPct}% têm dificuldade de definir métricas de eficiência. `
    + `Análise de mercado de ${FONTE_DADO.fonteData}. O dado é contexto, o retorno do seu agente sai da sua baseline, não do estudo.`));
  frag.appendChild(el('h2', null, 'LGPD por desenho'));
  frag.appendChild(el('p', null,
    'Só métrica agregada: nome do agente/processo/equipe, contagens, minutos e valores. Nenhum campo aceita conteúdo de cliente, conversa, CPF, e-mail ou telefone, '
    + 'o código recusa texto com esses padrões e a exportação descarta campos desconhecidos. Tudo fica neste aparelho (localStorage); nada é enviado a servidor. '
    + 'A versão multi-equipe demonstrável é local; contas multi-tenant com autenticação são evolução documentada, não fingida.'));
  frag.appendChild(el('h2', null, 'Limites honestos'));
  frag.appendChild(el('p', null,
    'Hora liberada vale o custo/hora declarado, se a hora liberada não vira trabalho útil, o retorno é contábil, não caixa. Qualidade (erro que escapa da revisão) entra pelo tempo de revisão e pelo retrabalho que você registrar; '
    + 'este painel não audita a saída do agente. Baseline honesta é pré-requisito: inflar o “antes” infla o retorno.'));
  return frag;
}

function renderizar() {
  const hash = location.hash || '#/';
  if (hash === '#app') return; // skip link: so move o foco, nao e rota
  app.replaceChildren();
  document.title = hash.startsWith('#/agente/')
    ? 'Detalhe do agente: Agente Paga Conta'
    : hash === '#/metodo'
      ? 'Método do cálculo: Agente Paga Conta'
      : 'Agente Paga Conta: o agente de IA paga a própria conta?';
  if (hash.startsWith('#/agente/')) {
    app.appendChild(vistaAgente(decodeURIComponent(hash.slice('#/agente/'.length))));
  } else if (hash === '#/metodo') {
    app.appendChild(vistaMetodo());
  } else {
    app.appendChild(vistaPainel());
  }
  app.removeAttribute('aria-busy');
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', renderizar);
renderizar();

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => { /* offline é bônus, nunca erro visível */ });
}

// Cofre (ESP-13): estado cifrado carrega async e substitui a demo;
// legado em claro migra para cifrado na abertura.
void (async () => {
  try {
    const bruto = localStorage.getItem(CHAVE);
    if (bruto && ehCifrado(bruto)) {
      const claro = await decifrarTexto(bruto, 'cofre-agente-paga-conta');
      const carregado = claro ? validarImportacao(claro) : null;
      if (carregado) { estado = carregado; renderizar(); }
    } else if (bruto) salvar();
  } catch { /* segue com o estado em memória */ }
})();
