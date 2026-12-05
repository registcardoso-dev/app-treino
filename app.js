/* Treino 365 — app de treino offline (PWA). Dados ficam só neste aparelho (localStorage). */
'use strict';

// ---------- utilidades ----------
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad = n => String(n).padStart(2, '0');
const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const deIso = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const hojeIso = () => iso(new Date());
const num = v => { if (v === '' || v == null) return null; const n = Number(String(v).replace(',', '.')); return isFinite(n) ? n : null; };
const fmt = (n, c = 1) => n == null ? '–' : Number(n).toLocaleString('pt-BR', { maximumFractionDigits: c });
const uid = () => Math.random().toString(36).slice(2, 9);
const DIAS_CURTO = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
const DIAS_NOME = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
const MESES = ['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const dataLonga = s => { const d = deIso(s); return `${DIAS_NOME[d.getDay()]}, ${d.getDate()} de ${MESES[d.getMonth()]}`; };
const somaDias = (s, n) => { const d = deIso(s); d.setDate(d.getDate() + n); return iso(d); };

// ---------- ficha inicial (Regis, dez/2026) ----------
function it(exId, series, reps, extra = {}) { return { uid: uid(), exId, series, reps: String(reps), faixa: null, carga: null, aquec: '', obs: '', ...extra }; }
function fichaInicial() {
  return [
    { id: 'A', titulo: 'Peito, costas, ombro e braços', itens: [
      it('supino-reto-maquina', 4, 8, { carga: 45, aquec: '2 séries de aquecimento com 20 kg' }),
      it('supino-inclinado-halter', 3, 10, { carga: 22, obs: 'Halteres ou máquina' }),
      it('puxada-alta-aberta', 3, '8–10', { faixa: { min: 8, max: 10 }, carga: 60, obs: 'Cargas usadas: 60, 60 e 70 kg' }),
      it('remada-unilateral-maquina', 3, 10, { carga: 45 }),
      it('desenvolvimento-halter', 3, 10, { carga: 12, obs: 'Cargas usadas: 12 e 14 kg' }),
      it('paralelas', 3, 10, { obs: 'Com carga se possível' }),
      it('rosca-direta-halter', 3, 10, { carga: 14, obs: 'Cargas usadas: 14 e 16 kg' }),
    ]},
    { id: 'B', titulo: 'Pernas, panturrilha e core', itens: [
      it('agachamento-livre', 4, 10),
      it('cadeira-extensora', 3, '12–15', { faixa: { min: 12, max: 15 }, obs: 'Última série em drop set' }),
      it('mesa-flexora', 3, 10),
      it('stiff-barra', 3, 10),
      it('panturrilha-sentado', 4, 15, { faixa: { min: 12, max: 15 } }),
      it('abdominal-maquina', 3, '12–15', { faixa: { min: 12, max: 15 }, carga: 25 }),
      it('hiperextensao-lombar', 3, 10, { carga: 10 }),
    ]},
    { id: 'C', titulo: 'Costas, ombro lateral e bíceps', itens: [
      it('barra-fixa', 4, '8 / 6', { faixa: { min: 6, max: 8 }, obs: '2 séries de 8 + 2 séries de 6' }),
      it('remada-baixa-triangulo', 3, 10),
      it('puxada-neutra', 3, 10),
      it('elevacao-lateral-halter', 4, 15, { faixa: { min: 12, max: 15 }, carga: 12 }),
      it('rosca-alternada', 3, 10, { carga: 14, obs: 'Cargas usadas: 14 e 16 kg' }),
      it('rosca-martelo', 3, 12, { carga: 14 }),
    ]},
    { id: 'D', titulo: 'Peito, ombro anterior e tríceps', itens: [
      it('supino-inclinado-halter', 4, 8, { carga: 22 }),
      it('peck-deck', 3, 10),
      it('supino-declinado-maquina', 3, 10, { carga: 60 }),
      it('elevacao-frontal-halter', 4, 10, { carga: 14 }),
      it('triceps-testa-polia', 3, 10),
      it('triceps-corda', 3, 12),
    ]},
    { id: 'E', titulo: 'Pernas 2, panturrilha e core', itens: [
      it('leg-press-45', 4, 12),
      it('cadeira-extensora', 3, 10, { obs: 'Drop set' }),
      it('mesa-flexora', 3, 12),
      it('stiff-barra', 3, 10),
      it('panturrilha-em-pe', 3, 15, { faixa: { min: 12, max: 15 } }),
      it('abdominal-maquina', 3, 15, { faixa: { min: 12, max: 15 }, carga: 20 }),
    ]},
    { id: 'F', titulo: 'Ombros, trapézio, abdômen e HIIT', itens: [
      it('elevacao-lateral-cabo', 3, 12, { obs: 'Unilateral' }),
      it('elevacao-lateral-halter', 3, 12, { obs: 'Drop set na última série' }),
      it('face-pull', 3, 10, { obs: 'Corda no crossover' }),
      it('encolhimento-halter', 4, 12),
      it('prancha', 3, '60 s', { seg: 60 }),
      it('abdominal-infra-declinado', 3, 15, { faixa: { min: 12, max: 15 } }),
      it('hiit-esteira', 1, '15 min', { min: 15, obs: '2 min forte / 3 min leve' }),
    ]},
  ];
}

// ---------- estado ----------
const CHAVE = 'treino365.v1';
const OBJETIVOS = { hipertrofia: 'Hipertrofia', forca: 'Força', resistencia: 'Resistência' };
const EQUIP = { maquina: 'Máquina', halter: 'Halter', barra: 'Barra / anilhas', cabo: 'Cabo / polia', corpo: 'Peso do corpo', cardio: 'Cardio' };
function estadoNovo() {
  return {
    versao: 1,
    perfil: { nome: '', sexo: 'M', nascimento: '', altura: null, peso: null, objetivo: 'hipertrofia' },
    faixas: { hipertrofia: { min: 8, max: 12 }, forca: { min: 3, max: 6 }, resistencia: { min: 15, max: 20 } },
    incrementos: { maquina: 5, halter: 2, barra: 5, cabo: 5, corpo: 2.5 },
    exCustom: [],
    treinos: fichaInicial(),
    semana: { 0: null, 1: 'A', 2: 'B', 3: 'C', 4: 'D', 5: 'E', 6: 'F' },
    dias: {},
  };
}
let E;
try { E = JSON.parse(localStorage.getItem(CHAVE)) || estadoNovo(); } catch { E = estadoNovo(); }
function salvar() { localStorage.setItem(CHAVE, JSON.stringify(E)); }
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});

const todosEx = () => [...window.BIBLIOTECA, ...E.exCustom];
const exPorId = id => todosEx().find(x => x.id === id) || { id, nome: id, grupo: '?', equip: 'maquina', tipo: 'carga', img: [] };
const treino = id => E.treinos.find(t => t.id === id);
// semana: dia da semana (0=domingo) → id do treino ou null (descanso). Um treino pode se repetir na semana.
function migrar() {
  if (!E.semana) { E.semana = {}; for (let w = 0; w < 7; w++) { const t = E.treinos.find(t => (t.dias || []).includes(w)); E.semana[w] = t ? t.id : null; } }
  E.treinos.forEach(t => delete t.dias);
}
migrar();
const planejadoPara = s => { const id = E.semana[deIso(s).getDay()]; return (id && treino(id)) || null; };
const diasDoTreino = id => [0, 1, 2, 3, 4, 5, 6].filter(w => E.semana[w] === id);
const dia = s => E.dias[s];
// exercícios do treino de um dia: a cópia do dia (se foi alterada) ou os da ficha
function itensDia(s) { const r = dia(s); if (!r) return []; if (r.itens) return r.itens; const t = r.treinoId && treino(r.treinoId); return t ? t.itens : []; }
function itensDiaEditaveis(s) { const r = diaGarantido(s); if (!r.itens) r.itens = itensDia(s).map(i => ({ ...i, faixa: i.faixa ? { ...i.faixa } : null })); return r.itens; }
function diaGarantido(s) {
  if (!E.dias[s]) { const p = planejadoPara(s); E.dias[s] = { status: null, treinoId: null, planejadoId: p ? p.id : null, ex: {} }; }
  return E.dias[s];
}
function faixaDe(item) { return (item && item.faixa) || E.faixas[E.perfil.objetivo] || { min: 8, max: 12 }; }
function idade() {
  const n = E.perfil.nascimento; if (!n) return null;
  const a = deIso(n), h = new Date(); let i = h.getFullYear() - a.getFullYear();
  if (h < new Date(h.getFullYear(), a.getMonth(), a.getDate())) i--; return i;
}

// ---------- histórico e progressão ----------
function historico(exId) {
  return Object.keys(E.dias).sort().map(d => ({ data: d, r: E.dias[d].ex && E.dias[d].ex[exId] })).filter(x => x.r && registroTemDados(x.r));
}
function registroTemDados(r) {
  if (r.sets) return r.sets.some(s => num(s.reps) != null || num(s.seg) != null);
  if (r.cardio) return num(r.cardio.min) != null;
  return false;
}
const e1rm = (kg, reps) => kg && reps ? kg * (1 + reps / 30) : 0;
function resumoSessao(r, tipo) {
  if (r.cardio) { const c = r.cardio; return `${fmt(c.min)} min${num(c.km) != null ? ' · ' + fmt(c.km, 2) + ' km' : ''}`; }
  const s = r.sets.filter(x => num(x.reps) != null || num(x.seg) != null);
  if (tipo === 'tempo') return s.map(x => `${fmt(x.seg)}s`).join(' · ');
  return s.map(x => (num(x.kg) ? fmt(x.kg) + 'kg×' : '') + fmt(x.reps)).join(' · ');
}
function melhorDaSessao(r) { return Math.max(0, ...(r.sets || []).map(s => e1rm(num(s.kg) || 0, num(s.reps) || 0))); }
function cargaTopo(r) { return Math.max(0, ...(r.sets || []).filter(s => num(s.reps)).map(s => num(s.kg) || 0)); }
function estagnado(exId) {
  const h = historico(exId).filter(x => x.r.sets); if (h.length < 4) return false;
  const v = h.map(x => melhorDaSessao(x.r)); const antes = Math.max(...v.slice(0, -3)); const ult = Math.max(...v.slice(-3));
  return ult > 0 && ult <= antes;
}
function incrementoDe(ex) { return E.incrementos[ex.equip] ?? 2; }
/* Dupla progressão: bateu o topo da faixa em todas as séries → sobe carga; metade ou mais abaixo do mínimo → reduz; senão mantém. */
function sugestao(exId, item, antesDe) {
  const ex = exPorId(exId); const fx = faixaDe(item);
  let h = historico(exId); if (antesDe) h = h.filter(x => x.data < antesDe);
  const ult = h[h.length - 1];
  if (ex.tipo === 'cardio') {
    if (!ult) return { cls: 'novo', txt: item && item.min ? `Meta: ${item.min} min` : 'Registre tempo e distância' };
    return { cls: 'mantem', txt: `Último: ${resumoSessao(ult.r)}` };
  }
  if (ex.tipo === 'tempo') {
    if (!ult) return { cls: 'novo', txt: `Meta: ${item && item.seg ? item.seg : 30}s por série`, seg: item && item.seg };
    const m = Math.max(...ult.r.sets.map(s => num(s.seg) || 0)); return { cls: 'sobe', txt: `Tente ${m + 10}s (último: ${m}s)`, seg: m + 10 };
  }
  if (!ult) {
    const kg = item && item.carga;
    return { cls: 'novo', txt: kg ? `Comece com ${fmt(kg)} kg · faixa ${fx.min}–${fx.max}` : `Primeira vez · faixa ${fx.min}–${fx.max} reps`, kg };
  }
  const sets = ult.r.sets.filter(s => num(s.reps) != null);
  const reps = sets.map(s => num(s.reps)); const kg = cargaTopo(ult.r);
  const inc = incrementoDe(ex); const abaixo = reps.filter(r => r < fx.min).length;
  if (ex.tipo === 'corpo' && !kg) {
    if (reps.every(r => r >= fx.max)) return { cls: 'sobe', txt: `Bateu ${fx.max} em todas: adicione carga (+${fmt(inc)} kg)`, kg: inc };
    return { cls: 'mantem', txt: `Busque mais repetições (meta ${fx.max})` };
  }
  if (reps.length && reps.every(r => r >= fx.max)) return { cls: 'sobe', txt: `Subir para ${fmt(kg + inc)} kg (bateu ${fx.max} em todas)`, kg: kg + inc };
  if (abaixo >= Math.ceil(reps.length / 2)) return { cls: 'desce', txt: `Pesado: tente ${fmt(Math.max(0, kg - inc))} kg (ficou abaixo de ${fx.min})`, kg: Math.max(0, kg - inc) };
  return { cls: 'mantem', txt: `Manter ${fmt(kg)} kg e buscar ${fx.max} reps`, kg };
}

// ---------- cardio: velocidade e calorias ----------
function rmrKcalDia() {
  const p = E.perfil, a = idade(), w = num(p.peso), h = num(p.altura);
  if (!a || !w || !h) return null;
  return p.sexo === 'F' ? 447.593 + 9.247 * w + 3.098 * h - 4.330 * a : 88.362 + 13.397 * w + 4.799 * h - 5.677 * a; // Harris-Benedict revisada
}
const MET_FIXO = { bicicleta: 6.8, eliptico: 5.0, escada: 9.0, remo: 7.0, corda: 11.0, 'hiit-esteira': 8.0, 'esteira-corrida': 9.0, 'esteira-caminhada': 3.5 };
function calcCardio(exId, min, km) {
  min = num(min); km = num(km); if (!min) return {};
  const vel = km ? km / (min / 60) : null; const w = num(E.perfil.peso); const rmr = rmrKcalDia();
  if (!w) return { vel, kcal: null };
  const h = min / 60; let metLiq;
  const esteira = ['esteira-corrida', 'esteira-caminhada', 'hiit-esteira'].includes(exId);
  if (esteira && vel) {
    const mmin = vel * 1000 / 60; // m/min — equações ACSM (VO2 líquido, ml/kg/min)
    const corrida = exId !== 'esteira-caminhada' && vel >= 6.5;
    metLiq = (corrida ? 0.2 * mmin : 0.1 * mmin) / 3.5;
  } else metLiq = (MET_FIXO[exId] || 6) - 1;
  const repouso = rmr ? rmr / 24 * h : w * h; // repouso real (idade, altura, sexo) quando o perfil estiver completo
  const kcal = metLiq * w * h * 1.05 + repouso; // 1 MET ≈ 1,05 kcal/kg/h
  return { vel, kcal };
}

// ---------- interface: base ----------
let rota = [];
function aviso(txt) { const a = $('#aviso'); a.textContent = txt; a.hidden = false; clearTimeout(aviso.t); aviso.t = setTimeout(() => a.hidden = true, 2200); }
function topo(tit, sub = '', dir = '') { $('#topo').innerHTML = `<div class="tit"><h1>${tit}</h1>${sub ? `<small>${sub}</small>` : ''}</div>${dir}`; }
function img(ex, cls = 'thumb') { return ex.img && ex.img[0] ? `<img class="${cls}" loading="lazy" src="${esc(ex.img[0])}" alt="">` : `<div class="${cls} vazio">◆</div>`; }
function abrirFolha(html) { const f = $('#folha'); f.innerHTML = `<div class="painel"><div class="alca"></div>${html}</div>`; f.hidden = false; document.body.style.overflow = 'hidden'; }
function fecharFolha() { const f = $('#folha'); f.hidden = true; f.innerHTML = ''; document.body.style.overflow = ''; }
$('#folha').addEventListener('click', e => { if (e.target.id === 'folha') fecharFolha(); });
function prescricao(item, ex) {
  if (!item) return '';
  if (ex.tipo === 'cardio') return `${item.reps || ''}${item.obs ? ' · ' + item.obs : ''}`;
  let t = `${item.series}× ${item.reps}`; if (item.carga) t += ` · ${fmt(item.carga)} kg`; return t;
}

function render() {
  const h = location.hash.replace(/^#\/?/, '') || 'hoje';
  rota = h.split('/');
  document.querySelectorAll('#abas a').forEach(a => a.classList.toggle('ativo', a.dataset.aba === (rota[0] === 'biblioteca' || rota[0] === 'perfil' ? 'mais' : rota[0])));
  const t = TELAS[rota[0]] || TELAS.hoje; t(...rota.slice(1)); window.scrollTo(0, 0);
}
window.addEventListener('hashchange', render);

// ---------- tela: Hoje ----------
const TELAS = {};
TELAS.hoje = (data) => {
  const d = data || hojeIso(); const ehHoje = d === hojeIso();
  const reg = dia(d); const plan = planejadoPara(d);
  const tId = reg && reg.treinoId; const t = tId ? treino(tId) : null;
  topo(ehHoje ? 'Hoje' : 'Dia', dataLonga(d), `<div class="dia-nav"><a class="btn icone" href="#/hoje/${somaDias(d, -1)}">‹</a>${ehHoje ? '' : `<a class="btn icone" href="#/hoje">●</a>`}<a class="btn icone" href="#/hoje/${somaDias(d, 1)}">›</a></div>`);
  let h = '';
  const st = reg && reg.status;
  if (st === 'naotreinou') {
    h += `<div class="card"><span class="status nao">Não treinei</span><p class="sub">Dia marcado sem treino.</p><button class="btn bloco" data-a="desfazer-status">Desfazer</button></div>`;
  } else if (!t) {
    h += `<div class="card"><div class="sub">Planejado para ${DIAS_NOME[deIso(d).getDay()]}</div>`;
    if (plan) h += `<div class="linha" style="margin:8px 0"><div class="letra">${esc(plan.id)}</div><div class="cresce"><h3>Treino ${esc(plan.id)}</h3><div class="sub">${esc(plan.titulo)}</div></div></div><button class="btn pri bloco" data-a="escolher" data-t="${esc(plan.id)}">Fazer treino ${esc(plan.id)}</button>`;
    else h += `<h3 style="margin:6px 0 10px">Descanso</h3>`;
    h += `<div class="sub" style="margin-top:14px">${plan ? 'Inverteu? Escolha o treino que fez:' : 'Treinou mesmo assim? Escolha:'}</div><div class="chips">${E.treinos.filter(x => !plan || x.id !== plan.id).map(x => `<button class="chip" data-a="escolher" data-t="${esc(x.id)}">${esc(x.id)} · ${esc(x.titulo.split(',')[0])}</button>`).join('')}<button class="chip" data-a="escolher" data-t="_livre">Avulso</button></div>`;
    h += `<div class="grade-btn"><button class="btn" data-a="checkin-simples">Treinei (sem detalhes)</button><button class="btn" data-a="nao-treinei">Não treinei</button></div></div>`;
  }
  if (t || (reg && reg.treinoId === '_livre')) {
    const inv = reg.planejadoId && reg.treinoId !== reg.planejadoId;
    const itens = itensDia(d);
    const extras = Object.keys(reg.ex || {}).filter(id => !itens.some(i => i.exId === id) && registroTemDados(reg.ex[id]));
    const feitos = itens.filter(i => reg.ex[i.exId] && registroTemDados(reg.ex[i.exId])).length + extras.length;
    h += `<div class="sub peq" style="margin-top:8px">${feitos} de ${itens.length + extras.length} exercícios registrados</div>${reg.itens && t ? `<div class="sub peq" style="margin-top:6px">Treino de hoje alterado (a ficha não muda) · <a href="#" data-a="dia-restaurar" style="color:var(--acento)">voltar ao original</a></div>` : ''}</div>`;
    h += `<div class="card">`;
    itens.forEach(i => {
      const ex = exPorId(i.exId); const r = reg.ex[i.exId]; const ok = r && registroTemDados(r); const s = sugestao(i.exId, i, d);
      h += `<div class="sw"><div class="sw-acoes"><button data-a="dia-trocar" data-item="${esc(i.uid)}">Trocar</button><button class="rm" data-a="dia-rm" data-item="${esc(i.uid)}">Excluir</button></div><div class="ex sw-frente" data-a="logar" data-ex="${esc(i.exId)}" data-item="${esc(i.uid)}">${img(ex)}<div class="cresce"><div>${esc(ex.nome)}</div><div class="sub peq">${esc(prescricao(i, ex))}</div>${ok ? `<div class="sug feito">✓ ${esc(resumoSessao(r, ex.tipo))}</div>` : `<div class="sug ${s.cls}">${esc(s.txt)}</div>`}</div></div></div>`;
    });
    extras.forEach(id => { const ex = exPorId(id); const r = reg.ex[id]; h += `<div class="ex" data-a="logar" data-ex="${esc(id)}">${img(ex)}<div class="cresce"><div>${esc(ex.nome)}</div><div class="sug feito">✓ ${esc(resumoSessao(r, ex.tipo))}</div></div></div>`; });
    if (!itens.length && !extras.length) h += `<div class="vazio-msg">Adicione os exercícios que vai fazer.</div>`;
    else h += `<div class="sub peq" style="text-align:center;margin-top:8px">Arraste um exercício para a esquerda para trocar ou excluir só hoje</div>`;
    h += `<button class="btn bloco" style="margin-top:10px" data-a="add-ex-dia">+ Adicionar exercício</button></div>`;
    h += `<div class="grade-btn">${st === 'treinou' ? `<button class="btn" data-a="desfazer-status">Reabrir</button>` : `<button class="btn pri" data-a="concluir">Concluir treino</button>`}<button class="btn" data-a="trocar-treino">Trocar treino</button></div>`;
  }
  // resumo rápido do ano
  const ano = d.slice(0, 4); const tot = Object.entries(E.dias).filter(([k, v]) => k.startsWith(ano) && v.status === 'treinou').length;
  h += `<a class="card linha toque" href="#/calendario/${ano}" style="display:flex"><div class="cresce"><div class="sub">Treinos em ${ano}</div><b style="font-size:22px;color:var(--acento)">${tot}</b></div><div class="sub">sequência ${sequencia()} ›</div></a>`;
  $('#tela').innerHTML = h; $('#tela').dataset.data = d;
};
function sequencia() {
  // dias planejados seguidos cumpridos (dias sem treino planejado não quebram a sequência)
  let n = 0, d = hojeIso(); const r0 = dia(d); if (!(r0 && r0.status === 'treinou')) d = somaDias(d, -1);
  for (let i = 0; i < 800; i++, d = somaDias(d, -1)) {
    const r = dia(d); if (r && r.status === 'treinou') { n++; continue; }
    if (!planejadoPara(d)) continue; break;
  }
  return n;
}
function marcarTreinou(d) { const r = diaGarantido(d); if (r.status !== 'treinou') { r.status = 'treinou'; } }

// ---------- folha: registrar exercício ----------
function folhaLogar(d, exId, itemUid) {
  const ex = exPorId(exId); const reg = diaGarantido(d); const its = itensDia(d);
  const item = its.find(i => i.uid === itemUid) || its.find(i => i.exId === exId) || null;
  const s = sugestao(exId, item, d); const h = historico(exId).filter(x => x.data < d); const ult = h[h.length - 1];
  const r = reg.ex[exId];
  let html = ex.img && ex.img.length ? `<div class="anim"><img src="${esc(ex.img[0])}" alt="">${ex.img[1] ? `<img class="b" src="${esc(ex.img[1])}" alt="">` : ''}</div>` : '';
  html += `<h2 style="margin-top:14px">${esc(ex.nome)}</h2><div class="sub">${esc(ex.grupo)}${ex.equip !== 'cardio' ? ' · ' + esc(EQUIP[ex.equip] || '') : ''}${item ? ' · ficha: ' + esc(prescricao(item, ex)) : ''}</div>`;
  if (item && item.aquec) html += `<div class="sub" style="margin-top:6px">Aquecimento: ${esc(item.aquec)}</div>`;
  if (item && item.obs && ex.tipo !== 'cardio') html += `<div class="sub" style="margin-top:4px">Obs.: ${esc(item.obs)}</div>`;
  html += `<div class="card" style="margin-top:12px"><div class="sug ${s.cls}" style="font-size:15px">${esc(s.txt)}</div>${ult ? `<div class="sub peq" style="margin-top:4px">Última vez (${deIso(ult.data).toLocaleDateString('pt-BR')}): ${esc(resumoSessao(ult.r, ex.tipo))}</div>` : ''}${estagnado(exId) ? '<div style="margin-top:6px"><span class="tag alerta">Estagnado há 3 treinos</span></div>' : ''}</div>`;
  if (ex.tipo === 'cardio') {
    const c = (r && r.cardio) || { min: item && item.min || '', km: '' };
    html += `<div class="duas"><label class="campo"><span>Tempo (min)</span><input id="c-min" type="number" inputmode="decimal" value="${esc(c.min)}"></label><label class="campo"><span>Distância (km)</span><input id="c-km" type="number" inputmode="decimal" step="0.01" value="${esc(c.km)}"></label></div><div id="c-calc" class="card sub"></div>`;
  } else {
    const n = (item && item.series) || 3;
    let sets = r && r.sets ? r.sets.map(x => ({ ...x })) : Array.from({ length: n }, () => ({ kg: s.kg ?? '', reps: '', seg: s.seg ?? '' }));
    const fx = faixaDe(item);
    html += ex.tipo === 'tempo' ? `<div class="serie-cab"><span>#</span><span>Segundos</span><span></span><span></span></div>` : `<div class="serie-cab"><span>#</span><span>Carga (kg)</span><span>Reps (${fx.min}–${fx.max})</span><span></span></div>`;
    html += `<div id="sets">${sets.map((x, i) => linhaSerie(i, x, ex.tipo)).join('')}</div><button class="btn mini" data-a="add-serie" data-tipo="${ex.tipo}">+ Série</button>`;
  }
  html += `<div class="grade-btn" style="margin-top:16px"><button class="btn" data-a="fechar">Cancelar</button><button class="btn pri" data-a="salvar-ex" data-ex="${esc(exId)}" data-d="${d}">Salvar</button></div>`;
  if (item) html += `<div class="grade-btn"><button class="btn" data-a="dia-trocar" data-item="${esc(item.uid)}">Trocar só hoje</button><button class="btn" data-a="dia-rm" data-item="${esc(item.uid)}">Tirar do treino de hoje</button></div>`;
  if (r) html += `<button class="btn perigo bloco" data-a="apagar-ex" data-ex="${esc(exId)}" data-d="${d}">Apagar registro deste exercício</button>`;
  abrirFolha(html);
  if (ex.tipo === 'cardio') { const up = () => { const c = calcCardio(exId, $('#c-min').value, $('#c-km').value); $('#c-calc').innerHTML = `Velocidade média: <b>${c.vel ? fmt(c.vel) + ' km/h' : '–'}</b><br>Calorias (aprox.): <b>${c.kcal ? fmt(c.kcal, 0) + ' kcal' : 'preencha peso, altura e nascimento no Perfil'}</b>`; }; $('#c-min').oninput = $('#c-km').oninput = up; up(); }
}
function linhaSerie(i, x, tipo) {
  if (tipo === 'tempo') return `<div class="serie"><span class="n">${i + 1}</span><input type="number" inputmode="numeric" data-k="seg" value="${esc(x.seg ?? '')}" placeholder="s"><span></span><button class="btn icone" data-a="rm-serie">×</button></div>`;
  return `<div class="serie"><span class="n">${i + 1}</span><input type="number" inputmode="decimal" step="0.5" data-k="kg" value="${esc(x.kg ?? '')}" placeholder="kg"><input type="number" inputmode="numeric" data-k="reps" value="${esc(x.reps ?? '')}" placeholder="reps"><button class="btn icone" data-a="rm-serie">×</button></div>`;
}
function lerSeries() { return [...document.querySelectorAll('#sets .serie')].map(l => { const o = {}; l.querySelectorAll('input').forEach(inp => o[inp.dataset.k] = num(inp.value)); return o; }); }

// ---------- seletor de exercícios ----------
let seletorCallback = null, seletorGrupo = 'Todos';
function abrirSeletor(cb) { seletorCallback = cb; seletorGrupo = 'Todos'; abrirFolha(`<h2 style="margin-top:0">Escolher exercício</h2><input type="search" id="busca-ex" placeholder="Buscar…"><div class="chips" id="grupos"></div><div id="lista-sel"></div>`); $('#busca-ex').oninput = listaSeletor; listaSeletor(); }
function grupos() { return ['Todos', ...new Set(todosEx().map(x => x.grupo))]; }
function listaSeletor() {
  const q = ($('#busca-ex').value || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  $('#grupos').innerHTML = grupos().map(g => `<button class="chip ${g === seletorGrupo ? 'on' : ''}" data-a="sel-grupo" data-g="${esc(g)}">${esc(g)}</button>`).join('');
  const l = todosEx().filter(x => (seletorGrupo === 'Todos' || x.grupo === seletorGrupo) && x.nome.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').includes(q));
  $('#lista-sel').innerHTML = `<div class="card">${l.map(x => `<div class="ex" data-a="sel-ex" data-ex="${esc(x.id)}">${img(x)}<div class="cresce"><div>${esc(x.nome)}</div><div class="sub peq">${esc(x.grupo)} · ${esc(EQUIP[x.equip] || '')}</div></div></div>`).join('') || '<div class="vazio-msg">Nada encontrado</div>'}</div>`;
}

// ---------- tela: Calendário ----------
function statusDia(s) {
  const r = dia(s); const hj = hojeIso();
  if (r && r.status === 'treinou') return r.planejadoId && r.treinoId && r.treinoId !== r.planejadoId ? 'invertido' : 'treinou';
  if (r && r.status === 'naotreinou') return 'naotreinou';
  if (s > hj) return 'futuro';
  if (s < hj && planejadoPara(s) && s >= (E.inicio || s)) return 'faltou';
  return '';
}
TELAS.calendario = (anoP) => {
  const ano = Number(anoP) || new Date().getFullYear();
  topo('Calendário', `${ano}`, `<div class="dia-nav"><a class="btn icone" href="#/calendario/${ano - 1}">‹</a><a class="btn icone" href="#/calendario/${ano + 1}">›</a></div>`);
  const ds = Object.entries(E.dias).filter(([k]) => k.startsWith(String(ano)));
  const treinou = ds.filter(([, v]) => v.status === 'treinou'); const inv = treinou.filter(([, v]) => v.planejadoId && v.treinoId !== v.planejadoId).length;
  let plan = 0, cump = 0; const hj = hojeIso();
  for (let d = `${ano}-01-01`; d <= `${ano}-12-31` && d <= hj; d = somaDias(d, 1)) { if (d < (E.inicio || '0')) continue; if (planejadoPara(d)) { plan++; const r = dia(d); if (r && r.status === 'treinou') cump++; } }
  let h = `<div class="kpis"><div class="kpi"><b>${treinou.length}</b><span>treinos no ano</span></div><div class="kpi"><b>${plan ? Math.round(cump / plan * 100) : 0}%</b><span>dos dias planejados</span></div><div class="kpi"><b>${sequencia()}</b><span>sequência atual</span></div></div>`;
  h += `<div class="ano">`;
  for (let m = 0; m < 12; m++) {
    const p = new Date(ano, m, 1); const n = new Date(ano, m + 1, 0).getDate();
    h += `<div class="mes"><h4>${MESES[m].slice(0, 3)}</h4><div class="dias">${'<span class="d vazio"></span>'.repeat(p.getDay())}`;
    for (let i = 1; i <= n; i++) { const s = `${ano}-${pad(m + 1)}-${pad(i)}`; h += `<a class="d ${statusDia(s)} ${s === hj ? 'hoje' : ''}" href="#/hoje/${s}" title="${s}"></a>`; }
    h += `</div></div>`;
  }
  h += `</div><div class="legenda"><span><i style="background:var(--verde)"></i>treinou</span><span><i style="background:var(--azul)"></i>treino invertido</span><span><i style="background:#4a1f24"></i>faltou</span><span><i style="background:#7a2a30"></i>marcou "não treinei"</span><span><i style="background:#1a1f2a"></i>descanso</span></div>`;
  h += `<h2>Por treino</h2><div class="card">`;
  const cont = {}; treinou.forEach(([, v]) => { const k = v.treinoId || 'Sem ficha'; cont[k] = (cont[k] || 0) + 1; });
  const max = Math.max(1, ...Object.values(cont));
  h += Object.keys(cont).length ? Object.entries(cont).sort().map(([k, v]) => `<div class="barra-letra"><b style="width:64px">${k === '_livre' ? 'Avulso' : k === 'Sem ficha' ? 'Check-in' : 'Treino ' + esc(k)}</b><span class="trilho"><i style="width:${v / max * 100}%"></i></span><span>${v}</span></div>`).join('') + `<div class="sub peq" style="margin-top:8px">${inv} treino(s) invertido(s) no ano</div>` : '<div class="vazio-msg">Nenhum treino registrado ainda.</div>';
  h += `</div>`;
  $('#tela').innerHTML = h;
};

// ---------- tela: Ficha ----------
TELAS.ficha = (id) => {
  if (id) return telaTreino(id);
  topo('Ficha', `Objetivo: ${OBJETIVOS[E.perfil.objetivo]}`);
  const ordem = [1, 2, 3, 4, 5, 6, 0];
  let h = `<div class="card"><h3>Semana</h3><p class="sub peq" style="margin:4px 0 6px">Escolha o treino de cada dia. Um treino pode se repetir.</p>${ordem.map(w => `<div class="linha" style="margin:6px 0"><span style="width:76px;text-transform:capitalize">${DIAS_NOME[w]}</span><select class="cresce" data-semana="${w}"><option value="">Descanso</option>${E.treinos.map(t => `<option value="${esc(t.id)}" ${E.semana[w] === t.id ? 'selected' : ''}>${esc(t.id)} · ${esc(t.titulo)}</option>`).join('')}</select></div>`).join('')}</div>`;
  h += `<h2>Treinos</h2>` + E.treinos.map(t => { const ds = diasDoTreino(t.id); return `<a class="card linha toque" href="#/ficha/${esc(t.id)}" style="display:flex"><div class="letra">${esc(t.id)}</div><div class="cresce"><h3>${esc(t.titulo)}</h3><div class="sub">${t.itens.length} exercícios · ${ds.length ? ds.map(x => DIAS_NOME[x]).join(', ') : 'sem dia fixo'}</div></div><span class="sub">›</span></a>`; }).join('');
  h += `<button class="btn bloco" data-a="novo-treino" style="margin-top:10px">+ Novo treino</button>`;
  $('#tela').innerHTML = h;
  $('#tela').querySelectorAll('[data-semana]').forEach(el => el.onchange = () => {
    E.semana[el.dataset.semana] = el.value || null;
    // dias de hoje em diante passam a seguir a semana nova (o passado fica como foi)
    const hj = hojeIso(); Object.keys(E.dias).filter(k => k >= hj).forEach(k => { const p = planejadoPara(k); E.dias[k].planejadoId = p ? p.id : null; });
    salvar(); aviso('Semana salva'); TELAS.ficha();
  });
};
function telaTreino(id) {
  const t = treino(id); if (!t) { location.hash = '#/ficha'; return; }
  topo(`Treino ${esc(t.id)}`, esc(t.titulo), `<a class="btn icone" href="#/ficha">✕</a>`);
  let h = `<div class="card"><label class="campo"><span>Nome / grupos</span><input type="text" id="t-titulo" value="${esc(t.titulo)}"></label><div class="sub">Dias: ${diasDoTreino(t.id).map(x => DIAS_NOME[x]).join(', ') || 'nenhum'} · <a href="#/ficha" style="color:var(--acento)">mudar na Semana</a></div></div>`;
  h += `<div class="card">${t.itens.map((i, k) => { const ex = exPorId(i.exId); return `<div class="ex"><div class="ordem"><button class="btn" data-a="mover" data-t="${esc(t.id)}" data-k="${k}" data-dir="-1">▲</button><button class="btn" data-a="mover" data-t="${esc(t.id)}" data-k="${k}" data-dir="1">▼</button></div>${img(ex)}<div class="cresce" data-a="editar-item" data-t="${esc(t.id)}" data-item="${esc(i.uid)}"><div>${esc(ex.nome)}</div><div class="sub peq">${esc(prescricao(i, ex))}${i.faixa ? ` · faixa ${i.faixa.min}–${i.faixa.max}` : ''}</div>${i.obs ? `<div class="sub peq">${esc(i.obs)}</div>` : ''}</div></div>`; }).join('') || '<div class="vazio-msg">Sem exercícios</div>'}<button class="btn bloco" style="margin-top:10px" data-a="add-ex-treino" data-t="${esc(t.id)}">+ Adicionar exercício</button></div>`;
  h += `<button class="btn perigo bloco" data-a="apagar-treino" data-t="${esc(t.id)}" style="margin-top:20px">Apagar treino ${esc(t.id)}</button>`;
  $('#tela').innerHTML = h;
  $('#t-titulo').onchange = e => { t.titulo = e.target.value.trim() || t.titulo; salvar(); topo(`Treino ${esc(t.id)}`, esc(t.titulo), `<a class="btn icone" href="#/ficha">✕</a>`); };
}
function folhaItem(tId, itemUid) {
  const t = treino(tId); const i = t.itens.find(x => x.uid === itemUid); const ex = exPorId(i.exId); const fo = E.faixas[E.perfil.objetivo];
  let h = `<h2 style="margin-top:0">${esc(ex.nome)}</h2>`;
  if (ex.tipo === 'cardio') h += `<label class="campo"><span>Duração alvo (min)</span><input id="i-min" type="number" inputmode="decimal" value="${esc(i.min ?? '')}"></label>`;
  else h += `<div class="duas"><label class="campo"><span>Séries</span><input id="i-series" type="number" inputmode="numeric" value="${esc(i.series)}"></label><label class="campo"><span>${ex.tipo === 'tempo' ? 'Segundos' : 'Repetições (texto da ficha)'}</span><input id="i-reps" type="text" value="${esc(ex.tipo === 'tempo' ? (i.seg ?? '') : i.reps)}"></label></div>`;
  if (ex.tipo === 'carga' || ex.tipo === 'corpo') {
    h += `<label class="campo"><span>Faixa usada na progressão</span><select id="i-modo"><option value="obj" ${i.faixa ? '' : 'selected'}>Do objetivo (${OBJETIVOS[E.perfil.objetivo]}: ${fo.min}–${fo.max})</option><option value="custom" ${i.faixa ? 'selected' : ''}>Personalizada</option></select></label>`;
    h += `<div class="duas" id="i-faixa" ${i.faixa ? '' : 'hidden'}><label class="campo"><span>Mínimo</span><input id="i-fmin" type="number" inputmode="numeric" value="${esc(i.faixa ? i.faixa.min : fo.min)}"></label><label class="campo"><span>Máximo</span><input id="i-fmax" type="number" inputmode="numeric" value="${esc(i.faixa ? i.faixa.max : fo.max)}"></label></div>`;
    h += `<label class="campo"><span>Carga de referência (kg)</span><input id="i-carga" type="number" inputmode="decimal" value="${esc(i.carga ?? '')}"></label><label class="campo"><span>Aquecimento</span><input id="i-aquec" type="text" value="${esc(i.aquec)}"></label>`;
  }
  h += `<label class="campo"><span>Observação</span><input id="i-obs" type="text" value="${esc(i.obs)}"></label>`;
  h += `<button class="btn bloco" data-a="trocar-ex-item" data-t="${esc(tId)}" data-item="${esc(itemUid)}">Trocar exercício</button>`;
  h += `<div class="grade-btn"><button class="btn perigo" data-a="rm-item" data-t="${esc(tId)}" data-item="${esc(itemUid)}">Remover</button><button class="btn pri" data-a="salvar-item" data-t="${esc(tId)}" data-item="${esc(itemUid)}">Salvar</button></div>`;
  abrirFolha(h);
  const m = $('#i-modo'); if (m) m.onchange = () => $('#i-faixa').hidden = m.value !== 'custom';
}

// ---------- tela: Evolução ----------
TELAS.evolucao = (exId) => {
  if (exId) return telaEvolEx(decodeURIComponent(exId));
  topo('Evolução', 'Toque num exercício para ver o gráfico');
  const feitos = {}; Object.keys(E.dias).sort().forEach(d => Object.entries(E.dias[d].ex || {}).forEach(([id, r]) => { if (registroTemDados(r)) { feitos[id] = feitos[id] || { n: 0, ult: d }; feitos[id].n++; feitos[id].ult = d; } }));
  const ids = Object.keys(feitos);
  if (!ids.length) { $('#tela').innerHTML = '<div class="vazio-msg">Quando você registrar cargas e repetições, a evolução de cada exercício aparece aqui.</div>'; return; }
  const est = ids.filter(estagnado);
  let h = est.length ? `<div class="card"><h3>Estagnados</h3><div class="sub peq">Sem melhora nos últimos 3 treinos. Vale variar estímulo, descanso ou técnica.</div>${est.map(id => `<a class="ex" href="#/evolucao/${encodeURIComponent(id)}">${img(exPorId(id))}<div class="cresce">${esc(exPorId(id).nome)}</div></a>`).join('')}</div>` : '';
  const porGrupo = {}; ids.forEach(id => { const g = exPorId(id).grupo; (porGrupo[g] = porGrupo[g] || []).push(id); });
  Object.keys(porGrupo).sort().forEach(g => { h += `<h2>${esc(g)}</h2><div class="card">${porGrupo[g].map(id => { const ex = exPorId(id); const hh = historico(id); const u = hh[hh.length - 1]; return `<a class="ex" href="#/evolucao/${encodeURIComponent(id)}">${img(ex)}<div class="cresce"><div>${esc(ex.nome)}</div><div class="sub peq">${feitos[id].n} sessões · último: ${esc(resumoSessao(u.r, ex.tipo))}</div></div><span class="sub">›</span></a>`; }).join('')}</div>`; });
  $('#tela').innerHTML = h;
};
function grafico(pontos, rot) {
  if (pontos.length < 2) return '<div class="vazio-msg">O gráfico aparece a partir de 2 sessões.</div>';
  const W = 340, H = 180, p = { l: 34, r: 10, t: 10, b: 24 };
  const ys = pontos.map(x => x.y); let mn = Math.min(...ys), mx = Math.max(...ys); if (mn === mx) { mn -= 1; mx += 1; } const pad_ = (mx - mn) * .15; mn = Math.max(0, mn - pad_); mx += pad_;
  const X = i => p.l + i * (W - p.l - p.r) / (pontos.length - 1), Y = v => p.t + (1 - (v - mn) / (mx - mn)) * (H - p.t - p.b);
  const linha = pontos.map((q, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)},${Y(q.y).toFixed(1)}`).join('');
  const ticks = [mn, (mn + mx) / 2, mx];
  return `<svg class="graf" viewBox="0 0 ${W} ${H}">${ticks.map(v => `<line x1="${p.l}" x2="${W - p.r}" y1="${Y(v)}" y2="${Y(v)}" stroke="#2a3142"/><text x="${p.l - 4}" y="${Y(v) + 3}" text-anchor="end">${fmt(v, 0)}</text>`).join('')}<path d="${linha}" fill="none" stroke="#c6ff3d" stroke-width="2.5" stroke-linejoin="round"/>${pontos.map((q, i) => `<circle cx="${X(i)}" cy="${Y(q.y)}" r="3.5" fill="#c6ff3d"/>`).join('')}<text x="${p.l}" y="${H - 6}">${esc(pontos[0].rot)}</text><text x="${W - p.r}" y="${H - 6}" text-anchor="end">${esc(pontos[pontos.length - 1].rot)}</text></svg><div class="sub peq" style="text-align:center">${esc(rot)}</div>`;
}
function telaEvolEx(exId) {
  const ex = exPorId(exId); const h = historico(exId);
  topo(esc(ex.nome), esc(ex.grupo), `<a class="btn icone" href="#/evolucao">✕</a>`);
  const dm = d => deIso(d).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
  let pts, rot;
  if (ex.tipo === 'cardio') { pts = h.map(x => ({ y: num(x.r.cardio.km) ? num(x.r.cardio.km) / (num(x.r.cardio.min) / 60) : num(x.r.cardio.min), rot: dm(x.data) })); rot = 'Velocidade média (km/h) ou minutos'; }
  else if (ex.tipo === 'tempo') { pts = h.map(x => ({ y: Math.max(...x.r.sets.map(s => num(s.seg) || 0)), rot: dm(x.data) })); rot = 'Maior tempo (s)'; }
  else if (h.some(x => cargaTopo(x.r) > 0)) { pts = h.map(x => ({ y: cargaTopo(x.r), rot: dm(x.data) })); rot = 'Maior carga da sessão (kg)'; }
  else { pts = h.map(x => ({ y: Math.max(...x.r.sets.map(s => num(s.reps) || 0)), rot: dm(x.data) })); rot = 'Máximo de repetições'; }
  let html = `<div class="card">${grafico(pts, rot)}</div>`;
  if (ex.tipo === 'carga' && h.length) { const rec = h.reduce((a, x) => melhorDaSessao(x.r) > melhorDaSessao(a.r) ? x : a); html += `<div class="kpis"><div class="kpi"><b>${fmt(Math.max(...h.map(x => cargaTopo(x.r))))}</b><span>maior carga (kg)</span></div><div class="kpi"><b>${fmt(melhorDaSessao(rec.r), 0)}</b><span>1RM estimado (kg)</span></div><div class="kpi"><b>${h.length}</b><span>sessões</span></div></div>`; }
  html += `<div class="card"><table class="hist"><tr><th>Data</th><th>Séries</th></tr>${h.slice().reverse().map(x => `<tr><td><a href="#/hoje/${x.data}">${deIso(x.data).toLocaleDateString('pt-BR')}</a></td><td>${esc(resumoSessao(x.r, ex.tipo))}</td></tr>`).join('')}</table></div>`;
  $('#tela').innerHTML = html;
}

// ---------- tela: Mais / Perfil / Biblioteca ----------
TELAS.mais = () => {
  topo('Mais');
  $('#tela').innerHTML = `
  <a class="card linha toque" href="#/perfil" style="display:flex"><div class="cresce"><h3>Perfil e objetivo</h3><div class="sub">Peso, altura, objetivo, faixas e incrementos de carga</div></div><span class="sub">›</span></a>
  <a class="card linha toque" href="#/biblioteca" style="display:flex"><div class="cresce"><h3>Biblioteca de exercícios</h3><div class="sub">${todosEx().length} exercícios com imagens · criar novos</div></div><span class="sub">›</span></a>
  <div class="card"><h3>Backup</h3><p class="sub">Seus treinos ficam só neste celular. Exporte um backup de vez em quando (salve no Arquivos, iCloud ou envie por e-mail) para não perder nada se trocar de aparelho.</p><div class="grade-btn"><button class="btn pri" data-a="exportar">Exportar backup</button><button class="btn" data-a="importar">Importar backup</button></div><input type="file" id="arq-import" accept="application/json,.json" hidden></div>
  <div class="card"><h3>Instalar no iPhone</h3><p class="sub">Abra este endereço no Safari, toque em Compartilhar (quadrado com seta) e depois em “Adicionar à Tela de Início”. O app passa a abrir em tela cheia e funciona sem internet.</p></div>
  <div class="card"><h3>Sobre</h3><p class="sub">Treino 365 · versão 1.1<br>Imagens dos exercícios: Free Exercise DB (domínio público).<br>Calorias são estimativas aproximadas.</p><button class="btn bloco" data-a="ficha-vazia" style="margin-bottom:8px">Começar com ficha em branco</button><button class="btn perigo bloco" data-a="zerar">Apagar todos os dados</button></div>`;
  $('#arq-import').onchange = importar;
};
TELAS.perfil = () => {
  const p = E.perfil; const a = idade();
  topo('Perfil', '', `<a class="btn icone" href="#/mais">✕</a>`);
  $('#tela').innerHTML = `
  <div class="card"><label class="campo"><span>Nome</span><input type="text" data-p="nome" value="${esc(p.nome)}"></label>
  <div class="duas"><label class="campo"><span>Sexo</span><select data-p="sexo"><option value="M" ${p.sexo === 'M' ? 'selected' : ''}>Masculino</option><option value="F" ${p.sexo === 'F' ? 'selected' : ''}>Feminino</option></select></label><label class="campo"><span>Nascimento${a != null ? ` (${a} anos)` : ''}</span><input type="date" data-p="nascimento" value="${esc(p.nascimento)}"></label></div>
  <div class="duas"><label class="campo"><span>Altura (cm)</span><input type="number" inputmode="numeric" data-p="altura" value="${esc(p.altura ?? '')}"></label><label class="campo"><span>Peso (kg)</span><input type="number" inputmode="decimal" data-p="peso" value="${esc(p.peso ?? '')}"></label></div></div>
  <h2>Objetivo</h2><div class="card"><div class="chips">${Object.entries(OBJETIVOS).map(([k, v]) => `<button class="chip ${p.objetivo === k ? 'on' : ''}" data-a="objetivo" data-o="${k}">${v}</button>`).join('')}</div>
  <p class="sub">A faixa de repetições do objetivo vale para todos os exercícios que não têm faixa personalizada na ficha.</p>
  ${Object.entries(OBJETIVOS).map(([k, v]) => `<div class="tres" style="align-items:end"><div style="padding-bottom:12px"><b>${v}</b></div><label class="campo"><span>Mín.</span><input type="number" inputmode="numeric" data-f="${k}" data-m="min" value="${E.faixas[k].min}"></label><label class="campo"><span>Máx.</span><input type="number" inputmode="numeric" data-f="${k}" data-m="max" value="${E.faixas[k].max}"></label></div>`).join('')}</div>
  <h2>Quanto a carga sobe</h2><div class="card"><p class="sub">Usado na sugestão de “subir carga”.</p>${['maquina', 'halter', 'barra', 'cabo', 'corpo'].map(k => `<label class="campo"><span>${EQUIP[k]} (kg)</span><input type="number" inputmode="decimal" step="0.5" data-inc="${k}" value="${E.incrementos[k]}"></label>`).join('')}</div>`;
  // salva a cada tecla (input) — no iPhone o "change" só dispara ao sair do campo, e fechar o app antes disso perdia o dado
  const gp = el => { const k = el.dataset.p; E.perfil[k] = ['altura', 'peso'].includes(k) ? num(el.value) : el.value; salvar(); };
  const gf = el => { const v = num(el.value); if (v) { E.faixas[el.dataset.f][el.dataset.m] = v; salvar(); } };
  const gi = el => { const v = num(el.value); if (v != null) { E.incrementos[el.dataset.inc] = v; salvar(); } };
  $('#tela').querySelectorAll('[data-p]').forEach(el => { el.oninput = () => gp(el); el.onchange = () => { gp(el); aviso('Salvo'); if (el.dataset.p === 'nascimento') render(); }; });
  $('#tela').querySelectorAll('[data-f]').forEach(el => { el.oninput = () => gf(el); el.onchange = () => { gf(el); aviso('Salvo'); }; });
  $('#tela').querySelectorAll('[data-inc]').forEach(el => { el.oninput = () => gi(el); el.onchange = () => { gi(el); aviso('Salvo'); }; });
};
let bibGrupo = 'Todos';
TELAS.biblioteca = () => {
  topo('Biblioteca', `${todosEx().length} exercícios`, `<a class="btn icone" href="#/mais">✕</a>`);
  $('#tela').innerHTML = `<div class="busca"><input type="search" id="bib-q" placeholder="Buscar exercício…"></div><div class="chips" id="bib-g"></div><div id="bib-l"></div><button class="btn bloco" data-a="novo-ex" style="margin-top:10px">+ Criar exercício</button>`;
  const lista = () => {
    const q = $('#bib-q').value.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    $('#bib-g').innerHTML = grupos().map(g => `<button class="chip ${g === bibGrupo ? 'on' : ''}" data-a="bib-grupo" data-g="${esc(g)}">${esc(g)}</button>`).join('');
    const l = todosEx().filter(x => (bibGrupo === 'Todos' || x.grupo === bibGrupo) && x.nome.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').includes(q));
    $('#bib-l').innerHTML = `<div class="card">${l.map(x => `<div class="ex" data-a="ver-ex" data-ex="${esc(x.id)}">${img(x)}<div class="cresce"><div>${esc(x.nome)}</div><div class="sub peq">${esc(x.grupo)} · ${esc(EQUIP[x.equip] || '')}</div></div></div>`).join('') || '<div class="vazio-msg">Nada encontrado</div>'}</div>`;
  };
  TELAS.biblioteca.lista = lista; $('#bib-q').oninput = lista; lista();
};
function folhaVerEx(id) {
  const ex = exPorId(id);
  abrirFolha(`${ex.img && ex.img.length ? `<div class="anim"><img src="${esc(ex.img[0])}" alt="">${ex.img[1] ? `<img class="b" src="${esc(ex.img[1])}" alt="">` : ''}</div>` : ''}<h2>${esc(ex.nome)}</h2><div class="sub">${esc(ex.grupo)} · ${esc(EQUIP[ex.equip] || '')}</div><p class="sub">As imagens alternam entre o início e o fim do movimento.</p><div class="grade-btn"><a class="btn" href="#/evolucao/${encodeURIComponent(id)}" data-a="fechar">Ver evolução</a><button class="btn" data-a="fechar">Fechar</button></div>${id.startsWith('meu-') ? `<button class="btn perigo bloco" data-a="apagar-custom" data-ex="${esc(id)}">Apagar exercício criado</button>` : ''}`);
}
function folhaNovoEx() {
  const gs = grupos().filter(g => g !== 'Todos');
  abrirFolha(`<h2 style="margin-top:0">Novo exercício</h2><label class="campo"><span>Nome</span><input type="text" id="n-nome"></label><label class="campo"><span>Grupo muscular</span><select id="n-grupo">${gs.map(g => `<option>${esc(g)}</option>`).join('')}</select></label><div class="duas"><label class="campo"><span>Equipamento</span><select id="n-equip">${Object.entries(EQUIP).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select></label><label class="campo"><span>Registro</span><select id="n-tipo"><option value="carga">Carga e reps</option><option value="corpo">Só repetições</option><option value="tempo">Tempo (s)</option><option value="cardio">Cardio (min e km)</option></select></label></div><div class="grade-btn"><button class="btn" data-a="fechar">Cancelar</button><button class="btn pri" data-a="salvar-novo-ex">Criar</button></div>`);
}

// ---------- backup ----------
async function exportar() {
  const nome = `treino365-backup-${hojeIso()}.json`; const blob = new Blob([JSON.stringify(E, null, 1)], { type: 'application/json' });
  const f = new File([blob], nome, { type: 'application/json' });
  if (navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f], title: 'Backup Treino 365' }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = nome; document.body.appendChild(a); a.click(); a.remove();
}
function importar(e) {
  const f = e.target.files[0]; if (!f) return;
  f.text().then(t => { const o = JSON.parse(t); if (!o.treinos || !o.dias) throw new Error('arquivo inválido'); if (!confirm('Substituir os dados deste celular pelo backup?')) return; E = o; migrar(); salvar(); aviso('Backup restaurado'); location.hash = '#/hoje'; render(); }).catch(err => alert('Não consegui ler o backup: ' + err.message));
}


// ---------- arrastar para o lado (trocar/excluir só hoje) ----------
const ABRE = 168; let sw = null, ultimoSwipe = 0;
function fecharSwipes(exceto) { document.querySelectorAll('.sw-frente').forEach(f => { if (f !== exceto) { f.style.transform = ''; f.classList.remove('aberto'); } }); }
document.addEventListener('touchstart', e => {
  const f = e.target.closest('.sw-frente'); if (!f) { if (!e.target.closest('.sw-acoes')) fecharSwipes(); return; }
  const t = e.touches[0]; sw = { f, x: t.clientX, y: t.clientY, base: f.classList.contains('aberto') ? -ABRE : 0, dx: 0, dir: null };
  f.style.transition = 'none';
}, { passive: true });
document.addEventListener('touchmove', e => {
  if (!sw) return; const t = e.touches[0]; const dx = t.clientX - sw.x, dy = t.clientY - sw.y;
  if (!sw.dir) { if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return; sw.dir = Math.abs(dx) > Math.abs(dy) ? 'h' : 'v'; if (sw.dir === 'h') fecharSwipes(sw.f); }
  if (sw.dir !== 'h') return;
  e.preventDefault(); sw.dx = dx; sw.f.style.transform = `translateX(${Math.max(-ABRE - 30, Math.min(0, sw.base + dx))}px)`;
}, { passive: false });
document.addEventListener('touchend', () => {
  if (!sw) return; const { f, base, dx, dir } = sw; sw = null; f.style.transition = '';
  if (dir !== 'h') return;
  ultimoSwipe = Date.now(); const abrir = base + dx < -ABRE / 2.5;
  f.classList.toggle('aberto', abrir); f.style.transform = abrir ? `translateX(${-ABRE}px)` : '';
});

// ---------- ações (delegação de cliques) ----------
document.addEventListener('click', e => {
  if (Date.now() - ultimoSwipe < 350) return;
  const aberta = e.target.closest('.sw-frente.aberto'); if (aberta) { fecharSwipes(); return; }
  const el = e.target.closest('[data-a]'); if (!el) return;
  const a = el.dataset.a; const d = $('#tela').dataset.data || hojeIso();
  const acoes = {
    'fechar': () => fecharFolha(),
    'escolher': () => { const r = diaGarantido(d); r.treinoId = el.dataset.t; r.status = r.status === 'naotreinou' ? null : r.status; salvar(); render(); },
    'trocar-treino': () => { const r = diaGarantido(d); r.treinoId = null; r.itens = null; if (r.status === 'treinou' && !Object.keys(r.ex).length) r.status = null; salvar(); render(); },
    'checkin-simples': () => { const r = diaGarantido(d); r.status = 'treinou'; r.treinoId = r.treinoId || r.planejadoId || null; salvar(); aviso('Check-in feito 💪'); render(); },
    'nao-treinei': () => { const r = diaGarantido(d); r.status = 'naotreinou'; r.treinoId = null; salvar(); render(); },
    'desfazer-status': () => { const r = diaGarantido(d); r.status = null; salvar(); render(); },
    'concluir': () => { marcarTreinou(d); salvar(); aviso('Treino concluído 💪'); render(); },
    'logar': () => folhaLogar(d, el.dataset.ex, el.dataset.item),
    'add-serie': () => { const ls = lerSeries(); const u = ls[ls.length - 1] || {}; $('#sets').insertAdjacentHTML('beforeend', linhaSerie(ls.length, { kg: u.kg, seg: u.seg }, el.dataset.tipo)); },
    'rm-serie': () => { el.closest('.serie').remove(); document.querySelectorAll('#sets .serie .n').forEach((n, i) => n.textContent = i + 1); },
    'salvar-ex': () => {
      const exId = el.dataset.ex, dd = el.dataset.d, ex = exPorId(exId); const r = diaGarantido(dd);
      if (ex.tipo === 'cardio') { const c = calcCardio(exId, $('#c-min').value, $('#c-km').value); r.ex[exId] = { cardio: { min: num($('#c-min').value), km: num($('#c-km').value), kcal: c.kcal ? Math.round(c.kcal) : null } }; }
      else r.ex[exId] = { sets: lerSeries().filter(s => s.reps != null || s.seg != null || s.kg != null) };
      if (registroTemDados(r.ex[exId])) marcarTreinou(dd); else delete r.ex[exId];
      salvar(); fecharFolha(); aviso('Registrado'); render();
    },
    'apagar-ex': () => { const r = diaGarantido(el.dataset.d); delete r.ex[el.dataset.ex]; salvar(); fecharFolha(); render(); },
    'add-ex-dia': () => abrirSeletor(id => { const ex = exPorId(id); itensDiaEditaveis(d).push(it(id, ex.tipo === 'cardio' ? 1 : 3, ex.tipo === 'cardio' ? '20 min' : ex.tipo === 'tempo' ? '30 s' : String(faixaDe(null).max), ex.tipo === 'cardio' ? { min: 20 } : ex.tipo === 'tempo' ? { seg: 30 } : {})); const r = diaGarantido(d); if (!r.treinoId) r.treinoId = '_livre'; salvar(); fecharFolha(); render(); aviso('Adicionado ao treino de hoje'); }),
    'dia-rm': () => { const its = itensDiaEditaveis(d); const i = its.find(x => x.uid === el.dataset.item); if (!i) return; const r = diaGarantido(d); if (r.ex[i.exId] && registroTemDados(r.ex[i.exId]) && !confirm('Esse exercício já tem séries registradas hoje. Excluir mesmo assim?')) { fecharSwipes(); return; } r.itens = its.filter(x => x.uid !== i.uid); if (!r.itens.some(x => x.exId === i.exId)) delete r.ex[i.exId]; salvar(); fecharFolha(); render(); aviso('Removido só de hoje'); },
    'dia-trocar': () => { const u = el.dataset.item; fecharFolha(); abrirSeletor(id => { const i = itensDiaEditaveis(d).find(x => x.uid === u); if (!i) return; const r = diaGarantido(d); if (r.ex[i.exId] && !registroTemDados(r.ex[i.exId])) delete r.ex[i.exId]; i.exId = id; i.carga = null; i.aquec = ''; i.obs = ''; salvar(); fecharFolha(); render(); aviso('Trocado só hoje'); }); },
    'dia-restaurar': () => { const r = diaGarantido(d); r.itens = null; salvar(); render(); },
    'sel-grupo': () => { seletorGrupo = el.dataset.g; listaSeletor(); },
    'sel-ex': () => seletorCallback && seletorCallback(el.dataset.ex),
    'mover': () => { const t = treino(el.dataset.t), k = Number(el.dataset.k), j = k + Number(el.dataset.dir); if (j < 0 || j >= t.itens.length) return; [t.itens[k], t.itens[j]] = [t.itens[j], t.itens[k]]; salvar(); render(); },
    'editar-item': () => folhaItem(el.dataset.t, el.dataset.item),
    'salvar-item': () => {
      const t = treino(el.dataset.t), i = t.itens.find(x => x.uid === el.dataset.item), ex = exPorId(i.exId);
      if (ex.tipo === 'cardio') { i.min = num($('#i-min').value); i.reps = i.min ? `${fmt(i.min)} min` : ''; }
      else { i.series = num($('#i-series').value) || i.series; if (ex.tipo === 'tempo') { i.seg = num($('#i-reps').value); i.reps = i.seg ? `${i.seg} s` : ''; } else i.reps = $('#i-reps').value.trim() || i.reps; }
      if ($('#i-modo')) { i.faixa = $('#i-modo').value === 'custom' ? { min: num($('#i-fmin').value) || 8, max: num($('#i-fmax').value) || 12 } : null; i.carga = num($('#i-carga').value); i.aquec = $('#i-aquec').value.trim(); }
      i.obs = $('#i-obs').value.trim(); salvar(); fecharFolha(); render();
    },
    'rm-item': () => { const t = treino(el.dataset.t); if (!confirm('Remover este exercício do treino?')) return; t.itens = t.itens.filter(x => x.uid !== el.dataset.item); salvar(); fecharFolha(); render(); },
    'trocar-ex-item': () => { const tId = el.dataset.t, u = el.dataset.item; abrirSeletor(id => { const i = treino(tId).itens.find(x => x.uid === u); i.exId = id; salvar(); fecharFolha(); render(); }); },
    'add-ex-treino': () => { const tId = el.dataset.t; abrirSeletor(id => { const ex = exPorId(id); const n = it(id, ex.tipo === 'cardio' ? 1 : 3, ex.tipo === 'cardio' ? '20 min' : ex.tipo === 'tempo' ? '30 s' : String(faixaDe(null).max), ex.tipo === 'cardio' ? { min: 20 } : ex.tipo === 'tempo' ? { seg: 30 } : {}); treino(tId).itens.push(n); salvar(); fecharFolha(); render(); folhaItem(tId, n.uid); }); },
    'novo-treino': () => { const usadas = E.treinos.map(t => t.id); const L = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').find(x => !usadas.includes(x)); E.treinos.push({ id: L, titulo: 'Novo treino', itens: [] }); salvar(); location.hash = `#/ficha/${L}`; },
    'apagar-treino': () => { if (!confirm(`Apagar o treino ${el.dataset.t}? O histórico já registrado continua.`)) return; E.treinos = E.treinos.filter(t => t.id !== el.dataset.t); for (let w = 0; w < 7; w++) if (E.semana[w] === el.dataset.t) E.semana[w] = null; salvar(); location.hash = '#/ficha'; },
    'objetivo': () => { E.perfil.objetivo = el.dataset.o; salvar(); render(); },
    'bib-grupo': () => { bibGrupo = el.dataset.g; TELAS.biblioteca.lista(); },
    'ver-ex': () => folhaVerEx(el.dataset.ex),
    'novo-ex': () => folhaNovoEx(),
    'salvar-novo-ex': () => { const nome = $('#n-nome').value.trim(); if (!nome) return; E.exCustom.push({ id: 'meu-' + uid(), nome, grupo: $('#n-grupo').value, equip: $('#n-equip').value, tipo: $('#n-tipo').value, img: [] }); salvar(); fecharFolha(); aviso('Exercício criado'); render(); },
    'apagar-custom': () => { E.exCustom = E.exCustom.filter(x => x.id !== el.dataset.ex); salvar(); fecharFolha(); render(); },
    'ficha-vazia': () => { if (!confirm('Trocar a ficha atual por uma ficha em branco (só o Treino A, sem exercícios)? O histórico registrado continua.')) return; E.treinos = [{ id: 'A', titulo: 'Novo treino', itens: [] }]; E.semana = { 0: null, 1: null, 2: null, 3: null, 4: null, 5: null, 6: null }; salvar(); location.hash = '#/ficha/A'; },
    'exportar': () => exportar(),
    'importar': () => $('#arq-import').click(),
    'zerar': () => { if (confirm('Apagar todos os treinos e voltar à ficha inicial? Isso não pode ser desfeito.')) { E = estadoNovo(); E.inicio = hojeIso(); salvar(); location.hash = '#/hoje'; render(); } },
  };
  if (acoes[a]) { if (el.tagName === 'BUTTON') e.preventDefault(); acoes[a](); }
});

// ---------- início ----------
if (!E.inicio) { E.inicio = hojeIso(); salvar(); } // dias antes do 1º uso não contam como falta
render();
// salva também quando o app vai para segundo plano ou é fechado
const salvarCampoAtivo = () => { const a = document.activeElement; if (a && a.matches && a.matches('input,select,textarea')) a.dispatchEvent(new Event('input', { bubbles: true })); salvar(); };
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') salvarCampoAtivo(); });
window.addEventListener('pagehide', salvarCampoAtivo);
if ('serviceWorker' in navigator && location.protocol === 'https:') {
  const tinha = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register('sw.js').then(r => r.update()).catch(() => {});
  // quando sai versão nova do app, recarrega uma vez para usá-la
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (tinha && !window.__recarregou) { window.__recarregou = true; location.reload(); } });
}
