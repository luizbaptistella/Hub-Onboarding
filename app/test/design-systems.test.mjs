import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { createApp } from '../src/server.mjs';
import { handleApi } from '../src/api.mjs';
import { loadDesignSystems, parseManifesto, DEFAULT_DESIGN_SYSTEM } from '../src/design-systems.mjs';
import { parseBundleNamespace } from '../src/ds.mjs';
import { loadHub } from '../../mcp-server/src/hub.mjs';
import { handoffDir } from '../../mcp-server/src/handoff-path.mjs';

const hub = await loadHub(handoffDir);
const handoff = { dir: hub.dir, decisions: hub.decisions, componentDocs: hub.componentDocs };
// ellena-hub/ (dono de handoff/, design-system/, ds/ e design-system-backoffice/).
const hubRoot = path.resolve(handoffDir, '..');

// Raízes temporárias: cada uma tem pastas com design_system.md e os arquivos que o manifesto aponta.
const temporarias = [];
async function raizTemporaria(pastas) {
  const root = await mkdtemp(path.join(os.tmpdir(), 'ds-hub-'));
  temporarias.push(root);
  for (const [pasta, { manifesto, arquivos }] of Object.entries(pastas)) {
    await mkdir(path.join(root, pasta), { recursive: true });
    await writeFile(path.join(root, pasta, 'design_system.md'), manifesto);
    for (const [nome, conteudo] of Object.entries(arquivos)) await writeFile(path.join(root, pasta, nome), conteudo);
  }
  return root;
}

// Um design system que não existe no repositório, no formato onboarding (bundle com namespace próprio).
const ARQUIVOS_ACME = {
  'tokens.css': ':root { --acme-brand: #123456; --acme-gap: 8px; } [data-theme="dark"] { --acme-brand: #abcdef; }',
  'bundle.js': '/* @ds-bundle: {"format":4,"namespace":"AcmeDS","components":[{"name":"Botao"}]} */\nwindow.AcmeDS = {};',
  'regras.md': '## Pontos de atenção\n\n1. **Teste** — nada a ver\n',
};
function manifestoAcme(trocar = {}) {
  const meta = {
    id: 'acme', nome: 'Acme · Teste', formato: 'onboarding', bundle: 'bundle.js', regras: 'regras.md',
    rotulo_convencoes: 'Regras da Acme', rotulo_atencao: 'Atenção', rotulo_decisoes: 'Decisões', ...trocar,
  };
  const linhas = Object.entries(meta).filter(([, v]) => v !== undefined).map(([k, v]) => `${k}: ${v}`);
  return `---\n${linhas.join('\n')}\n---\n\n# Acme\n\n## Tokens\n\n- tokens.css\n`;
}
const acmeDe = (trocar) => ({ manifesto: manifestoAcme(trocar), arquivos: ARQUIVOS_ACME });

let server, base;
before(async () => {
  server = await createApp();
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  base = `http://127.0.0.1:${server.address().port}`;
});
after(async () => {
  server.close();
  await Promise.all(temporarias.map((root) => rm(root, { recursive: true, force: true })));
});

test('manifesto: front matter, chaves e lista de tokens com título opcional', () => {
  const r = parseManifesto([
    '---', 'id: x', 'nome: X', 'formato: backoffice', 'bundle: b.js', 'regras: r.md',
    'rotulo_convencoes: a', 'rotulo_atencao: b', 'rotulo_decisoes: c', '---', '', '## Tokens', '', '- t/a.css — Grupo A', '- t/b.css', '',
  ].join('\n'), 'x/design_system.md');
  assert.equal(r.meta.id, 'x');
  assert.deepEqual(r.tokens, [{ file: 't/a.css', titulo: 'Grupo A' }, { file: 't/b.css', titulo: null }]);
});

test('registro padrão: Palmeiras é o padrão, Backoffice vem depois; só o Palmeiras tem prévia', async () => {
  const all = await loadDesignSystems({ hubRoot, handoff });
  assert.equal(all.defaultId, DEFAULT_DESIGN_SYSTEM);
  assert.deepEqual(all.list.map((d) => d.id), ['palmeiras', 'backoffice']);
  const pal = all.get('palmeiras');
  assert.equal(pal.preview.namespace, 'PalmeirasOnboarding');
  assert.equal(pal.preview.script, '/hub/ds/bundle.js');
  assert.ok(pal.preview.styles.includes('/hub/design-system/tokens-onboarding.css'));
  assert.ok(pal.preview.styles.includes('/hub/ds/bundle.css'));
  assert.equal(pal.rules.labels.decisions, 'Decisões do fluxo');
  const bo = all.get('backoffice');
  assert.equal(bo.preview, null);
  assert.equal(bo.defaultTheme, 'dark');
  assert.equal(bo.rules.labels.attention, 'Ressalvas do DS');
  assert.equal(all.get('inexistente'), null);
});

test('um terceiro DS entra só com a pasta e o design_system.md, sem código', async () => {
  const root = await raizTemporaria({ acme: acmeDe() });
  const all = await loadDesignSystems({ hubRoot: root, handoff });
  const ds = all.get('acme');
  assert.equal(ds.name, 'Acme · Teste');
  assert.equal(ds.tokens.total, 2);
  assert.equal(ds.defaultTheme, ds.tokens.themes[0].id);
  assert.equal(ds.preview.namespace, 'AcmeDS');
  assert.equal(ds.preview.script, '/hub/acme/bundle.js');
  assert.deepEqual(ds.preview.styles, ['/hub/acme/tokens.css']);
  assert.equal(ds.rules.labels.conventions, 'Regras da Acme');
  assert.equal(all.defaultId, 'acme', 'sem o Palmeiras na raiz, o primeiro vira o padrão');
});

test('manifesto inválido falha ao iniciar, com o arquivo e o motivo', async () => {
  const semArquivo = { acme: { manifesto: manifestoAcme(), arquivos: { 'bundle.js': ARQUIVOS_ACME['bundle.js'], 'regras.md': ARQUIVOS_ACME['regras.md'] } } };
  await assert.rejects(loadDesignSystems({ hubRoot: await raizTemporaria(semArquivo), handoff }), /acme\/design_system\.md: arquivo não encontrado: tokens\.css/);

  await assert.rejects(loadDesignSystems({ hubRoot: await raizTemporaria({ a: acmeDe(), b: acmeDe() }), handoff }), /id repetido: acme \(b\/design_system\.md\)/);
  await assert.rejects(loadDesignSystems({ hubRoot: await raizTemporaria({ acme: acmeDe({ bundle: '../../fora.js' }) }), handoff }), /caminho fora do hub/);
  await assert.rejects(loadDesignSystems({ hubRoot: await raizTemporaria({ acme: acmeDe({ tokne: 'x' }) }), handoff }), /chave desconhecida "tokne"/);
  await assert.rejects(loadDesignSystems({ hubRoot: await raizTemporaria({ acme: acmeDe({ formato: 'xpto' }) }), handoff }), /formato desconhecido "xpto"/);
  await assert.rejects(loadDesignSystems({ hubRoot: await raizTemporaria({ acme: acmeDe({ tema_padrao: 'nao-existe' }) }), handoff }), /tema_padrao "nao-existe" não existe/);
  await assert.rejects(loadDesignSystems({ hubRoot: await raizTemporaria({ acme: acmeDe({ id: undefined }) }), handoff }), /falta "id"/);
  const semTokens = { acme: { manifesto: manifestoAcme().replace('## Tokens', '## Outra'), arquivos: ARQUIVOS_ACME } };
  await assert.rejects(loadDesignSystems({ hubRoot: await raizTemporaria(semTokens), handoff }), /falta a lista de arquivos de tokens/);
});

test('API: lista com resumo, id explícito, 404 para id desconhecido e prévia só quando existe', async () => {
  const list = await (await fetch(`${base}/api/design-systems`)).json();
  assert.equal(list.default, 'palmeiras');
  assert.equal(list.total, 2);
  const pal = list.designSystems.find((d) => d.id === 'palmeiras');
  assert.equal(pal.hasPreview, true);
  assert.ok(pal.counts.tokens > 300);
  assert.equal(list.designSystems.find((d) => d.id === 'backoffice').hasPreview, false);

  const bo = await (await fetch(`${base}/api/design-systems/backoffice`)).json();
  assert.equal(bo.id, 'backoffice');
  assert.equal(bo.title, '[P - ELL] Backoffice');
  assert.equal(bo.sources.tokens.length, 7);

  assert.equal((await fetch(`${base}/api/design-systems/nao-existe`)).status, 404);
  assert.equal((await fetch(`${base}/api/design-systems/backoffice/preview`)).status, 404);
  const prev = await (await fetch(`${base}/api/design-systems/palmeiras/preview`)).json();
  assert.equal(prev.namespace, 'PalmeirasOnboarding');
});

test('rotas antigas /api/design-system continuam: sem id é o padrão, com id é o DS indicado', async () => {
  const padrao = await (await fetch(`${base}/api/design-system`)).json();
  assert.equal(padrao.id, 'palmeiras');
  const bo = await (await fetch(`${base}/api/design-system/backoffice`)).json();
  assert.equal(bo.id, 'backoffice');
});

test('a API atende um terceiro DS descoberto na raiz (handleApi direto)', async () => {
  const root = await raizTemporaria({ acme: acmeDe() });
  const all = await loadDesignSystems({ hubRoot: root, handoff });
  const list = await handleApi(handoff, '/api/design-systems', new URLSearchParams(), { designSystems: all });
  assert.equal(list.status, 200);
  assert.deepEqual(JSON.parse(list.body).designSystems.map((d) => d.id), ['acme']);
  const one = await handleApi(handoff, '/api/design-systems/acme/preview', new URLSearchParams(), { designSystems: all });
  assert.equal(JSON.parse(one.body).namespace, 'AcmeDS');
});

test('ds-render.html é genérico: pega o bundle pelo ?ds= e não fixa o namespace do Palmeiras', async () => {
  const html = await (await fetch(`${base}/hub/ds-render.html`)).text();
  assert.doesNotMatch(html, /PalmeirasOnboarding/);
  assert.doesNotMatch(html, /ds\/bundle\.js"/);
  assert.match(html, /\/api\/design-systems\//);
});

test('SPA: seletor de DS e rota com id; a aba Backoffice deixou de ser uma aba fixa', async () => {
  const js = await (await fetch(`${base}/app.js`)).text();
  assert.match(js, /\/api\/design-systems/);
  assert.match(js, /\/hub\/ds-render\.html\?ds=/);
  assert.match(js, /class: 'ds-switch'/);
  assert.doesNotMatch(js, /\['backoffice', 'Backoffice'\]/);
});

test('parseBundleNamespace lê o namespace do manifesto e ignora bundle sem manifesto', () => {
  assert.equal(parseBundleNamespace('/* @ds-bundle: {"format":4,"namespace":"Foo","components":[]} */'), 'Foo');
  assert.equal(parseBundleNamespace('var x = 1;'), null);
});

test('o bundle do Palmeiras e o do Backoffice declaram namespaces diferentes (cada um fica no seu iframe)', async () => {
  const all = await loadDesignSystems({ hubRoot, handoff });
  assert.notEqual(all.get('palmeiras').preview.namespace, 'EllenaDesignSystem_c30665');
  assert.equal(all.get('backoffice').preview, null);
});
