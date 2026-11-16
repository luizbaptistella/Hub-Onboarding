// Integridade do handoff: flow.json, pastas de tela, specs, componentes e marcação.
// Não abre navegador. Cada teste junta todas as violações e falha com a lista completa,
// para que um único erro não esconda os outros.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const handoffDir = path.join(root, 'handoff');
const flow = JSON.parse(readFileSync(path.join(handoffDir, 'flow.json'), 'utf8'));
const nodes = flow.nodes;
const edges = flow.edges;
const byCode = new Map(nodes.map((n) => [n.code, n]));
const screens = nodes.filter((n) => n.type !== 'decision');
const folderToCode = new Map(screens.filter((n) => n.folder).map((n) => [n.folder, n.code]));

// Variante desktop: código com sufixo -D (ex.: ENT-01-D), mesma tela de ENT-01 em outro dispositivo.
const isDesktopVariant = (n) => /-D$/.test(n.code);
const baseOf = (n) => n.code.replace(/-D$/, '');

// Mesma semântica de build-tools/build.py: uma saída que vai para uma decisão é expandida
// nas saídas da decisão, e o mesmo vale para entradas. Os contadores inputs/outputs e as
// seções Entradas/Saídas de cada spec são calculados assim, então a comparação também é.
const isDecision = (code) => byCode.get(code)?.type === 'decision';
function effectiveOuts(code) {
  const outs = [];
  for (const e of edges) {
    if (e.src !== code) continue;
    if (isDecision(e.dst)) {
      for (const d of edges) if (d.src === e.dst) outs.push(d);
    } else {
      outs.push(e);
    }
  }
  return outs;
}
function effectiveIns(code) {
  const ins = [];
  for (const e of edges) {
    if (e.dst !== code) continue;
    if (isDecision(e.src)) {
      for (const d of edges) if (d.dst === e.src) ins.push(d);
    } else {
      ins.push(e);
    }
  }
  return ins;
}

// Caminho relativo à raiz do repositório. Sem caminho, devolve '' (que nunca existe),
// para que um campo vazio não aponte para a própria raiz e passe como "existente".
const fileOf = (p) => (p ? path.join(root, p) : '');
const readText = (p) => readFileSync(p, 'utf8');

// Códigos de tela ou decisão (ex.: BEN-02, DEC-10).
// Aceita códigos com segmentos de letras, como FAM-G2-0 e FAM-G2-CIN-1.
const CODE = /\b([A-Z]{2,4}-[A-Z0-9-]*\d(?:-D)?)\b/;

// Extrai os códigos ligados numa seção de entradas ('in') ou saídas ('out') do spec.
// Aceita os três formatos que existem no handoff:
//   "## 7. Entradas" / "## 8. Saídas"           (formato com numeração)
//   "## Entradas" / "## Saídas"                  (formato curto)
//   "## Entradas e saídas" com "**Entradas" e "**Saídas" em negrito (formato combinado)
// Retorna null quando o spec não tem nenhuma dessas seções.
function linkedCodes(specText, direction) {
  const isIn = direction === 'in';
  // "Entradas e saídas" (formato combinado) não pode casar com o cabeçalho "Entradas" curto.
  const headingRe = isIn ? /^## (?:\d+\. )?Entradas(?! e saídas)\b.*$/m : /^## (?:\d+\. )?Saídas\b.*$/m;
  let section = null;
  const h = specText.match(headingRe);
  if (h) {
    const rest = specText.slice(h.index + h[0].length);
    const end = rest.search(/\n## /);
    section = end < 0 ? rest : rest.slice(0, end);
  } else {
    const combined = specText.match(/^## (?:\d+\. )?Entradas e saídas.*$/m);
    if (combined) {
      const body = specText.slice(combined.index + combined[0].length);
      const endSec = body.search(/\n## /);
      const whole = endSec < 0 ? body : body.slice(0, endSec);
      const inStart = whole.indexOf('**Entradas');
      const outStart = whole.indexOf('**Saídas');
      if (inStart >= 0 || outStart >= 0) {
        if (isIn) section = inStart >= 0 ? whole.slice(inStart, outStart > inStart ? outStart : undefined) : '';
        else section = outStart >= 0 ? whole.slice(outStart) : '';
      } else if (/^\|\s*De\s*\|/m.test(whole) && !/^\|\s*Para\s*\|/m.test(whole)) {
        // Só tabela "De": a seção lista entradas e não traz saídas.
        section = isIn ? whole : '';
      } else if (/^\|\s*Para\s*\|/m.test(whole) && !/^\|\s*De\s*\|/m.test(whole)) {
        section = isIn ? '' : whole;
      }
    }
  }
  if (section === null) return null;
  // A subseção desktop (variantes -D) tem outra regra e é conferida no próprio teste.
  const desk = section.indexOf('**Desktop (variantes -D)**');
  if (desk >= 0) section = section.slice(0, desk);
  const codes = new Set();
  for (const line of section.split('\n')) {
    if (!line.startsWith('|') || /^\|[\s-|]+\|$/.test(line)) continue;
    const firstCell = line.split('|')[1] ?? '';
    // Link para outro spec: o código vem da pasta do link, porque o nome exibido pode começar
    // com outro código (ex.: "FAM-G2 · CIN · ..." aponta para FAM-G2-cin-tutorial-frente).
    const link = firstCell.match(/\]\(\.\.\/([^/]+)\/spec\.md\)/);
    if (link && folderToCode.has(link[1])) {
      codes.add(folderToCode.get(link[1]));
      continue;
    }
    const m = firstCell.match(CODE);
    if (m) codes.add(m[1]);
  }
  return [...codes];
}

test('flow.json: códigos são únicos e cada tela tem pasta, spec, componentes e variantes', () => {
  const problems = [];
  const seen = new Set();
  for (const n of nodes) {
    if (seen.has(n.code)) problems.push(`código duplicado: ${n.code}`);
    seen.add(n.code);
  }
  for (const n of screens) {
    // Variante desktop (-D) não tem pasta própria: usa a pasta e os componentes da tela base.
    if (isDesktopVariant(n)) {
      if (!byCode.has(baseOf(n))) problems.push(`${n.code}: tela base ${baseOf(n)} não existe`);
      for (const v of n.variants ?? []) {
        if (!existsSync(fileOf(v.file))) problems.push(`${n.code}: variante "${v.id}" sem arquivo (${v.file})`);
      }
      continue;
    }
    const folder = path.join(handoffDir, n.folder ?? '');
    if (!n.folder || !existsSync(folder) || !statSync(folder).isDirectory()) {
      problems.push(`${n.code}: pasta não encontrada (${n.folder})`);
      continue;
    }
    if (!existsSync(fileOf(n.spec))) problems.push(`${n.code}: spec não encontrado (${n.spec})`);
    for (const v of n.variants ?? []) {
      if (!existsSync(fileOf(v.file))) problems.push(`${n.code}: variante "${v.id}" sem arquivo (${v.file})`);
    }
    // components.json é obrigatório quando a tela tem marcação. Sem marcação, não há o que extrair.
    const temMarcacao = (n.variants ?? []).some((v) => existsSync(fileOf(v.file)));
    if (temMarcacao && !existsSync(fileOf(n.components))) {
      problems.push(`${n.code}: tem marcação mas não tem components.json (${n.components ?? 'sem caminho'})`);
    }
  }
  assert.deepEqual(problems, [], `${problems.length} problema(s) de pasta/arquivo:\n${problems.join('\n')}`);
});

test('flow.json: toda aresta aponta para nós existentes e tem id único', () => {
  const problems = [];
  const ids = new Set();
  for (const e of edges) {
    if (ids.has(e.id)) problems.push(`id de aresta duplicado: ${e.id}`);
    ids.add(e.id);
    if (!byCode.has(e.src)) problems.push(`${e.id}: origem inexistente ${e.src}`);
    if (!byCode.has(e.dst)) problems.push(`${e.id}: destino inexistente ${e.dst}`);
  }
  assert.deepEqual(problems, [], `${problems.length} aresta(s) quebrada(s):\n${problems.join('\n')}`);
});

// inputs e outputs são o número de arestas que chegam e saem do nó. É a definição dos geradores
// em build-tools (acesso, estrangeiro, beneficio, reorg-doc-bio) e a que o hub mostra como "ligações".
// As tabelas Entradas/Saídas dos specs usam outra conta (decisões expandidas), conferida nos testes seguintes.
test('flow.json: inputs e outputs de cada nó são o número de arestas que chegam e saem', () => {
  const problems = [];
  for (const n of nodes) {
    const ins = edges.filter((e) => e.dst === n.code).length;
    const outs = edges.filter((e) => e.src === n.code).length;
    if (n.inputs !== ins) problems.push(`${n.code}: inputs=${n.inputs}, arestas de entrada=${ins}`);
    if (n.outputs !== outs) problems.push(`${n.code}: outputs=${n.outputs}, arestas de saída=${outs}`);
  }
  assert.deepEqual(problems, [], `${problems.length} contagem(ns) divergente(s):\n${problems.join('\n')}`);
});

test('spec: as saídas listadas em cada tela batem com as arestas do flow', () => {
  const problems = [];
  for (const n of screens) {
    // Variante desktop compartilha o spec da tela base; a base é conferida por si só.
    if (isDesktopVariant(n)) continue;
    const text = existsSync(fileOf(n.spec)) ? readText(fileOf(n.spec)) : null;
    if (text === null) continue;
    const linked = linkedCodes(text, 'out');
    if (linked === null) continue; // cobertura medida no teste seguinte
    const flowOut = new Set(effectiveOuts(n.code).map((e) => e.dst));
    for (const t of linked) if (!flowOut.has(t)) problems.push(`${n.code} → ${t}: spec lista a saída, o flow não tem a aresta`);
    for (const t of flowOut) if (!linked.includes(t)) problems.push(`${n.code} → ${t}: aresta no flow, o spec não lista a saída`);
  }
  assert.deepEqual(problems, [], `${problems.length} divergência(s) de saída:\n${problems.join('\n')}`);
});

test('spec: as entradas listadas em cada tela batem com as arestas do flow', () => {
  const problems = [];
  for (const n of screens) {
    // Variante desktop compartilha o spec da tela base; a base é conferida por si só.
    if (isDesktopVariant(n)) continue;
    const text = existsSync(fileOf(n.spec)) ? readText(fileOf(n.spec)) : null;
    if (text === null) continue;
    const linked = linkedCodes(text, 'in');
    if (linked === null) continue;
    const flowIn = new Set(effectiveIns(n.code).map((e) => e.src));
    for (const o of linked) if (!flowIn.has(o)) problems.push(`${o} → ${n.code}: spec lista a entrada, o flow não tem a aresta`);
    for (const o of flowIn) if (!linked.includes(o)) problems.push(`${o} → ${n.code}: aresta no flow, o spec não lista a entrada`);
  }
  assert.deepEqual(problems, [], `${problems.length} divergência(s) de entrada:\n${problems.join('\n')}`);
});

// Cobertura: quantos specs ainda não têm seção de ligações reconhecível.
// Piso que só sobe: quando um spec ganhar a seção, aumente MIN_COM_LIGACOES.
// Medido em 155 telas (todas as telas do flow têm seção reconhecível).
const MIN_COM_LIGACOES = 155;
test('spec: cobertura das seções de entradas e saídas', () => {
  const semSecao = [];
  let com = 0;
  for (const n of screens) {
    if (!existsSync(fileOf(n.spec))) continue;
    const text = readText(fileOf(n.spec));
    if (linkedCodes(text, 'out') === null && linkedCodes(text, 'in') === null) semSecao.push(n.code);
    else com += 1;
  }
  assert.ok(com >= MIN_COM_LIGACOES, `${com} specs com seção de ligações (piso ${MIN_COM_LIGACOES}); sem seção: ${semSecao.join(', ')}`);
});

test('components.json: JSON válido, screen igual ao código, marcação existente e instances em lista', () => {
  const problems = [];
  for (const n of screens) {
    if (!existsSync(fileOf(n.components))) continue;
    let data;
    try {
      data = JSON.parse(readText(fileOf(n.components)));
    } catch (err) {
      problems.push(`${n.code}: components.json inválido (${err.message})`);
      continue;
    }
    // Tela reaproveitada (ex.: FAM-G2-1 usa a pasta de BIO-01, sem mudanças): a pasta pertence a outro código.
    const esperado = isDesktopVariant(n) ? baseOf(n) : (n.folder?.match(/^([A-Z]+-\d+)/)?.[1] ?? n.code);
    if (data.screen !== esperado) problems.push(`${n.code}: components.json diz screen="${data.screen}", esperado "${esperado}"`);
    if (data.markup && !existsSync(fileOf(data.markup))) problems.push(`${n.code}: marcação ausente (${data.markup})`);
    if (!Array.isArray(data.instances)) problems.push(`${n.code}: instances não é uma lista`);
  }
  assert.deepEqual(problems, [], `${problems.length} problema(s) em components.json:\n${problems.join('\n')}`);
});

test('handoff: nenhum link absoluto file:///Users/ (AGENTS.md)', () => {
  const hits = [];
  const walk = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(p);
      else if (/\.(md|html|json)$/.test(entry.name) && readText(p).includes('file:///Users/')) {
        hits.push(path.relative(root, p));
      }
    }
  };
  walk(handoffDir);
  assert.deepEqual(hits, [], `${hits.length} arquivo(s) com link absoluto:\n${hits.join('\n')}`);
});

test('spec: a subseção Desktop de cada tela base lista as arestas das variantes -D', () => {
  const problems = [];
  const bases = new Set(edges.flatMap((e) => [e.src, e.dst]).filter((c) => /-D$/.test(c)).map((c) => c.replace(/-D$/, '')));
  for (const b of bases) {
    const node = byCode.get(b);
    if (!node || !existsSync(fileOf(node.spec))) { problems.push(`${b}: tela base sem spec`); continue; }
    const text = readText(fileOf(node.spec));
    const i = text.indexOf('**Desktop (variantes -D)**');
    if (i < 0) { problems.push(`${b}: falta a subseção Desktop`); continue; }
    const rest = text.slice(i);
    const endAt = rest.search(/\n## /);
    const block = endAt < 0 ? rest : rest.slice(0, endAt);
    const listed = new Set();
    for (const line of block.split('\n')) {
      if (!line.startsWith('|') || /^\|[\s-|]+\|$/.test(line) || /^\| De /.test(line)) continue;
      const cells = line.split('|').slice(1, -1).map((c) => c.trim());
      if (cells.length >= 2) listed.add(`${cells[0]}>${cells[1]}`);
    }
    const expected = new Set(edges.filter((e) => e.src.replace(/-D$/, '') === b || e.dst.replace(/-D$/, '') === b)
      .filter((e) => /-D$/.test(e.src) || /-D$/.test(e.dst)).map((e) => `${e.src}>${e.dst}`));
    for (const x of expected) if (!listed.has(x)) problems.push(`${b}: ligação ${x} do flow não está na subseção Desktop`);
    for (const x of listed) if (!expected.has(x)) problems.push(`${b}: ${x} na subseção Desktop, mas não existe no flow`);
  }
  assert.deepEqual(problems, [], `${problems.length} divergência(s) desktop:\n${problems.join('\n')}`);
});
