// Registro dos design systems do hub. Cada DS é uma pasta na raiz do hub com um design_system.md (o manifesto):
// o front matter diz id, nome, formato, regras e temas; o corpo lista os arquivos de tokens em "## Tokens".
// Os caminhos são relativos à pasta do manifesto. Para incluir outro DS: crie a pasta e o manifesto. Nada muda na API nem na interface.
import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { loadDesignSystem, getComponents, buildDesignSystemPayload } from './ds.mjs';
import { loadBackofficeDs, buildBackofficePayload } from './ds-backoffice.mjs';

// Usado quando a URL não traz id (#/ds, #/ds/tokens) e pelas rotas antigas /api/design-system.
export const DEFAULT_DESIGN_SYSTEM = 'palmeiras';
export const MANIFEST_FILE = 'design_system.md';

// Pastas que nenhum manifesto pode apontar nem que o hub varre: as mesmas que o servidor não entrega em /hub/.
const DENIED_DIRS = new Set(['app', 'mcp-server', 'node_modules']);

const CHAVES = ['id', 'nome', 'formato', 'bundle', 'estilos', 'regras', 'tema_padrao', 'rotulo_convencoes', 'rotulo_atencao', 'rotulo_decisoes'];
const OBRIGATORIAS = ['id', 'nome', 'formato', 'regras', 'rotulo_convencoes', 'rotulo_atencao', 'rotulo_decisoes'];

// Cada formato é um leitor dos arquivos do repositório. O manifesto escolhe o leitor; os arquivos vêm do manifesto.
const FORMATOS = {
  onboarding: carregarOnboarding,
  backoffice: carregarBackoffice,
};

async function carregarOnboarding(entry, { hubRoot, handoff }) {
  const ds = await loadDesignSystem({
    hubRoot,
    files: { tokens: entry.files.tokens[0].file, bundle: entry.files.bundle, styles: entry.files.styles, rules: entry.files.rules },
    handoffDir: handoff.dir,
    decisions: handoff.decisions,
  });
  return buildDesignSystemPayload(ds, await getComponents(ds, handoff.componentDocs));
}

// Sem prévia: o snapshot não traz exemplos renderizáveis (só o manifesto do bundle), então a aba Componentes lista.
async function carregarBackoffice(entry, { hubRoot }) {
  const { dir, tokens, bundle, rules } = entry.files;
  return buildBackofficePayload(await loadBackofficeDs({ hubRoot, dir, tokens, bundle, rules }));
}

// Forma comum de todo design system no hub (é o que a API devolve e a interface consome):
// { id, name, title, version, defaultTheme, tokens, components, rules: { labels, conventions, attention, decisions },
//   preview: { namespace, script, styles } | null, sources }
// preview traz caminhos absolutos em /hub/ e só existe quando o bundle expõe um namespace; sem ele, a aba lista sem prévia.
function assemble(entry, part) {
  if (!part?.tokens || !part?.components || !part?.rules) {
    throw new Error(`${entry.origem}: o leitor não devolveu tokens, componentes e regras`);
  }
  const themes = part.tokens.themes ?? [];
  if (entry.temaPadrao && !themes.some((t) => t.id === entry.temaPadrao)) {
    throw new Error(`${entry.origem}: tema_padrao "${entry.temaPadrao}" não existe nos tokens`);
  }
  const preview = part.preview?.namespace
    ? { namespace: part.preview.namespace, script: `/hub/${part.preview.script}`, styles: part.preview.styles.map((f) => `/hub/${f}`) }
    : null;
  return {
    id: entry.id,
    name: entry.nome,
    title: part.title ?? entry.nome,
    version: part.tokens.version ?? null,
    defaultTheme: entry.temaPadrao ?? themes[0]?.id ?? null,
    tokens: part.tokens,
    components: part.components,
    rules: { labels: entry.labels, conventions: part.rules.conventions, attention: part.rules.attention, decisions: part.rules.decisions },
    preview,
    sources: part.sources ?? null,
  };
}

// Lê o manifesto e confere o que ele declara. Erro de manifesto para a inicialização com a mensagem do arquivo.
export function parseManifesto(md, origem) {
  const m = md.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) throw new Error(`${origem}: o arquivo precisa começar com o front matter (---)`);
  const meta = {};
  for (const linha of m[1].split(/\r?\n/)) {
    if (!linha.trim()) continue;
    const kv = linha.match(/^([a-z_]+):\s*(.*?)\s*$/);
    if (!kv) throw new Error(`${origem}: linha inválida no front matter: "${linha}"`);
    if (!CHAVES.includes(kv[1])) throw new Error(`${origem}: chave desconhecida "${kv[1]}"`);
    if (kv[1] in meta) throw new Error(`${origem}: chave repetida "${kv[1]}"`);
    meta[kv[1]] = kv[2];
  }
  for (const chave of OBRIGATORIAS) {
    if (!meta[chave]) throw new Error(`${origem}: falta "${chave}"`);
  }
  if (!FORMATOS[meta.formato]) throw new Error(`${origem}: formato desconhecido "${meta.formato}" (use ${Object.keys(FORMATOS).join(' ou ')})`);
  if (meta.formato === 'backoffice' && !meta.bundle) throw new Error(`${origem}: o formato backoffice exige "bundle"`);

  const tokens = listaDe(m[2], 'Tokens').map((item) => {
    const i = item.indexOf(' — ');
    return i < 0 ? { file: item, titulo: null } : { file: item.slice(0, i).trim(), titulo: item.slice(i + 3).trim() };
  });
  if (!tokens.length) throw new Error(`${origem}: falta a lista de arquivos de tokens em "## Tokens"`);
  if (meta.formato === 'onboarding' && tokens.length !== 1) throw new Error(`${origem}: o formato onboarding aceita um arquivo de tokens`);
  return { meta, tokens };
}

// Itens "- " da seção "## <titulo>", até o próximo "## ".
function listaDe(corpo, titulo) {
  const linhas = corpo.split(/\r?\n/);
  const inicio = linhas.findIndex((l) => l.trim() === `## ${titulo}`);
  if (inicio < 0) return [];
  const itens = [];
  for (let i = inicio + 1; i < linhas.length && !/^## /.test(linhas[i]); i++) {
    const item = linhas[i].match(/^\s*-\s+(.*)$/);
    if (item) itens.push(item[1].trim());
  }
  return itens;
}

// Caminho relativo à pasta do manifesto → caminho relativo à raiz do hub. Recusa o que sai do hub ou cai numa pasta fechada,
// e confere que o arquivo existe (sem isso, um caminho errado virava um DS vazio sem aviso).
async function arquivoDo(hubRoot, pasta, rel, origem) {
  const repo = path.relative(hubRoot, path.resolve(pasta, rel)).split(path.sep).join('/');
  const segmentos = repo.split('/');
  if (segmentos[0] === '..' || path.isAbsolute(repo) || segmentos.some((s) => s.startsWith('.') || DENIED_DIRS.has(s))) {
    throw new Error(`${origem}: caminho fora do hub ou em pasta fechada: ${rel}`);
  }
  const info = await stat(path.join(hubRoot, repo)).catch(() => null);
  if (!info?.isFile()) throw new Error(`${origem}: arquivo não encontrado: ${rel}`);
  return repo;
}

async function lerManifesto({ hubRoot, pasta, md, origem }) {
  const { meta, tokens } = parseManifesto(md, origem);
  const opcional = (rel) => (rel ? arquivoDo(hubRoot, pasta, rel, origem) : null);
  return {
    id: meta.id,
    nome: meta.nome,
    formato: meta.formato,
    origem,
    temaPadrao: meta.tema_padrao ?? null,
    labels: { conventions: meta.rotulo_convencoes, attention: meta.rotulo_atencao, decisions: meta.rotulo_decisoes },
    files: {
      dir: path.relative(hubRoot, pasta).split(path.sep).join('/'),
      tokens: await Promise.all(tokens.map(async (t) => ({ file: await arquivoDo(hubRoot, pasta, t.file, origem), titulo: t.titulo ?? path.basename(t.file) }))),
      bundle: await opcional(meta.bundle),
      styles: await opcional(meta.estilos),
      rules: await arquivoDo(hubRoot, pasta, meta.regras, origem),
    },
  };
}

// Varre as pastas da raiz do hub à procura de design_system.md. Pasta sem manifesto é ignorada; manifesto inválido falha a inicialização.
async function descobrirManifestos(hubRoot) {
  const pastas = (await readdir(hubRoot, { withFileTypes: true }))
    .filter((d) => d.isDirectory() && !d.name.startsWith('.') && !DENIED_DIRS.has(d.name))
    .sort((a, b) => a.name.localeCompare(b.name));
  const achados = [];
  for (const d of pastas) {
    const pasta = path.join(hubRoot, d.name);
    const md = await readFile(path.join(pasta, MANIFEST_FILE), 'utf8').catch(() => null);
    if (md !== null) achados.push({ pasta, md, origem: `${d.name}/${MANIFEST_FILE}` });
  }
  return achados;
}

// Carrega todos os design systems do hub. Falha alto se um id se repete ou se um manifesto não confere com os arquivos.
export async function loadDesignSystems({ hubRoot, handoff }) {
  const byId = new Map();
  for (const achado of await descobrirManifestos(hubRoot)) {
    const entry = await lerManifesto({ hubRoot, ...achado });
    if (byId.has(entry.id)) throw new Error(`Design system com id repetido: ${entry.id} (${entry.origem})`);
    byId.set(entry.id, assemble(entry, await FORMATOS[entry.formato](entry, { hubRoot, handoff })));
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
