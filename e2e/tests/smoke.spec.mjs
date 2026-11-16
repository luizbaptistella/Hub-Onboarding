// Fumaça de todas as variantes de tela do handoff: abre cada uma no navegador e confere o básico.
// A lista vem de handoff/flow.json, então uma tela nova entra nos testes sem editar este arquivo.
import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';

const flow = JSON.parse(readFileSync(new URL('../../handoff/flow.json', import.meta.url), 'utf8'));
const variants = flow.nodes
  .filter((n) => n.type === 'screen')
  .flatMap((n) => (n.variants ?? []).map((v) => ({ code: n.code, ...v })));

// Falhas conhecidas de rede externa (fontes e CDN) não dizem nada sobre a tela.
const EXTERNO = /^https?:\/\/(fonts\.(googleapis|gstatic)\.com|cdnjs\.cloudflare\.com)\//;

for (const v of variants) {
  const tag = v.device === 'desktop' ? '@desktop' : '@mobile';
  test(`${v.code} · ${v.label ?? v.id} ${tag}`, async ({ page }) => {
    const erros = [];
    const falhas = [];
    page.on('pageerror', (e) => erros.push(`erro de página: ${e.message}`));
    page.on('console', (m) => {
      if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) erros.push(`console: ${m.text()}`);
    });
    page.on('response', (r) => {
      if (r.status() >= 400 && !EXTERNO.test(r.url())) falhas.push(`${r.status()} ${r.url()}`);
    });

    await page.goto(encodeURI(`/hub/${v.file}`), { waitUntil: 'load' });

    // A tela renderiza: o corpo tem texto visível.
    await page.waitForFunction(() => document.body && document.body.innerText.trim().length > 0, null, { timeout: 10_000 });

    // Sem rolagem horizontal: nada passa da largura da janela.
    const largura = await page.evaluate(() => ({
      conteudo: document.documentElement.scrollWidth,
      janela: window.innerWidth,
    }));
    expect(largura.conteudo, `rolagem horizontal: conteúdo com ${largura.conteudo}px em janela de ${largura.janela}px`).toBeLessThanOrEqual(largura.janela + 1);

    expect(falhas, `recursos locais com erro:\n${falhas.join('\n')}`).toEqual([]);
    expect(erros, `erros no navegador:\n${erros.join('\n')}`).toEqual([]);
  });
}
