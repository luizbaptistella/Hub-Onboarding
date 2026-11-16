// Acessibilidade de todas as variantes de tela, com axe-core (WCAG 2.0/2.1 A e AA).
// Falha quando há violação de impacto "critical". O resultado completo de cada tela vai para
// e2e/axe-results/<código>.json, para quem quiser ver as demais (serious, moderate, minor).
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';

const flow = JSON.parse(readFileSync(new URL('../../handoff/flow.json', import.meta.url), 'utf8'));
const variants = flow.nodes
  .filter((n) => n.type === 'screen')
  .flatMap((n) => (n.variants ?? []).map((v) => ({ code: n.code, ...v })));

const OUT = new URL('../axe-results/', import.meta.url);
mkdirSync(OUT, { recursive: true });

// Impactos que derrubam o teste. Os outros ficam só no relatório.
const FALHA_EM = new Set(['critical']);

for (const v of variants) {
  const tag = v.device === 'desktop' ? '@desktop' : '@mobile';
  test(`a11y · ${v.code} · ${v.label ?? v.id} ${tag}`, async ({ page }) => {
    await page.goto(encodeURI(`/hub/${v.file}`), { waitUntil: 'load' });
    await page.waitForFunction(() => document.body && document.body.innerText.trim().length > 0, null, { timeout: 10_000 });

    const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    const resumo = r.violations.map((x) => ({
      id: x.id,
      impacto: x.impact,
      ajuda: x.help,
      ocorrencias: x.nodes.length,
      exemplo: x.nodes[0]?.target?.join(' '),
    }));
    const nome = v.file.replace(/^handoff\//, '').replace(/[^\w.-]+/g, '_');
    writeFileSync(new URL(`${nome}.json`, OUT), JSON.stringify({ tela: v.code, variante: v.id, arquivo: v.file, device: v.device ?? 'mobile', violacoes: resumo }, null, 1));

    const graves = resumo.filter((x) => FALHA_EM.has(x.impacto));
    expect(graves, `violações de acessibilidade (${[...FALHA_EM].join(', ')}):\n${graves.map((g) => `${g.id} (${g.ocorrencias}x): ${g.ajuda}  [${g.exemplo}]`).join('\n')}`).toEqual([]);
  });
}
