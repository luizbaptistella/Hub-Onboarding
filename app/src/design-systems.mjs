// Registro dos design systems do hub. Cada um tem um id estável (vai na URL: #/ds/<id>/…, /api/design-systems/<id>)
// e um carregador que lê os arquivos do repositório na inicialização. Tela, API e prévia tratam todos do mesmo jeito.
//
// Para incluir outro design system:
//   1. Copie os arquivos (tokens, bundle, README/regras) para uma pasta na raiz do hub.
//   2. Escreva um carregador em src/ que devolva { tokens, components, rules, preview? } (ver os existentes).
//   3. Acrescente uma entrada em REGISTRY abaixo. Nada mais muda na API nem na interface.
import { loadDesignSystem, getComponents, buildDesignSystemPayload } from './ds.mjs';
import { loadBackofficeDs, buildBackofficePayload } from './ds-backoffice.mjs';

// Usado quando a URL não traz id (#/ds, #/ds/tokens) e pelas rotas antigas /api/design-system.
export const DEFAULT_DESIGN_SYSTEM = 'palmeiras';

const REGISTRY = [
  {
    id: 'palmeiras',
    name: 'Palmeiras · Onboarding',
    labels: { conventions: 'Convenções do handoff', attention: 'Pontos de atenção do DS', decisions: 'Decisões do fluxo' },
    async load({ hubRoot, handoff }) {
      const ds = await loadDesignSystem({ hubRoot, handoffDir: handoff.dir, decisions: handoff.decisions });
      return buildDesignSystemPayload(ds, await getComponents(ds, handoff.componentDocs));
    },
  },
  {
    id: 'backoffice',
    name: 'Ellena · Backoffice',
    labels: { conventions: 'Fundamentos de conteúdo', attention: 'Ressalvas do DS', decisions: 'Adições e adaptações' },
    // Sem prévia: o snapshot não traz exemplos renderizáveis (só o manifesto do bundle), então a aba Componentes lista.
    async load({ hubRoot }) {
      return buildBackofficePayload(await loadBackofficeDs({ hubRoot }));
    },
  },
];

// Forma comum de todo design system no hub (é o que a API devolve e a interface consome):
// { id, name, title, version, defaultTheme, tokens, components, rules: { labels, conventions, attention, decisions },
//   preview: { namespace, script, styles } | null, sources }
// preview traz caminhos absolutos em /hub/ e só existe quando o bundle expõe um namespace; sem ele, a aba lista sem prévia.
function assemble(entry, part) {
  if (!part?.tokens || !part?.components || !part?.rules) {
    throw new Error(`Design system ${entry.id}: o carregador não devolveu tokens, componentes e regras`);
  }
  const themes = part.tokens.themes ?? [];
  const preview = part.preview?.namespace
    ? { namespace: part.preview.namespace, script: `/hub/${part.preview.script}`, styles: part.preview.styles.map((f) => `/hub/${f}`) }
    : null;
  return {
    id: entry.id,
    name: entry.name,
    title: part.title ?? entry.name,
    version: part.tokens.version ?? null,
    defaultTheme: part.defaultTheme ?? themes[0]?.id ?? null,
    tokens: part.tokens,
    components: part.components,
    rules: { labels: entry.labels, conventions: part.rules.conventions, attention: part.rules.attention, decisions: part.rules.decisions },
    preview,
    sources: part.sources ?? null,
  };
}

// Carrega todos os design systems do registro. Falha alto se um id se repete ou se um carregador devolve algo fora do formato.
// `registry` existe para testes; na app usa o REGISTRY acima.
export async function loadDesignSystems({ hubRoot, handoff }, registry = REGISTRY) {
  const byId = new Map();
  for (const entry of registry) {
    if (!entry.id || byId.has(entry.id)) throw new Error(`Design system com id ausente ou repetido: ${entry.id}`);
    byId.set(entry.id, assemble(entry, await entry.load({ hubRoot, handoff })));
  }
  const list = [...byId.values()];
  const defaultId = byId.has(DEFAULT_DESIGN_SYSTEM) ? DEFAULT_DESIGN_SYSTEM : list[0]?.id ?? null;
  return {
    defaultId,
    list,
    get: (id) => byId.get(id) ?? null,
  };
}

// Resumo para a lista e o seletor da interface (sem os tokens e componentes inteiros).
export function summaryOf(ds) {
  return {
    id: ds.id,
    name: ds.name,
    version: ds.version,
    hasPreview: Boolean(ds.preview),
    counts: { tokens: ds.tokens.total, componentes: ds.components.total, regras: ds.rules.conventions.length + ds.rules.attention.length + ds.rules.decisions.length },
  };
}
