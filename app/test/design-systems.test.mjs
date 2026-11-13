import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { createApp } from '../src/server.mjs';
import { handleApi } from '../src/api.mjs';
import { loadDesignSystems, DEFAULT_DESIGN_SYSTEM } from '../src/design-systems.mjs';
import { parseTokens, parseBundleNamespace } from '../src/ds.mjs';
import { loadHub } from '../../mcp-server/src/hub.mjs';
import { handoffDir } from '../../mcp-server/src/handoff-path.mjs';

const hub = await loadHub(handoffDir);
const handoff = { dir: hub.dir, decisions: hub.decisions, componentDocs: hub.componentDocs };
// ellena-hub/ (dono de handoff/, design-system/, ds/ e design-system-backoffice/).
const hubRoot = path.resolve(handoffDir, '..');

// Um design system que não existe no repositório: entra pelo mesmo caminho dos dois de verdade.
const ACME_TOKENS = ':root { --acme-brand: #123456; --acme-gap: 8px; } [data-theme="dark"] { --acme-brand: #abcdef; }';
const acme = {
  id: 'acme',
  name: 'Acme · Teste',
  labels: { conventions: 'Regras da Acme', attention: 'Atenção', decisions: 'Decisões' },
  async load() {
    return {
      tokens: parseTokens(ACME_TOKENS),
      components: { total: 1, categories: ['Ações'], items: [{ name: 'Botao', category: 'Ações', inBundle: true, examples: [] }] },
      rules: { conventions: ['Só um exemplo.'], attention: [], decisions: [{ id: 'A1', text: 'Fixture.' }] },
      preview: { namespace: 'AcmeDS', script: 'acme/bundle.js', styles: ['acme/tokens.css'] },
    };
  },
};

let server, base;
before(async () => {
  server = await createApp();
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  base = `http://127.0.0.1:${server.address().port}`;
});
after(() => server.close());

test('registro padrão: Palmeiras é o padrão, Backoffice vem depois; só o Palmeiras tem prévia', async () => {
  const all = await loadDesignSystems({ hubRoot: hubRoot, handoff });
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

test('um terceiro DS entra pelo registro sem tocar na API nem na interface', async () => {
  const all = await loadDesignSystems({ hubRoot: hubRoot, handoff }, [acme]);
  const ds = all.get('acme');
  assert.equal(ds.name, 'Acme · Teste');
  assert.equal(ds.tokens.total, 2);
  assert.equal(ds.defaultTheme, ds.tokens.themes[0].id);
  assert.equal(ds.preview.script, '/hub/acme/bundle.js');
  assert.equal(all.defaultId, 'acme', 'sem o Palmeiras no registro, o primeiro vira o padrão');
});

test('id repetido ou carregador sem tokens falha ao iniciar', async () => {
  await assert.rejects(loadDesignSystems({ hubRoot: '/nao-existe', handoff }, [acme, acme]), /id ausente ou repetido: acme/);
  const vazio = { id: 'vazio', name: 'Vazio', labels: {}, async load() { return { components: {}, rules: {} }; } };
  await assert.rejects(loadDesignSystems({ hubRoot: '/nao-existe', handoff }, [vazio]), /não devolveu tokens/);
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

test('a API atende um terceiro DS injetado no registro (handleApi direto)', async () => {
  const all = await loadDesignSystems({ hubRoot: hubRoot, handoff }, [acme]);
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
