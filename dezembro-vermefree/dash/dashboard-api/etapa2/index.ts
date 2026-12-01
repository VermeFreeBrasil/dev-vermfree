import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "jsr:@supabase/supabase-js@2";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

const admin = createClient(SUPABASE_URL, SERVICE_ROLE_KEY, {
  auth: { persistSession: false, autoRefreshToken: false },
});

const num = (v: unknown) => Number(v ?? 0);

type Periodo = { from: string; to: string };

async function getConfig(key: string): Promise<string | null> {
  const { data } = await admin.from("app_config").select("value").eq("key", key).maybeSingle();
  return data?.value ?? null;
}

async function setConfig(key: string, value: string) {
  const { error } = await admin
    .from("app_config")
    .upsert({ key, value, updated_at: new Date().toISOString() }, { onConflict: "key" });
  if (error) throw new Error(error.message);
}

// Imagem representativa por categoria (não por SKU — compra_aprovada não grava
// SKU, só o nome livre do produto). Uma por categoria vendável; mapeada à mão
// contra os produtos reais ativos na Shopify (confirmado via Admin API).
const IMAGEM_CATEGORIA: Record<string, string> = {
  "Protocolo Adulto":
    "https://cdn.shopify.com/s/files/1/0827/3267/9387/files/produto-card-1-adulto_901f4e4f-5bf9-4919-aa54-382006a76276.png?v=1779135064",
  "Kids 2 a 4 anos":
    "https://cdn.shopify.com/s/files/1/0827/3267/9387/files/produto-card-2-kids-2a4.png?v=1778684781",
  "Kids 5 a 9 anos":
    "https://cdn.shopify.com/s/files/1/0827/3267/9387/files/produto-card-3-kids-5a9.png?v=1778685564",
  "Kit Família / Combo":
    "https://cdn.shopify.com/s/files/1/0827/3267/9387/files/produto-card-4-kit-familia-crop.png?v=1778699873",
  "Óleo de Alho (manutenção)":
    "https://cdn.shopify.com/s/files/1/0827/3267/9387/files/01-PRINCIPAL-oleo-alho.png?v=1783873147",
};

function categoriaProduto(produtoRaw: string | null): string {
  const s = (produtoRaw ?? "").toLowerCase();
  if (!s) return "Não identificado";

  const temAdulto = s.includes("adulto");
  const temKids = s.includes("kids") || s.includes("infantil") || s.includes("criança") || s.includes("crianças");
  const temAlho = s.includes("alho");
  const temFamilia = s.includes("família") || s.includes("familia");

  if (temAlho) return "Óleo de Alho (manutenção)";
  if (temFamilia || (temAdulto && temKids)) return "Kit Família / Combo";
  if (temKids) {
    if (s.includes("2 a 4")) return "Kids 2 a 4 anos";
    if (s.includes("5 a 9")) return "Kids 5 a 9 anos";
    return "Kids";
  }
  if (temAdulto) return "Protocolo Adulto";
  return "Outros";
}

function categoriaPagamento(pagamentoRaw: string | null): string {
  const s = (pagamentoRaw ?? "").toLowerCase();
  if (!s) return "Não informado";
  const temPix = s.includes("pix");
  const temCartao = s.includes("cartão") || s.includes("cartao") || s.includes("crédito") || s.includes("credito");
  if (temPix && temCartao) return "Pix + Cartão";
  if (temPix) return "Pix";
  if (temCartao) return "Cartão";
  return "Outro";
}

// Cada gateway/origem grava utm_source de um jeito diferente ("ig", "insta_org",
// "instagram" são todos Instagram). Agrupamos em categorias de canal limpas,
// do mesmo jeito que categoriaProduto/categoriaPagamento já fazem — senão o
// gráfico de canais fragmenta o mesmo canal real em várias linhas soltas.
function categoriaCanal(utmSourceRaw: string | null): string {
  const s = (utmSourceRaw ?? "").toLowerCase().trim();
  if (!s) return "Direto";
  if (s.startsWith("cid-")) return "Outros";
  if (["ig", "instagram", "insta_org"].includes(s)) return "Instagram";
  if (["fb", "facebook"].includes(s)) return "Facebook";
  if (["whatsapp_org", "whatsapp_api", "whatsapp"].includes(s)) return "WhatsApp";
  if (s === "google") return "Google";
  if (s === "youtube_org") return "YouTube";
  if (s === "email_org") return "E-mail";
  if (s === "organic") return "Orgânico";
  if (s === "equipe_vendas") return "Equipe de Vendas";
  if (s === "areademembros_org") return "Área de Membros";
  return "Outros";
}

// Canal de tráfego no PADRÃO DA BOTANIKA (mesmas categorias e mesma regra do
// classifySource do Botanika Dashboard: Meta, Google, Orgânico, Direto,
// WhatsApp, E-mail, Outros), usado no gráfico "Por canal" de Vendas.
// Extras só da VermeFree: "Equipe de Vendas" (SAC, base da aba Atendimento) e
// "Área de Membros". Ajustes de 30/11 (Pedro): tira o sufixo "jLj6…" que alguns
// links grudam no utm_source; id de anúncio do Meta (120…) no medium, campaign
// ou content = Meta pago; macro {{site_source_name}} = Meta; ActiveCampaign =
// E-mail; sem utm_source mas medium "grupos"/"api" = WhatsApp.
// categoriaCanal() continua igual para Social/Instagram e Atendimento.
const META_ID_PADRAO = /120\d{12,16}/;
function canalPadrao(o: { utm_source?: string | null; utm_medium?: string | null; utm_campaign?: string | null; utm_content?: string | null }): string {
  const src = String(o.utm_source ?? "").toLowerCase().trim().replace(/jlj6[0-9a-f]{16,}$/, "");
  const med = String(o.utm_medium ?? "").toLowerCase().trim();
  const camp = String(o.utm_campaign ?? "").toLowerCase().trim();
  const cont = String(o.utm_content ?? "").toLowerCase().trim();

  if (src === "equipe_vendas") return "Equipe de Vendas";
  if (src === "areademembros_org") return "Área de Membros";
  if (src.includes("{{site_source_name}}")) return "Meta";

  const isOrg = /_org\b|(^|[_-])org$/.test(src);
  const hasMetaId = META_ID_PADRAO.test(med) || META_ID_PADRAO.test(camp) || META_ID_PADRAO.test(cont);
  const isMetaSrc = /(^|[^a-z])(fb|facebook|meta|metaads|fbads)([^a-z]|$)/.test(src);
  const isSocial = /insta|instagram|(^|[^a-z])ig([^a-z]|$)|igshopping/.test(src);

  if (!isOrg) {
    if (isMetaSrc && (med === "paid" || hasMetaId)) return "Meta";
    if (hasMetaId) return "Meta";
  }
  if (isOrg && (isSocial || /youtube/.test(src))) return "Orgânico";
  if (isSocial) return "Orgânico";
  if (isMetaSrc && !hasMetaId && med !== "paid") return "Orgânico";
  if (/(google|adwords|gads)/.test(src)) return (med === "organic" || med === "seo") ? "Orgânico" : "Google";
  if (!src) {
    if (med === "grupos" || med === "api") return "WhatsApp";
    if (med === "email") return "E-mail";
    return "Direto";
  }
  if (src === "organic" || med === "organic" || med === "seo") return "Orgânico";
  if (/whatsapp|wa_api|grupos/.test(src)) return "WhatsApp";
  if (/email|active|mail/.test(src) || /email/.test(med)) return "E-mail";
  return "Outros";
}

// "Este mês" (p.from cai sempre no dia 1 de um mês, do jeito que o preset
// monta o período) compara contra o MESMO intervalo do mês anterior (dia 1
// até o mesmo dia-do-mês, limitado ao último dia do mês anterior) — igual à
// comparação "vs mês passado" da Botanika — em vez de "mesma duração
// imediatamente antes", que faria pouco sentido pra um range que já começa
// no dia 1 (comparar com o fim do mês anterior, não com o mês inteiro).
// Qualquer outro período (Hoje, Ontem, 7 dias, 30 dias, custom) continua
// comparando com a mesma duração imediatamente anterior, como sempre foi.
function periodoAnterior(p: Periodo): Periodo {
  const from = new Date(`${p.from}T00:00:00Z`);
  const to = new Date(`${p.to}T00:00:00Z`);

  if (p.from.endsWith("-01")) {
    const fy = from.getUTCFullYear();
    const fm = from.getUTCMonth();
    const py = fm === 0 ? fy - 1 : fy;
    const pm = fm === 0 ? 11 : fm - 1;
    const lastDayPrev = new Date(Date.UTC(py, pm + 1, 0)).getUTCDate();
    const dayRef = Math.min(to.getUTCDate(), lastDayPrev);
    const mm = String(pm + 1).padStart(2, "0");
    const dd = String(dayRef).padStart(2, "0");
    return { from: `${py}-${mm}-01`, to: `${py}-${mm}-${dd}` };
  }

  const duracaoDias = Math.round((to.getTime() - from.getTime()) / 86400000) + 1;
  const anteriorTo = new Date(from.getTime() - 86400000);
  const anteriorFrom = new Date(anteriorTo.getTime() - (duracaoDias - 1) * 86400000);
  return { from: anteriorFrom.toISOString().slice(0, 10), to: anteriorTo.toISOString().slice(0, 10) };
}

function deltaPct(atual: number, anterior: number): number | null {
  if (!anterior) return null;
  return ((atual - anterior) / anterior) * 100;
}

async function fetchVendas(p: Periodo) {
  const { data: orders, error } = await admin
    .from("compra_aprovada")
    .select("*")
    .gte("data", p.from)
    .lte("data", p.to)
    .not("valor", "is", null)
    .order("data", { ascending: true });
  if (error) throw new Error(error.message);

  const { data: cupons } = await admin.from("cupons_influencers").select("*");
  const mapaCupom = new Map((cupons ?? []).map((c: any) => [c.discount_code.toUpperCase(), c]));

  const pedidosList = orders ?? [];
  const faturamento = pedidosList.reduce((s: number, o: any) => s + num(o.valor), 0);
  const pedidos = pedidosList.length;
  const ticketMedio = pedidos ? faturamento / pedidos : 0;

  const serieMap = new Map<string, { dia: string; valor: number; pedidos: number }>();
  for (const o of pedidosList as any[]) {
    const k = String(o.data).slice(0, 10);
    const cur = serieMap.get(k) ?? { dia: k, valor: 0, pedidos: 0 };
    cur.valor += num(o.valor);
    cur.pedidos += 1;
    serieMap.set(k, cur);
  }
  const serie = [...serieMap.values()].sort((a, b) => a.dia.localeCompare(b.dia));

  const canalMap = new Map<string, { canal: string; valor: number; pedidos: number }>();
  for (const o of pedidosList as any[]) {
    const canal = canalPadrao(o);
    const cur = canalMap.get(canal) ?? { canal, valor: 0, pedidos: 0 };
    cur.valor += num(o.valor);
    cur.pedidos += 1;
    canalMap.set(canal, cur);
  }
  const canais = [...canalMap.values()]
    .map((c) => ({ ...c, pct: faturamento ? (c.valor / faturamento) * 100 : 0 }))
    .sort((a, b) => b.valor - a.valor);

  const cupomMap = new Map<
    string,
    { code: string; influencer: string | null; excluido: boolean; valor: number; pedidos: number }
  >();
  for (const o of pedidosList as any[]) {
    if (!o.cupom) continue;
    const code = String(o.cupom).toUpperCase();
    const meta: any = mapaCupom.get(code);
    const cur =
      cupomMap.get(code) ??
      {
        code,
        influencer: meta?.influencer ?? null,
        excluido: meta?.excluido_atribuicao ?? false,
        valor: 0,
        pedidos: 0,
      };
    cur.valor += num(o.valor);
    cur.pedidos += 1;
    cupomMap.set(code, cur);
  }
  const camadaCupons = [...cupomMap.values()].sort((a, b) => b.valor - a.valor);

  const influencerMap = new Map<string, { influencer: string; valor: number; pedidos: number }>();
  for (const c of camadaCupons) {
    if (c.excluido || !c.influencer) continue;
    const cur = influencerMap.get(c.influencer) ?? { influencer: c.influencer, valor: 0, pedidos: 0 };
    cur.valor += c.valor;
    cur.pedidos += c.pedidos;
    influencerMap.set(c.influencer, cur);
  }

  const produtoMap = new Map<string, { categoria: string; pedidos: number; unidades: number; receita: number }>();
  for (const o of pedidosList as any[]) {
    const categoria = categoriaProduto(o.produto);
    const cur = produtoMap.get(categoria) ?? { categoria, pedidos: 0, unidades: 0, receita: 0 };
    cur.pedidos += 1;
    cur.unidades += num(o.quantidade) || 1;
    cur.receita += num(o.valor);
    produtoMap.set(categoria, cur);
  }
  const produtos = [...produtoMap.values()]
    .map((c) => ({
      ...c,
      pct: faturamento ? (c.receita / faturamento) * 100 : 0,
      imageUrl: IMAGEM_CATEGORIA[c.categoria] ?? null,
    }))
    .sort((a, b) => b.receita - a.receita);

  const pagamentoMap = new Map<string, { metodo: string; pedidos: number; valor: number }>();
  for (const o of pedidosList as any[]) {
    const metodo = categoriaPagamento(o.pagamento);
    const cur = pagamentoMap.get(metodo) ?? { metodo, pedidos: 0, valor: 0 };
    cur.pedidos += 1;
    cur.valor += num(o.valor);
    pagamentoMap.set(metodo, cur);
  }
  const pagamentos = [...pagamentoMap.values()]
    .map((c) => ({ ...c, pct: faturamento ? (c.valor / faturamento) * 100 : 0 }))
    .sort((a, b) => b.valor - a.valor);

  let pedidosFreteGratis = 0;
  let custoFreteTotal = 0;
  for (const o of pedidosList as any[]) {
    const f = num(o.frete);
    if (f <= 0) pedidosFreteGratis += 1;
    custoFreteTotal += f;
  }
  const frete = {
    pedidosGratis: pedidosFreteGratis,
    pedidosTotal: pedidos,
    pctGratis: pedidos ? (pedidosFreteGratis / pedidos) * 100 : 0,
    custoTotal: custoFreteTotal,
  };

  const faturamentoComCupom = (pedidosList as any[])
    .filter((o) => o.cupom)
    .reduce((s, o) => s + num(o.valor), 0);
  const cupomPenetracaoPct = faturamento ? (faturamentoComCupom / faturamento) * 100 : 0;

  // Antes calculava com .in("email", emailsNoPeriodo) — com centenas de e-mails
  // isso estoura o limite de tamanho da URL do PostgREST e falha em silêncio
  // (retorna vazio, sem erro), fazendo a taxa de recompra sempre dar 0%.
  // A RPC recompra_taxa faz o cruzamento inteiro no Postgres, sem esse limite.
  let taxaRecompraPct = 0;
  try {
    const { data: recompraData } = await admin.rpc("recompra_taxa", { p_from: p.from, p_to: p.to });
    const r = (Array.isArray(recompraData) ? recompraData[0] : recompraData) as
      | { taxa_recompra_pct?: number }
      | null;
    taxaRecompraPct = Number(r?.taxa_recompra_pct ?? 0);
  } catch {
    taxaRecompraPct = 0;
  }

  const pAnterior = periodoAnterior(p);
  const { data: ordersAnterior } = await admin
    .from("compra_aprovada")
    .select("valor")
    .gte("data", pAnterior.from)
    .lte("data", pAnterior.to);
  const pedidosAnteriorList = ordersAnterior ?? [];
  const faturamentoAnterior = pedidosAnteriorList.reduce((s: number, o: any) => s + num(o.valor), 0);
  const pedidosAnterior = pedidosAnteriorList.length;
  const ticketMedioAnterior = pedidosAnterior ? faturamentoAnterior / pedidosAnterior : 0;

  return {
    periodo: p,
    faturamento,
    pedidos,
    ticketMedio,
    totalRegistros: pedidosList.length,
    cancelados: 0,
    reembolsos: 0,
    serie,
    canais,
    camadaCupons,
    influencers: [...influencerMap.values()].sort((a, b) => b.valor - a.valor),
    produtos,
    pagamentos,
    frete,
    cupomPenetracaoPct,
    taxaRecompraPct,
    anterior: {
      periodo: pAnterior,
      faturamento: faturamentoAnterior,
      pedidos: pedidosAnterior,
      ticketMedio: ticketMedioAnterior,
    },
    deltas: {
      faturamentoPct: deltaPct(faturamento, faturamentoAnterior),
      pedidosPct: deltaPct(pedidos, pedidosAnterior),
      ticketMedioPct: deltaPct(ticketMedio, ticketMedioAnterior),
    },
  };
}

async function fetchEstoque() {
  const { data: produtos, error } = await admin.from("produtos_estoque").select("*").order("nome");
  if (error) throw new Error(error.message);

  const { data: log } = await admin
    .from("sync_log")
    .select("*")
    .eq("fonte", "shopify_estoque")
    .order("executado_em", { ascending: false })
    .limit(5);

  return { produtos: produtos ?? [], log: log ?? [] };
}

function addDaysStr(dateStr: string, dias: number): string {
  const d = new Date(`${dateStr}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + dias);
  return d.toISOString().slice(0, 10);
}

// Vendas por categoria de produto num período — mesma técnica de categoriaProduto()
// já usada em fetchCogs() (compra_aprovada não grava SKU, só o nome livre do item).
async function vendasPorCategoria(from: string, to: string): Promise<Map<string, { unidades: number; receita: number }>> {
  const { data, error } = await admin
    .from("compra_aprovada")
    .select("produto, valor, quantidade")
    .gte("data", from)
    .lte("data", to)
    .not("valor", "is", null);
  if (error) throw new Error(error.message);

  const agg = new Map<string, { unidades: number; receita: number }>();
  for (const o of (data ?? []) as any[]) {
    const categoria = categoriaProduto(o.produto);
    const cur = agg.get(categoria) ?? { unidades: 0, receita: 0 };
    cur.unidades += num(o.quantidade) || 1;
    cur.receita += num(o.valor);
    agg.set(categoria, cur);
  }
  return agg;
}

// Ritmo de venda por categoria de produto, sem "cobertura em dias"/ruptura: a
// VermFree fabrica sob demanda e não controla estoque físico pela Shopify — o
// estoque_atual sincronizado fica permanentemente negativo (confirmado direto
// na Admin API, não é bug de sync), então previsão de ruptura não faz sentido
// aqui. Mantemos só o ritmo de venda (mesma janela/fórmula de velocidade e
// tendência que a Botanika usa pra isso) + o número bruto da Shopify como
// referência informativa, não como sinal de estoque real.
async function fetchRitmoVendas() {
  const hoje = new Date().toISOString().slice(0, 10);
  const [v14, v7, v7prev] = await Promise.all([
    vendasPorCategoria(addDaysStr(hoje, -13), hoje),
    vendasPorCategoria(addDaysStr(hoje, -6), hoje),
    vendasPorCategoria(addDaysStr(hoje, -13), addDaysStr(hoje, -7)),
  ]);

  const { data: estoqueRows } = await admin.from("produtos_estoque").select("nome, estoque_atual, atualizado_em");
  const estoquePorCategoria = new Map<string, { estoqueAtual: number; atualizadoEm: string | null }>();
  for (const r of (estoqueRows ?? []) as any[]) {
    const categoria = categoriaProduto(r.nome);
    const cur = estoquePorCategoria.get(categoria) ?? { estoqueAtual: 0, atualizadoEm: null };
    cur.estoqueAtual += num(r.estoque_atual);
    if (!cur.atualizadoEm || (r.atualizado_em && r.atualizado_em > cur.atualizadoEm)) cur.atualizadoEm = r.atualizado_em;
    estoquePorCategoria.set(categoria, cur);
  }

  const { data: categoriasRows, error: catErr } = await admin.from("produtos_cogs").select("categoria").order("categoria");
  if (catErr) throw new Error(catErr.message);
  const categorias: string[] = (categoriasRows ?? []).map((c: any) => String(c.categoria));

  const itens = categorias
    .map((categoria) => {
      const a14 = v14.get(categoria) ?? { unidades: 0, receita: 0 };
      const a7 = v7.get(categoria) ?? { unidades: 0, receita: 0 };
      const a7prev = v7prev.get(categoria) ?? { unidades: 0, receita: 0 };
      const velocidade = a14.unidades / 14;
      const precoMedio = a14.unidades > 0 ? a14.receita / a14.unidades : null;
      const receitaPorDia = precoMedio != null ? velocidade * precoMedio : 0;

      const va = a7.unidades / 7;
      const vb = a7prev.unidades / 7;
      let tendencia: "subindo" | "caindo" | "estavel" | null = null;
      if (va > 0 || vb > 0) {
        if (vb === 0) tendencia = va > 0 ? "subindo" : "estavel";
        else {
          const d = (va - vb) / vb;
          tendencia = d > 0.1 ? "subindo" : d < -0.1 ? "caindo" : "estavel";
        }
      }

      const est = estoquePorCategoria.get(categoria) ?? null;

      return {
        categoria,
        imageUrl: IMAGEM_CATEGORIA[categoria] ?? null,
        unidades14: a14.unidades,
        faturamento14: a14.receita,
        velocidade,
        precoMedio,
        receitaPorDia,
        tendencia,
        estoqueShopify: est?.estoqueAtual ?? null,
        estoqueAtualizadoEm: est?.atualizadoEm ?? null,
      };
    })
    .sort((a, b) => b.velocidade - a.velocidade);

  const totalUnidades14 = itens.reduce((s, i) => s + i.unidades14, 0);
  const totalFaturamento14 = itens.reduce((s, i) => s + i.faturamento14, 0);
  const lider = [...itens].filter((i) => i.velocidade > 0).sort((a, b) => b.velocidade - a.velocidade)[0] ?? null;

  return {
    itens,
    totalUnidades14,
    totalFaturamento14,
    produtoLider: lider ? { categoria: lider.categoria, velocidade: lider.velocidade } : null,
  };
}

async function fetchSyncStatus() {
  const { data, error } = await admin
    .from("sync_log")
    .select("*")
    .order("executado_em", { ascending: false })
    .limit(200);
  if (error) throw new Error(error.message);

  const porFonte = new Map<string, unknown>();
  for (const row of data ?? []) {
    if (!porFonte.has(row.fonte)) porFonte.set(row.fonte, row);
  }

  return { fontes: Array.from(porFonte.values()) };
}

// ===== COGS por produto real (não por categoria-balaio) =====
//
// compra_aprovada.produto é 1 campo de texto por PEDIDO, não por item — um
// pedido com vários produtos vem tudo concatenado numa string só (ex.:
// "Óleo de alho desodorizado 500mg (x1), Protocolo de Desparasitação
// Natural | VermeFree Adulto (x1)"). O categoriaProduto() usado em outras
// funções do arquivo testa só se a string INTEIRA contém uma palavra-chave
// (prioridade alho > família > kids > adulto) — então um pedido combo com
// um frasco de alho de brinde cai inteiro no balaio "Óleo de Alho",
// perdendo o protocolo de verdade que também tava nesse pedido. Pra COGS
// isso é fatal (super-conta unidades de um produto, zera outro), então só
// aqui a gente separa o pedido nos itens de verdade antes de agregar.
//
// Shopify manda item por item separado por vírgula, sempre terminando em
// "(xN)" — esse formato NUNCA usa "+" como separador (o nome oficial do
// Kit Família tem um "+" dentro dele: "2 Adultos + 2 Crianças"). Pedidos
// antigos (era Guru, pré-Shopify) vêm em texto livre sem o sufixo "(xN)",
// às vezes com "+" como separador de verdade (“3 Kits Adultos + 1 Kids de
// 2 a 4”) ou só um número solto na frente ("3 Kits Adultos"). Por isso só
// tratamos "+" como separador quando o segmento NÃO bate no formato limpo
// do Shopify — senão quebraríamos o nome do Kit Família ao meio.
const CATEGORIAS_COGS = [
  "Protocolo Adulto",
  "Kids 2 a 4 anos",
  "Kids 5 a 9 anos",
  "Kit Família",
  "Óleo de Alho (manutenção)",
  "Personalizado / Outros",
] as const;

function classificarItemProduto(textoRaw: string): string {
  const s = textoRaw.toLowerCase();
  if (s.includes("família") || s.includes("familia")) return "Kit Família";
  if (s.includes("2 a 4")) return "Kids 2 a 4 anos";
  if (s.includes("5 a 9")) return "Kids 5 a 9 anos";
  if (s.includes("alho")) return "Óleo de Alho (manutenção)";
  if (s.includes("adulto")) return "Protocolo Adulto";
  // "kids"/"infantil"/"criança" sem faixa etária clara, ou texto sem
  // nenhuma palavra-chave reconhecida (ex.: "Kit Personalizado") — não dá
  // pra adivinhar qual produto é, então cai no balaio honesto.
  return "Personalizado / Outros";
}

function parseSegmentoItem(seg: string): { categoria: string; quantidade: number } {
  const trimmed = seg.trim();
  const matchSufixo = trimmed.match(/^(.*?)\s*\(x(\d+)\)\s*$/i);
  if (matchSufixo) {
    return { categoria: classificarItemProduto(matchSufixo[1]), quantidade: Number(matchSufixo[2]) || 1 };
  }
  const matchPrefixo = trimmed.match(/^(\d+)\s+(.*)$/);
  if (matchPrefixo) {
    return { categoria: classificarItemProduto(matchPrefixo[2]), quantidade: Number(matchPrefixo[1]) || 1 };
  }
  return { categoria: classificarItemProduto(trimmed), quantidade: 1 };
}

function parseItensPedido(produtoRaw: string | null): Array<{ categoria: string; quantidade: number }> {
  if (!produtoRaw) return [];
  const porVirgula = produtoRaw.split(",").map((s) => s.trim()).filter(Boolean);
  const itens: Array<{ categoria: string; quantidade: number }> = [];
  for (const seg of porVirgula) {
    if (/\(x\d+\)\s*$/i.test(seg)) {
      itens.push(parseSegmentoItem(seg));
    } else if (seg.includes("+")) {
      for (const sub of seg.split("+")) {
        const s = sub.trim();
        if (s) itens.push(parseSegmentoItem(s));
      }
    } else {
      itens.push(parseSegmentoItem(seg));
    }
  }
  return itens;
}

async function fetchCogs() {
  const hoje = new Date();
  const desde = new Date(hoje.getTime() - 89 * 86400000);
  const from = desde.toISOString().slice(0, 10);
  const to = hoje.toISOString().slice(0, 10);

  const { data: orders, error } = await admin
    .from("compra_aprovada")
    .select("produto, valor")
    .gte("data", from)
    .lte("data", to)
    .not("valor", "is", null);
  if (error) throw new Error(error.message);

  // Unidades: conta todo item de todo pedido (combo incluído) — número real.
  // Preço médio: só de pedidos de 1 item só, onde dá pra saber com certeza
  // quanto daquele valor foi daquele produto. Pedidos combo entram na
  // contagem de unidades mas não no preço médio (não dá pra saber quanto
  // do valor total do pedido foi de cada item dentro dele).
  const unidadesPorCategoria = new Map<string, number>();
  const amostraPrecoPorCategoria = new Map<string, { receita: number; unidades: number }>();

  for (const o of (orders ?? []) as any[]) {
    const itens = parseItensPedido(o.produto);
    if (!itens.length) continue;
    for (const item of itens) {
      unidadesPorCategoria.set(item.categoria, (unidadesPorCategoria.get(item.categoria) ?? 0) + item.quantidade);
    }
    if (itens.length === 1 && itens[0].quantidade > 0) {
      const categoria = itens[0].categoria;
      const cur = amostraPrecoPorCategoria.get(categoria) ?? { receita: 0, unidades: 0 };
      cur.receita += num(o.valor);
      cur.unidades += itens[0].quantidade;
      amostraPrecoPorCategoria.set(categoria, cur);
    }
  }

  const { data: custos, error: custoErr } = await admin.from("produtos_cogs").select("*");
  if (custoErr) throw new Error(custoErr.message);
  const custoPorCategoria = new Map<string, number | null>(
    (custos ?? []).map((c: any) => [c.categoria, c.custo_unitario == null ? null : Number(c.custo_unitario)]),
  );

  const itens = CATEGORIAS_COGS.map((categoria) => {
    const unidades90d = unidadesPorCategoria.get(categoria) ?? 0;
    const amostra = amostraPrecoPorCategoria.get(categoria);
    const precoMedio = amostra && amostra.unidades > 0 ? amostra.receita / amostra.unidades : null;
    const custo = custoPorCategoria.get(categoria) ?? null;
    const margem =
      precoMedio != null && custo != null && precoMedio > 0 ? (precoMedio - custo) / precoMedio : null;
    return {
      categoria,
      custo_unitario: custo,
      preco_medio: precoMedio,
      unidades_90d: unidades90d,
      receita_estimada_90d: precoMedio != null ? precoMedio * unidades90d : null,
      pedidos_item_unico_90d: amostra?.unidades ?? 0,
      margem,
    };
  });

  let receitaParaMargem = 0;
  let custoTotal = 0;
  for (const i of itens) {
    if (i.custo_unitario == null || i.preco_medio == null || !i.unidades_90d) continue;
    receitaParaMargem += i.preco_medio * i.unidades_90d;
    custoTotal += i.custo_unitario * i.unidades_90d;
  }

  return {
    itens,
    margem_media: receitaParaMargem > 0 ? (receitaParaMargem - custoTotal) / receitaParaMargem : null,
    sem_custo: itens.filter((i) => i.custo_unitario == null).length,
  };
}

async function upsertCogsCategoria(input: { categoria: string; custo_unitario: number | null }) {
  const { error } = await admin.from("produtos_cogs").upsert(
    { categoria: input.categoria, custo_unitario: input.custo_unitario, updated_at: new Date().toISOString() },
    { onConflict: "categoria" },
  );
  if (error) throw new Error(error.message);
  return { ok: true };
}

async function saveShopifyToken(input: { shop: string; access_token: string }) {
  await setConfig("shopify_shop_domain", input.shop);
  await setConfig("shopify_access_token", input.access_token);
  await admin
    .from("sync_log")
    .insert({ fonte: "shopify_estoque", status: "ok", mensagem: `app instalado/reautorizado para ${input.shop}` });
  return { ok: true };
}

async function runSyncEstoque() {
  const shop = await getConfig("shopify_shop_domain");
  const token = await getConfig("shopify_access_token");
  const apiVersion = (await getConfig("shopify_api_version")) ?? "2025-01";

  if (!shop || !token) {
    await admin.from("sync_log").insert({
      fonte: "shopify_estoque",
      status: "erro",
      mensagem: "app ainda não instalado — acesse /api/shopify/install",
    });
    return { ok: false, error: "not_installed" };
  }

  let cursor: string | null = null;
  let total = 0;
  for (let page = 0; page < 20; page++) {
    const query = `query($cursor: String) {
      productVariants(first: 250, after: $cursor) {
        pageInfo { hasNextPage endCursor }
        edges { node { sku inventoryQuantity displayName inventoryItem { id } } }
      }
    }`;
    const res = await fetch(`https://${shop}/admin/api/${apiVersion}/graphql.json`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Shopify-Access-Token": token },
      body: JSON.stringify({ query, variables: { cursor } }),
    });

    if (!res.ok) {
      const detail = await res.text();
      await admin.from("sync_log").insert({ fonte: "shopify_estoque", status: "erro", mensagem: `graphql: ${detail}` });
      return { ok: false, error: "graphql_failed", detail };
    }

    const body = await res.json();
    if (body.errors) {
      await admin
        .from("sync_log")
        .insert({ fonte: "shopify_estoque", status: "erro", mensagem: `graphql: ${JSON.stringify(body.errors)}` });
      return { ok: false, error: "graphql_errors", detail: body.errors };
    }

    const edges = body.data?.productVariants?.edges ?? [];
    for (const { node } of edges) {
      const inventoryItemId = node.inventoryItem?.id;
      if (!inventoryItemId) continue;
      const { error } = await admin.from("produtos_estoque").upsert(
        {
          inventory_item_id: inventoryItemId,
          sku: node.sku ?? null,
          nome: node.displayName ?? null,
          estoque_atual: node.inventoryQuantity ?? 0,
          atualizado_em: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
        { onConflict: "inventory_item_id" },
      );
      if (error) throw new Error(error.message);
      total++;
    }

    const pageInfo = body.data?.productVariants?.pageInfo;
    if (!pageInfo?.hasNextPage) break;
    cursor = pageInfo.endCursor;
  }

  await admin
    .from("sync_log")
    .insert({ fonte: "shopify_estoque", status: "ok", mensagem: "sincronizado via Admin API GraphQL", registros: total });

  return { ok: true, registros: total };
}

async function refreshEstoqueItem(input: { inventory_item_id: string | number }) {
  const shop = await getConfig("shopify_shop_domain");
  const token = await getConfig("shopify_access_token");
  const apiVersion = (await getConfig("shopify_api_version")) ?? "2025-01";
  if (!shop || !token) return { ok: false, error: "not_installed" };

  const gid = String(input.inventory_item_id).startsWith("gid://")
    ? String(input.inventory_item_id)
    : `gid://shopify/InventoryItem/${input.inventory_item_id}`;

  const query = `query($id: ID!) {
    inventoryItem(id: $id) {
      id
      variant { sku displayName inventoryQuantity }
    }
  }`;
  const res = await fetch(`https://${shop}/admin/api/${apiVersion}/graphql.json`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Shopify-Access-Token": token },
    body: JSON.stringify({ query, variables: { id: gid } }),
  });
  if (!res.ok) return { ok: false, error: "graphql_failed", detail: await res.text() };

  const body = await res.json();
  const item = body.data?.inventoryItem;
  if (!item?.variant) return { ok: false, error: "not_found" };

  const { error } = await admin.from("produtos_estoque").upsert(
    {
      inventory_item_id: item.id,
      sku: item.variant.sku ?? null,
      nome: item.variant.displayName ?? null,
      estoque_atual: item.variant.inventoryQuantity ?? 0,
      atualizado_em: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    { onConflict: "inventory_item_id" },
  );
  if (error) throw new Error(error.message);
  return { ok: true };
}

async function getShopifyLocationId(shop: string, token: string, apiVersion: string): Promise<string | null> {
  const cached = await getConfig("shopify_location_id");
  if (cached) return cached;

  const query = `{ locations(first: 1) { edges { node { id } } } }`;
  const res = await fetch(`https://${shop}/admin/api/${apiVersion}/graphql.json`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Shopify-Access-Token": token },
    body: JSON.stringify({ query }),
  });
  if (!res.ok) return null;

  const body = await res.json();
  const id = body.data?.locations?.edges?.[0]?.node?.id ?? null;
  if (id) await setConfig("shopify_location_id", id);
  return id;
}

async function ajustarEstoqueGuru(input: { guru_oferta_id: string; quantidade_vendida: number }) {
  const { data: receitas, error } = await admin
    .from("guru_oferta_estoque")
    .select("*")
    .eq("guru_oferta_id", input.guru_oferta_id);
  if (error) throw new Error(error.message);

  if (!receitas || !receitas.length) {
    await admin.from("sync_log").insert({
      fonte: "guru_estoque",
      status: "erro",
      mensagem: `Sem receita de estoque cadastrada pra oferta Guru ${input.guru_oferta_id} — venda gravada, estoque não ajustado.`,
    });
    return { ok: false, error: "sem_receita" };
  }

  const shop = await getConfig("shopify_shop_domain");
  const token = await getConfig("shopify_access_token");
  const apiVersion = (await getConfig("shopify_api_version")) ?? "2025-01";
  if (!shop || !token) return { ok: false, error: "not_installed" };

  const locationId = await getShopifyLocationId(shop, token, apiVersion);
  if (!locationId) {
    await admin.from("sync_log").insert({
      fonte: "guru_estoque",
      status: "erro",
      mensagem: "Não foi possível obter a location da Shopify pra ajustar estoque.",
    });
    return { ok: false, error: "sem_location" };
  }

  const mutation = `mutation adjustQty($input: InventoryAdjustQuantitiesInput!) {
    inventoryAdjustQuantities(input: $input) {
      inventoryAdjustmentGroup { createdAt }
      userErrors { field message }
    }
  }`;

  const ajustes: Array<{ inventory_item_id: string; delta: number; ok: boolean }> = [];
  for (const r of receitas as any[]) {
    const delta = -Math.abs(r.unidades_por_venda * input.quantidade_vendida);
    const res = await fetch(`https://${shop}/admin/api/${apiVersion}/graphql.json`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Shopify-Access-Token": token },
      body: JSON.stringify({
        query: mutation,
        variables: {
          input: {
            reason: "correction",
            name: "available",
            changes: [{ inventoryItemId: r.inventory_item_id, locationId, delta }],
          },
        },
      }),
    });
    const body = await res.json().catch(() => ({}));
    const userErrors = body?.data?.inventoryAdjustQuantities?.userErrors ?? [];
    const ok = res.ok && userErrors.length === 0;
    ajustes.push({ inventory_item_id: r.inventory_item_id, delta, ok });

    await admin.from("sync_log").insert({
      fonte: "guru_estoque",
      status: ok ? "ok" : "erro",
      mensagem: ok
        ? `Oferta ${input.guru_oferta_id}: ${r.inventory_item_id} ajustado em ${delta}`
        : `Oferta ${input.guru_oferta_id}: falha ao ajustar ${r.inventory_item_id} — ${JSON.stringify(userErrors ?? body)}`,
    });

    if (ok) {
      await refreshEstoqueItem({ inventory_item_id: r.inventory_item_id });
    }
  }

  return { ok: ajustes.every((a) => a.ok), ajustes };
}

function pick(...getters: Array<() => unknown>): any {
  for (const g of getters) {
    try {
      const v = g();
      if (v !== undefined && v !== null && v !== "") return v;
    } catch {
      // tenta o próximo caminho
    }
  }
  return null;
}

// Campos abaixo batem com o payload REAL do webhook Guru (confirmado via pinData
// real do workflow n8n "[VermeFree] Gatilho - Recuperação de Vendas - Guru"), não
// com um formato hipotético — a versão anterior desta função nunca processou um
// pedido de verdade porque os caminhos (`p.tracking.*`, `p.dates.confirmed_at`,
// `p.product.name` etc) não existem no payload real do Guru.
function extrairOfertaId(payload: any): string | null {
  const direto = pick(() => payload.product?.offer?.id, () => payload.product?.id);
  return direto ? String(direto) : null;
}

function extrairCupom(p: any): string | null {
  const c = pick(() => p.payment?.coupon?.coupon_code, () => p.payment?.coupon_code);
  return typeof c === "string" && c.trim() ? c : null;
}

function montarEndereco(payload: any): string | null {
  const c = payload?.contact ?? {};
  const partes = [
    c.address,
    c.address_number,
    c.address_comp,
    c.address_district,
    c.address_city,
    c.address_state,
    c.address_zip_code,
  ].filter(Boolean);
  return partes.length ? partes.join(", ") : null;
}

async function processarVendaGuru(payload: unknown) {
  const { data: rawRow, error: rawErr } = await admin
    .from("guru_webhooks_raw")
    .insert({ payload: payload as any })
    .select("id")
    .single();
  if (rawErr) throw new Error(rawErr.message);

  const p = (payload ?? {}) as any;

  const status = String(p.status ?? "").toLowerCase();
  const aprovado = ["approved", "aprovada", "aprovado", "paid", "pago"].includes(status);

  if (!aprovado) {
    await admin.from("guru_webhooks_raw").update({ processado: true }).eq("id", rawRow.id);
    return { ok: true, gravado: false, motivo: `status não-aprovado: ${status || "desconhecido"}` };
  }

  // marketplace_id é o identificador único da transação no payload real
  // (não existe um "id" solto no topo do payload do Guru).
  const idExterno = pick(() => p.payment?.marketplace_id, () => p.id, () => p.transaction?.id);
  const email = p.contact?.email ?? null;
  const nome = p.contact?.name ?? null;
  const telefone =
    p.contact?.phone_number != null
      ? `${p.contact?.phone_local_code ?? ""}${p.contact.phone_number}`
      : null;

  const item = Array.isArray(p.items) ? p.items[0] : null;
  const produto = item?.name ?? null;
  const quantidade = num(item?.qty) || 1;

  // Mesmo fallback aplicado no node "Supabase - Compra Aprovada" do n8n: alguns
  // payloads chegam sem payment.total preenchido.
  const valor = num(
    pick(() => p.payment?.total, () => p.payment?.gross, () => item?.total_value, () => item?.unit_value),
  );

  const cupom = extrairCupom(p);
  const pagamento = p.payment?.method ?? null;
  const utmSource = p.source?.utm_source ?? null;
  const utmCampaign = p.source?.utm_campaign ?? null;
  const utmMedium = p.source?.utm_medium ?? null;
  const utmContent = p.source?.utm_content ?? null;
  const utmTerm = p.source?.utm_term ?? null;

  const dataRaw = pick(() => p.dates?.ordered_at, () => p.dates?.created_at);
  const data = normalizarData(dataRaw) ?? new Date().toISOString().slice(0, 10);

  const linha = {
    data,
    id_externo: idExterno ? String(idExterno) : null,
    email,
    nome,
    telefone,
    produto,
    valor,
    quantidade: String(quantidade),
    desconto: null,
    frete: 0,
    cupom,
    pagamento,
    utm_source: utmSource,
    utm_campaign: utmCampaign,
    utm_medium: utmMedium,
    utm_content: utmContent,
    utm_term: utmTerm,
    "endereço_completo": montarEndereco(p),
    plataforma: "Guru",
  };

  const { error: insertErr } = await admin
    .from("compra_aprovada")
    .upsert(linha, { onConflict: "plataforma,id_externo", ignoreDuplicates: true });
  if (insertErr) {
    await admin.from("guru_webhooks_raw").update({ erro: insertErr.message }).eq("id", rawRow.id);
    throw new Error(insertErr.message);
  }

  await admin.from("guru_webhooks_raw").update({ processado: true }).eq("id", rawRow.id);

  const ofertaId = extrairOfertaId(p);
  let estoque: unknown = { ok: false, error: "sem_oferta_id" };
  if (ofertaId) {
    try {
      estoque = await ajustarEstoqueGuru({ guru_oferta_id: ofertaId, quantidade_vendida: quantidade });
    } catch (e) {
      estoque = { ok: false, error: e instanceof Error ? e.message : String(e) };
    }
  }

  return { ok: true, gravado: true, id_externo: idExterno, estoque };
}

function normalizarData(raw: unknown): string | null {
  if (!raw) return null;
  const s = String(raw);
  const br = s.match(/^(\d{2})\/(\d{2})\/(\d{4})/);
  if (br) return `${br[3]}-${br[2]}-${br[1]}`;
  const iso = s.match(/^(\d{4}-\d{2}-\d{2})/);
  if (iso) return iso[1];
  const d = new Date(s);
  return Number.isNaN(d.getTime()) ? null : d.toISOString().slice(0, 10);
}

async function logSync(input: { fonte: string; status: string; mensagem?: string | null }) {
  const { error } = await admin.from("sync_log").insert({
    fonte: input.fonte,
    status: input.status,
    mensagem: input.mensagem ?? null,
  });
  if (error) throw new Error(error.message);
  return { ok: true };
}

function actionValue(raw: string | null, type: string): number {
  if (!raw) return 0;
  try {
    const arr = JSON.parse(raw) as Array<{ action_type: string; value: string }>;
    const found = arr.find((a) => a.action_type === type);
    return found ? Number(found.value ?? 0) : 0;
  } catch {
    return 0;
  }
}

// ROAS-alvo fixo por enquanto (igual ao padrão usado como fallback pela Botanika
// quando não há margem/breakeven calculado) — fica mais preciso quando o COGS
// por SKU (em vez de por categoria) estiver disponível pra calcular o ROAS de
// breakeven real por produto.
const ROAS_ALVO_CRIATIVO = 3.0;

function statusCriativo(roasReal: number, temGasto: boolean): "escalar" | "observar" | "matar" | null {
  if (!temGasto) return null;
  if (roasReal >= ROAS_ALVO_CRIATIVO) return "escalar";
  if (roasReal >= ROAS_ALVO_CRIATIVO / 2) return "observar";
  return "matar";
}

// Status binário (igual UI de referência da Botanika): "manter" cobre
// escalar+observar, "pausar" cobre matar. Mesmo corte de ROAS_ALVO_CRIATIVO/2.
function statusOperacionalCriativo(roasReal: number, temGasto: boolean): "manter" | "pausar" | null {
  if (!temGasto) return null;
  return roasReal >= ROAS_ALVO_CRIATIVO / 2 ? "manter" : "pausar";
}

// utm_content/utm_campaign de anúncio da Meta às vezes vem só o ID
// ("120252052398960323"), às vezes "nome|id" — pega sempre o último bloco de
// 6+ dígitos, que é o ID real do objeto na Meta (mesma técnica da Botanika).
function extrairIdMeta(v: string | null): string | null {
  const m = String(v ?? "").match(/(\d{6,})$/);
  return m ? m[1] : null;
}

async function fetchCampanhas(p: Periodo) {
  const { data: rows, error } = await admin
    .from("meta_ads")
    .select(
      "campaign_id, campaign_name, ad_id, ad_name, date_start, spend, impressions, clicks, reach, actions, action_values",
    )
    .gte("date_start", p.from)
    .lte("date_start", p.to);
  if (error) throw new Error(error.message);

  const { data: orders } = await admin
    .from("compra_aprovada")
    .select("valor, utm_campaign, utm_content, data")
    .gte("data", p.from)
    .lte("data", p.to)
    .not("valor", "is", null);

  const vendasPorCampanha = new Map<string, number>();
  const vendasPorCriativo = new Map<string, { pedidos: number; valor: number }>();
  for (const o of (orders ?? []) as any[]) {
    if (o.utm_campaign) {
      const k = String(o.utm_campaign).toLowerCase();
      vendasPorCampanha.set(k, (vendasPorCampanha.get(k) ?? 0) + num(o.valor));
    }
    const adId = extrairIdMeta(o.utm_content);
    if (adId) {
      const cur = vendasPorCriativo.get(adId) ?? { pedidos: 0, valor: 0 };
      cur.pedidos += 1;
      cur.valor += num(o.valor);
      vendasPorCriativo.set(adId, cur);
    }
  }

  type Agg = {
    campaign_id: string;
    campaign_name: string;
    objective: string;
    conversion_type: string;
    spend: number;
    impressions: number;
    clicks: number;
    reach: number;
    conversions: number;
    purchases: number;
    purchase_value: number;
  };
  type AdAgg = {
    ad_id: string;
    ad_name: string;
    spend: number;
    impressions: number;
    clicks: number;
    purchases: number;
    purchase_value: number;
  };
  const agg = new Map<string, Agg>();
  const adAgg = new Map<string, AdAgg>();
  const totalGeral = { spend: 0, impressions: 0, clicks: 0, purchases: 0, purchase_value: 0 };
  const serieMap = new Map<string, { dia: string; spend: number; purchase_value: number }>();

  for (const r of (rows ?? []) as any[]) {
    const key = r.campaign_id ?? "sem-campanha";
    const purchases = actionValue(r.actions, "omni_purchase");
    const purchaseValue = actionValue(r.action_values, "omni_purchase");

    const cur: Agg =
      agg.get(key) ??
      {
        campaign_id: key,
        campaign_name: r.campaign_name ?? key,
        objective: "—",
        conversion_type: "omni_purchase",
        spend: 0,
        impressions: 0,
        clicks: 0,
        reach: 0,
        conversions: 0,
        purchases: 0,
        purchase_value: 0,
      };
    cur.spend += num(r.spend);
    cur.impressions += num(r.impressions);
    cur.clicks += num(r.clicks);
    cur.reach += num(r.reach);
    cur.purchases += purchases;
    cur.conversions += purchases;
    cur.purchase_value += purchaseValue;
    agg.set(key, cur);

    if (r.ad_id) {
      const adKey = String(r.ad_id);
      const adCur: AdAgg =
        adAgg.get(adKey) ??
        {
          ad_id: adKey,
          ad_name: r.ad_name ?? adKey,
          spend: 0,
          impressions: 0,
          clicks: 0,
          purchases: 0,
          purchase_value: 0,
        };
      adCur.spend += num(r.spend);
      adCur.impressions += num(r.impressions);
      adCur.clicks += num(r.clicks);
      adCur.purchases += purchases;
      adCur.purchase_value += purchaseValue;
      adAgg.set(adKey, adCur);
    }

    totalGeral.spend += num(r.spend);
    totalGeral.impressions += num(r.impressions);
    totalGeral.clicks += num(r.clicks);
    totalGeral.purchases += purchases;
    totalGeral.purchase_value += purchaseValue;

    const dia = String(r.date_start).slice(0, 10);
    const scur = serieMap.get(dia) ?? { dia, spend: 0, purchase_value: 0 };
    scur.spend += num(r.spend);
    scur.purchase_value += purchaseValue;
    serieMap.set(dia, scur);
  }

  const campanhas = [...agg.values()].map((c) => {
    const vendasReais =
      (vendasPorCampanha.get(c.campaign_id.toLowerCase()) ?? 0) +
      (vendasPorCampanha.get(c.campaign_name.toLowerCase()) ?? 0);
    return {
      ...c,
      link_clicks: c.clicks,
      roasMeta: c.spend ? c.purchase_value / c.spend : 0,
      roasReal: c.spend ? vendasReais / c.spend : 0,
      vendasReais,
    };
  });

  const vendasReaisTotal = campanhas.reduce((s, c) => s + c.vendasReais, 0);

  // Série diária real (pra sparkline dos cards de KPI) + contagem de pedidos
  // reais no mesmo critério de atribuição por campanha usado em vendasReaisTotal
  // (reusa os orders já buscados, sem query extra).
  const chavesCampanhaValidas = new Set<string>();
  for (const c of agg.values()) {
    chavesCampanhaValidas.add(c.campaign_id.toLowerCase());
    chavesCampanhaValidas.add(c.campaign_name.toLowerCase());
  }
  const serieRealMap = new Map<string, { vendasReais: number; pedidos: number }>();
  let pedidosReaisCampanha = 0;
  for (const o of (orders ?? []) as any[]) {
    const k = String(o.utm_campaign ?? "").toLowerCase();
    if (!k || !chavesCampanhaValidas.has(k)) continue;
    pedidosReaisCampanha += 1;
    const dia = String(o.data).slice(0, 10);
    const s = serieRealMap.get(dia) ?? { vendasReais: 0, pedidos: 0 };
    s.vendasReais += num(o.valor);
    s.pedidos += 1;
    serieRealMap.set(dia, s);
  }

  const { data: criativosInfo } = await admin
    .from("meta_ads_criativos")
    .select("ad_id, thumbnail_url, permalink_url");
  const thumbMap = new Map<string, { thumbnailUrl: string | null; permalinkUrl: string | null }>(
    (criativosInfo ?? []).map((c: any) => [c.ad_id, { thumbnailUrl: c.thumbnail_url, permalinkUrl: c.permalink_url }]),
  );

  const criativos = [...adAgg.values()]
    .map((a) => {
      const real = vendasPorCriativo.get(a.ad_id) ?? { pedidos: 0, valor: 0 };
      const roasMeta = a.spend ? a.purchase_value / a.spend : 0;
      const roasReal = a.spend ? real.valor / a.spend : 0;
      const info = thumbMap.get(a.ad_id);
      return {
        ad_id: a.ad_id,
        ad_name: a.ad_name,
        spend: a.spend,
        impressions: a.impressions,
        clicks: a.clicks,
        purchasesMeta: a.purchases,
        purchaseValueMeta: a.purchase_value,
        roasMeta,
        cpaMeta: a.purchases ? a.spend / a.purchases : 0,
        pedidosReais: real.pedidos,
        faturamentoReal: real.valor,
        roasReal,
        cpaReal: real.pedidos ? a.spend / real.pedidos : 0,
        status: statusCriativo(roasReal, a.spend > 0),
        statusOperacional: statusOperacionalCriativo(roasReal, a.spend > 0),
        thumbnailUrl: info?.thumbnailUrl ?? null,
        permalinkUrl: info?.permalinkUrl ?? null,
      };
    })
    .sort((a, b) => b.spend - a.spend);

  const roasMetaTotal = totalGeral.spend ? totalGeral.purchase_value / totalGeral.spend : 0;
  const roasRealTotal = totalGeral.spend ? vendasReaisTotal / totalGeral.spend : 0;
  const diferencaPct = roasMetaTotal > 0 ? (roasRealTotal / roasMetaTotal - 1) * 100 : null;
  const confianca: "alta" | "media" | "baixa" | null =
    diferencaPct == null ? null : Math.abs(diferencaPct) < 15 ? "alta" : Math.abs(diferencaPct) < 40 ? "media" : "baixa";
  const pedidosReaisTotal = criativos.reduce((s, c) => s + c.pedidosReais, 0);

  // Narrativa da Confiança da Meta (mesmo critério de atribuição por
  // campanha de vendasReaisTotal/roasRealTotal, pra bater com os 2 números
  // mostrados ali).
  const inflacaoPct = roasRealTotal > 0 && roasMetaTotal > 0 ? (roasMetaTotal / roasRealTotal - 1) * 100 : null;
  const diferencaConversoesPct =
    pedidosReaisCampanha > 0 ? ((totalGeral.purchases - pedidosReaisCampanha) / pedidosReaisCampanha) * 100 : null;
  let recompraPct = 0;
  try {
    const { data } = await admin.rpc("recompra_taxa", { p_from: p.from, p_to: p.to });
    const r = (Array.isArray(data) ? data[0] : data) as { taxa_recompra_pct?: number } | null;
    recompraPct = Number(r?.taxa_recompra_pct ?? 0);
  } catch {
    recompraPct = 0;
  }

  // Comparação vs período anterior + série diária real, pros 4 cards de KPI
  // do topo (Investimento/ROAS Real/CPA/Faturamento atribuído). CPA aqui usa
  // o mesmo critério de atribuição por campanha (pedidosReaisCampanha), não
  // o critério por criativo usado em total.cpaReal — são dois recortes
  // diferentes dos mesmos dados, mantidos separados de propósito.
  const anterior = await totaisCampanhaSimples(periodoAnterior(p));
  const cpaRealCampanha = pedidosReaisCampanha ? totalGeral.spend / pedidosReaisCampanha : 0;

  const serieCompleta = [...serieMap.values()]
    .sort((a, b) => a.dia.localeCompare(b.dia))
    .map((s) => {
      const real = serieRealMap.get(s.dia) ?? { vendasReais: 0, pedidos: 0 };
      return {
        dia: s.dia,
        spend: s.spend,
        purchase_value: s.purchase_value,
        vendasReais: real.vendasReais,
        roasReal: s.spend ? real.vendasReais / s.spend : 0,
        cpaReal: real.pedidos ? s.spend / real.pedidos : 0,
      };
    });

  return {
    periodo: p,
    campanhas: campanhas.sort((a, b) => b.spend - a.spend),
    criativos,
    posicionamentos: [] as Array<{
      platform_position: string;
      spend: number;
      impressions: number;
      clicks: number;
      purchases: number;
    }>,
    serie: [...serieMap.values()].sort((a, b) => a.dia.localeCompare(b.dia)),
    total: {
      ...totalGeral,
      vendasReais: vendasReaisTotal,
      roasMeta: roasMetaTotal,
      roasReal: roasRealTotal,
      pedidosReais: pedidosReaisTotal,
      cpaReal: pedidosReaisTotal ? totalGeral.spend / pedidosReaisTotal : 0,
    },
    confiancaMeta: {
      roasMeta: roasMetaTotal,
      roasReal: roasRealTotal,
      diferencaPct,
      confianca,
      inflacaoPct,
      conversoesMeta: totalGeral.purchases,
      pedidosReaisAtribuidos: pedidosReaisCampanha,
      diferencaConversoesPct,
      recompraPct,
    },
    kpis: {
      investimento: {
        atual: totalGeral.spend,
        anterior: anterior.spend,
        deltaPct: deltaPct(totalGeral.spend, anterior.spend),
      },
      roasReal: {
        atual: roasRealTotal,
        anterior: anterior.roasReal,
        deltaPct: deltaPct(roasRealTotal, anterior.roasReal),
      },
      cpa: {
        atual: cpaRealCampanha,
        anterior: anterior.cpaReal,
        deltaPct: deltaPct(cpaRealCampanha, anterior.cpaReal),
      },
      faturamentoAtribuido: {
        atual: vendasReaisTotal,
        anterior: anterior.vendasReais,
        deltaPct: deltaPct(vendasReaisTotal, anterior.vendasReais),
      },
      serie: serieCompleta,
    },
    roasAlvo: ROAS_ALVO_CRIATIVO,
  };
}

// Totais simples (sem detalhamento por campanha/criativo) pro período
// anterior usado nos deltas dos cards de KPI — mesmo critério de atribuição
// por campanha do fetchCampanhas principal, mas sem reaproveitar queries
// (período diferente).
async function totaisCampanhaSimples(p: Periodo) {
  const { data: rows } = await admin
    .from("meta_ads")
    .select("campaign_id, campaign_name, spend, action_values")
    .gte("date_start", p.from)
    .lte("date_start", p.to);

  const agg = new Map<string, { campaign_id: string; campaign_name: string }>();
  let spend = 0;
  let purchaseValue = 0;
  for (const r of (rows ?? []) as any[]) {
    const key = r.campaign_id ?? "sem-campanha";
    if (!agg.has(key)) agg.set(key, { campaign_id: key, campaign_name: r.campaign_name ?? key });
    spend += num(r.spend);
    purchaseValue += actionValue(r.action_values, "omni_purchase");
  }

  const chavesValidas = new Set<string>();
  for (const c of agg.values()) {
    chavesValidas.add(c.campaign_id.toLowerCase());
    chavesValidas.add(c.campaign_name.toLowerCase());
  }

  const { data: orders } = await admin
    .from("compra_aprovada")
    .select("valor, utm_campaign")
    .gte("data", p.from)
    .lte("data", p.to)
    .not("valor", "is", null);

  let vendasReais = 0;
  let pedidosReais = 0;
  for (const o of (orders ?? []) as any[]) {
    const k = String(o.utm_campaign ?? "").toLowerCase();
    if (!k || !chavesValidas.has(k)) continue;
    vendasReais += num(o.valor);
    pedidosReais += 1;
  }

  return {
    spend,
    purchaseValueMeta: purchaseValue,
    vendasReais,
    pedidosReais,
    roasMeta: spend ? purchaseValue / spend : 0,
    roasReal: spend ? vendasReais / spend : 0,
    cpaReal: pedidosReais ? spend / pedidosReais : 0,
  };
}

async function fetchCupons() {
  const { data, error } = await admin.from("cupons_influencers").select("*").order("influencer");
  if (error) throw new Error(error.message);
  return data ?? [];
}

async function upsertCupom(input: {
  discount_code: string;
  influencer: string;
  categoria?: string | null;
  excluido_atribuicao?: boolean;
}) {
  const { error } = await admin.from("cupons_influencers").upsert(
    {
      discount_code: input.discount_code.toUpperCase(),
      influencer: input.influencer,
      categoria: input.categoria ?? null,
      excluido_atribuicao: input.excluido_atribuicao ?? false,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "discount_code" },
  );
  if (error) throw new Error(error.message);
  return { ok: true };
}

async function deleteCupom(code: string) {
  const { error } = await admin.from("cupons_influencers").delete().eq("discount_code", code);
  if (error) throw new Error(error.message);
  return { ok: true };
}

async function sincronizarCuponsUsados() {
  const { data: orders, error } = await admin
    .from("compra_aprovada")
    .select("cupom")
    .not("cupom", "is", null)
    .neq("cupom", "")
    .not("valor", "is", null);
  if (error) throw new Error(error.message);

  const codigos = new Set<string>();
  for (const o of (orders ?? []) as any[]) {
    const raw = String(o.cupom ?? "").trim();
    if (!raw) continue;
    codigos.add(raw.toUpperCase());
  }

  const { data: existentes, error: errExist } = await admin.from("cupons_influencers").select("discount_code");
  if (errExist) throw new Error(errExist.message);
  const jaMapeados = new Set((existentes ?? []).map((c: any) => c.discount_code));

  const novos = [...codigos].filter((c) => !jaMapeados.has(c)).sort();
  if (!novos.length) return { ok: true, importados: 0, codigos: [] };

  const { error: insertErr } = await admin.from("cupons_influencers").insert(
    novos.map((discount_code) => ({
      discount_code,
      influencer: "(a definir)",
      categoria: null,
      excluido_atribuicao: false,
    })),
  );
  if (insertErr) throw new Error(insertErr.message);

  return { ok: true, importados: novos.length, codigos: novos };
}

// Mesma geração de calendário do front (src/routes/metas.tsx `diasEntre`) —
// precisamos dela aqui pra somar o peso de TODOS os dias do período (dias
// sem linha em metas_dias valem peso 1, igual ao fallback do front), não só
// dos que têm peso explícito cadastrado.
function diasEntreServer(inicio: string, fim: string): string[] {
  const out: string[] = [];
  const d = new Date(`${inicio}T00:00:00Z`);
  const end = new Date(`${fim}T00:00:00Z`);
  while (d <= end && out.length < 180) {
    out.push(d.toISOString().slice(0, 10));
    d.setUTCDate(d.getUTCDate() + 1);
  }
  return out;
}

// Semana corrente (segunda a domingo) que contém `hojeStr`.
function semanaDe(hojeStr: string): { inicio: string; fim: string } {
  const d = new Date(`${hojeStr}T00:00:00Z`);
  const diaSemana = d.getUTCDay(); // 0=domingo .. 6=sábado
  const offsetSegunda = diaSemana === 0 ? -6 : 1 - diaSemana;
  const inicio = new Date(d);
  inicio.setUTCDate(d.getUTCDate() + offsetSegunda);
  const fim = new Date(inicio);
  fim.setUTCDate(inicio.getUTCDate() + 6);
  return { inicio: inicio.toISOString().slice(0, 10), fim: fim.toISOString().slice(0, 10) };
}

async function fetchMetas() {
  const { data: metas, error } = await admin
    .from("metas")
    .select("*")
    .order("slot")
    .order("created_at", { ascending: false });
  if (error) throw new Error(error.message);

  const ids = (metas ?? []).map((m: any) => m.id);
  const { data: dias } = ids.length
    ? await admin.from("metas_dias").select("*").in("meta_id", ids).order("dia")
    : { data: [] as any[] };

  const ativa: any = (metas ?? []).find((m: any) => m.ativa && !m.arquivada) ?? null;

  let progresso = { faturamento: 0, pedidos: 0 };
  // Ritmo da semana corrente: usa o mesmo peso-por-dia já cadastrado em
  // metas_dias pra saber quanto da meta "deveria" ter sido feito até agora
  // nesta semana, e compara com o faturamento real da loja no mesmo recorte
  // — clampado ao período da meta ativa (ex.: meta que começa na quinta só
  // conta a semana a partir da quinta).
  let semana: { inicio: string; fim: string; metaSemana: number; realizadoSemana: number; pedidosSemana: number } | null = null;

  if (ativa) {
    const { data: orders } = await admin
      .from("compra_aprovada")
      .select("valor")
      .gte("data", ativa.periodo_inicio)
      .lte("data", ativa.periodo_fim);
    progresso = {
      faturamento: (orders ?? []).reduce((s: number, o: any) => s + num(o.valor), 0),
      pedidos: (orders ?? []).length,
    };

    const hoje = new Date().toISOString().slice(0, 10);
    const bruta = semanaDe(hoje);
    const inicioClamp = bruta.inicio < ativa.periodo_inicio ? ativa.periodo_inicio : bruta.inicio;
    const fimClamp = bruta.fim > ativa.periodo_fim ? ativa.periodo_fim : bruta.fim;

    if (inicioClamp <= fimClamp) {
      const diasDaMeta = (dias ?? []).filter((d: any) => d.meta_id === ativa.id);
      const pesoMap = new Map<string, number>(diasDaMeta.map((d: any) => [d.dia, Number(d.peso)]));
      const pesoDe = (dia: string) => pesoMap.get(dia) ?? 1;

      const calendarioTotal = diasEntreServer(ativa.periodo_inicio, ativa.periodo_fim);
      const somaPesosTotal = calendarioTotal.reduce((s, d) => s + pesoDe(d), 0) || 1;
      const diasSemana = diasEntreServer(inicioClamp, fimClamp);
      const somaPesosSemana = diasSemana.reduce((s, d) => s + pesoDe(d), 0);
      const metaSemana = (Number(ativa.valor_alvo) * somaPesosSemana) / somaPesosTotal;

      const { data: ordersSemana } = await admin
        .from("compra_aprovada")
        .select("valor")
        .gte("data", inicioClamp)
        .lte("data", fimClamp)
        .not("valor", "is", null);
      const realizadoSemana = (ordersSemana ?? []).reduce((s: number, o: any) => s + num(o.valor), 0);

      semana = { inicio: inicioClamp, fim: fimClamp, metaSemana, realizadoSemana, pedidosSemana: (ordersSemana ?? []).length };
    }
  }

  return { metas: metas ?? [], dias: dias ?? [], ativaId: ativa?.id ?? null, progresso, semana };
}

async function upsertMeta(input: {
  id?: string | null;
  slot: number;
  nome: string;
  setor?: string | null;
  valor_alvo: number;
  pedidos_alvo: number;
  periodo_inicio: string;
  periodo_fim: string;
}) {
  const payload = {
    slot: input.slot,
    nome: input.nome,
    setor: input.setor || null,
    valor_alvo: input.valor_alvo,
    pedidos_alvo: input.pedidos_alvo,
    periodo_inicio: input.periodo_inicio,
    periodo_fim: input.periodo_fim,
    updated_at: new Date().toISOString(),
  };
  if (input.id) {
    const { error } = await admin.from("metas").update(payload).eq("id", input.id);
    if (error) throw new Error(error.message);
    return { ok: true, id: input.id };
  }
  const { data, error } = await admin.from("metas").insert(payload).select("id").single();
  if (error) throw new Error(error.message);
  return { ok: true, id: (data as any).id };
}

async function setMetaAtiva(id: string) {
  const off = await admin.from("metas").update({ ativa: false }).neq("id", id);
  if (off.error) throw new Error(off.error.message);
  const on = await admin.from("metas").update({ ativa: true, arquivada: false }).eq("id", id);
  if (on.error) throw new Error(on.error.message);
  return { ok: true };
}

async function arquivarMeta(id: string) {
  const { error } = await admin.from("metas").update({ arquivada: true, ativa: false }).eq("id", id);
  if (error) throw new Error(error.message);
  return { ok: true };
}

async function setPesoDia(input: { meta_id: string; dia: string; peso: number; tipo_dia: string }) {
  const { error } = await admin.from("metas_dias").upsert({ ...input }, { onConflict: "meta_id,dia" });
  if (error) throw new Error(error.message);
  return { ok: true };
}

// ===== Placar Semanal (cruza os 5 setores numa visão só) =====
//
// Reusa a MESMA regra de atribuição que cada aba já usa de verdade — não é
// uma versão simplificada/aproximada, senão os números daqui não bateriam
// com os das abas individuais (éCanalAtendimento, canalAutomacao,
// influencerDoCupom já existem como funções reaproveitáveis; Tráfego usa a
// mesma técnica de "chaves de campanha válidas no período" de
// fetchCampanhas; Social usa a mesma categoriaCanal+extrairIdMeta de
// fetchInstagram). Sempre semana corrente (segunda a domingo) vs semana
// anterior — independente do período escolhido no resto do dashboard, já
// que o objetivo aqui é "como fomos nesta semana", não um recorte livre.
type SetorChave = "trafego" | "influenciadores" | "atendimento" | "automacoes" | "social";
type AggSetor = { faturamento: number; pedidos: number };

async function receitaPorSetor(from: string, to: string): Promise<Record<SetorChave, AggSetor> & { faturamentoTotal: number; pedidosTotal: number }> {
  const [{ data: orders, error: ordersErr }, { data: metaAdsRows }, { data: cuponsRows }] = await Promise.all([
    admin
      .from("compra_aprovada")
      .select("valor, utm_source, utm_content, utm_campaign, cupom")
      .gte("data", from)
      .lte("data", to)
      .not("valor", "is", null),
    admin.from("meta_ads").select("campaign_id, campaign_name").gte("date_start", from).lte("date_start", to),
    admin.from("cupons_influencers").select("*"),
  ]);
  if (ordersErr) throw new Error(ordersErr.message);

  const chavesCampanhaValidas = new Set<string>();
  for (const r of (metaAdsRows ?? []) as any[]) {
    if (r.campaign_id) chavesCampanhaValidas.add(String(r.campaign_id).toLowerCase());
    if (r.campaign_name) chavesCampanhaValidas.add(String(r.campaign_name).toLowerCase());
  }
  const mapaCupom = new Map<string, any>((cuponsRows ?? []).map((c: any) => [String(c.discount_code).toUpperCase(), c]));

  const zero = (): AggSetor => ({ faturamento: 0, pedidos: 0 });
  const out: Record<SetorChave, AggSetor> = {
    trafego: zero(),
    influenciadores: zero(),
    atendimento: zero(),
    automacoes: zero(),
    social: zero(),
  };
  let faturamentoTotal = 0;
  let pedidosTotal = 0;

  for (const o of (orders ?? []) as any[]) {
    const v = num(o.valor);
    faturamentoTotal += v;
    pedidosTotal += 1;

    const kCampanha = String(o.utm_campaign ?? "").toLowerCase();
    if (kCampanha && chavesCampanhaValidas.has(kCampanha)) {
      out.trafego.faturamento += v;
      out.trafego.pedidos += 1;
    }

    if (influencerDoCupom(o.cupom, mapaCupom)) {
      out.influenciadores.faturamento += v;
      out.influenciadores.pedidos += 1;
    }

    if (éCanalAtendimento(o.utm_source)) {
      out.atendimento.faturamento += v;
      out.atendimento.pedidos += 1;
    }

    if (canalAutomacao(o.utm_source)) {
      out.automacoes.faturamento += v;
      out.automacoes.pedidos += 1;
    }

    if (categoriaCanal(o.utm_source) === "Instagram" && extrairIdMeta(o.utm_content) === null) {
      out.social.faturamento += v;
      out.social.pedidos += 1;
    }
  }

  return { ...out, faturamentoTotal, pedidosTotal };
}

async function fetchPlacarSemanal() {
  const hoje = new Date().toISOString().slice(0, 10);
  const semanaAtual = semanaDe(hoje);
  const semanaAnterior = { inicio: addDaysStr(semanaAtual.inicio, -7), fim: addDaysStr(semanaAtual.fim, -7) };

  const [atual, anterior] = await Promise.all([
    receitaPorSetor(semanaAtual.inicio, semanaAtual.fim),
    receitaPorSetor(semanaAnterior.inicio, semanaAnterior.fim),
  ]);

  const SETORES: Array<{ chave: SetorChave; nome: string }> = [
    { chave: "trafego", nome: "Tráfego" },
    { chave: "influenciadores", nome: "Influenciadores" },
    { chave: "atendimento", nome: "Atendimento" },
    { chave: "automacoes", nome: "Automações" },
    { chave: "social", nome: "Social Media" },
  ];

  const placar = SETORES.map(({ chave, nome }) => {
    const a = atual[chave];
    const b = anterior[chave];
    return {
      setor: nome,
      faturamento: a.faturamento,
      pedidos: a.pedidos,
      faturamentoAnterior: b.faturamento,
      deltaPct: deltaPct(a.faturamento, b.faturamento),
      pctDoTotal: atual.faturamentoTotal ? (a.faturamento / atual.faturamentoTotal) * 100 : null,
    };
  }).sort((x, y) => y.faturamento - x.faturamento);

  return {
    semana: semanaAtual,
    semanaAnterior,
    faturamentoTotal: atual.faturamentoTotal,
    pedidosTotal: atual.pedidosTotal,
    faturamentoTotalAnterior: anterior.faturamentoTotal,
    deltaTotalPct: deltaPct(atual.faturamentoTotal, anterior.faturamentoTotal),
    placar,
  };
}

// ===== Meta Ads (sync direto na Graph API) =====
const META_AD_ACCOUNT = "act_1317272150350067"; // [CA01] VermeFree
const META_BUSINESS_ID = "566603980392034"; // Business Manager VermeFree
const META_API_VERSION = "v22.0";
const IG_USER_ID = "17841480684334514"; // @vermefree

type MetaAction = { action_type: string; value: string };
type MetaInsight = {
  ad_id: string;
  ad_name?: string | null;
  adset_id?: string | null;
  adset_name?: string | null;
  campaign_id?: string | null;
  campaign_name?: string | null;
  date_start: string;
  date_stop: string;
  spend?: string;
  clicks?: string;
  impressions?: string;
  reach?: string;
  frequency?: string;
  ctr?: string;
  cpm?: string;
  cpc?: string;
  inline_link_clicks?: string;
  actions?: MetaAction[];
  action_values?: MetaAction[];
};

async function fetchAllMetaPages(url: string): Promise<MetaInsight[]> {
  const out: MetaInsight[] = [];
  let next: string | null = url;
  let pages = 0;
  while (next && pages < 50) {
    pages++;
    const res = await fetch(next);
    const json = await res.json();
    if (!res.ok || json.error) {
      throw new Error(`Meta API ${res.status}: ${json?.error?.message ?? JSON.stringify(json).slice(0, 300)}`);
    }
    if (json.data) out.push(...json.data);
    next = json.paging?.next ?? null;
  }
  return out;
}

async function syncMetaAds() {
  const token = Deno.env.get("META_ACCESS_TOKEN");
  if (!token) {
    await admin
      .from("sync_log")
      .insert({ fonte: "meta_ads", status: "erro", mensagem: "META_ACCESS_TOKEN não configurado" });
    return { ok: false, error: "missing_token" };
  }

  const hoje = new Date();
  const desde = new Date(hoje.getTime() - 37 * 86400000);
  const since = desde.toISOString().slice(0, 10);
  const until = hoje.toISOString().slice(0, 10);
  const timeRange = encodeURIComponent(JSON.stringify({ since, until }));

  const fields = [
    "ad_id",
    "ad_name",
    "adset_id",
    "adset_name",
    "campaign_id",
    "campaign_name",
    "spend",
    "clicks",
    "impressions",
    "reach",
    "frequency",
    "ctr",
    "cpm",
    "cpc",
    "inline_link_clicks",
    "actions",
    "action_values",
  ].join(",");

  const url =
    `https://graph.facebook.com/${META_API_VERSION}/${META_AD_ACCOUNT}/insights` +
    `?level=ad&time_increment=1&time_range=${timeRange}&fields=${fields}&limit=500&access_token=${token}`;

  let rows: MetaInsight[];
  try {
    rows = await fetchAllMetaPages(url);
  } catch (e) {
    const mensagem = e instanceof Error ? e.message : String(e);
    await admin.from("sync_log").insert({ fonte: "meta_ads", status: "erro", mensagem });
    return { ok: false, error: mensagem };
  }

  const agora = new Date().toISOString().slice(0, 10);
  let gravados = 0;
  for (let i = 0; i < rows.length; i += 500) {
    const lote = rows.slice(i, i + 500).map((r) => ({
      date: r.date_start,
      act_number: META_AD_ACCOUNT,
      business_id: META_BUSINESS_ID,
      ad_id: r.ad_id,
      ad_name: r.ad_name ?? null,
      adset_id: r.adset_id ?? null,
      adset_name: r.adset_name ?? null,
      campaign_id: r.campaign_id ?? null,
      campaign_name: r.campaign_name ?? null,
      date_start: r.date_start,
      date_stop: r.date_stop,
      spend: r.spend != null ? Number(r.spend) : 0,
      clicks: r.clicks != null ? Number(r.clicks) : 0,
      impressions: r.impressions != null ? Number(r.impressions) : 0,
      reach: r.reach != null ? Number(r.reach) : 0,
      frequency: r.frequency != null ? Number(r.frequency) : null,
      ctr: r.ctr != null ? Number(r.ctr) : null,
      cpm: r.cpm != null ? Number(r.cpm) : null,
      cpc: r.cpc != null ? Number(r.cpc) : null,
      inline_link_clicks: r.inline_link_clicks ?? null,
      actions: r.actions ? JSON.stringify(r.actions) : null,
      action_values: r.action_values ? JSON.stringify(r.action_values) : null,
      inserted_at: agora,
    }));
    const { error } = await admin.from("meta_ads").upsert(lote, { onConflict: "ad_id,date_start" });
    if (error) throw new Error(error.message);
    gravados += lote.length;
  }

  await admin.from("sync_log").insert({
    fonte: "meta_ads",
    status: "ok",
    mensagem: `sincronizado via Graph API ${META_API_VERSION} (${since} a ${until})`,
    registros: gravados,
  });

  // Thumbnail do criativo: não vem no /insights, precisa de uma chamada
  // separada. Busca só pelos ad_ids que apareceram no insights DESTE sync
  // (últimos 37 dias) via "ids=" em lotes de 50 — não o /ads da conta
  // inteira, que traria todo o histórico de anúncios desde sempre e ficaria
  // mais lento/pesado a cada rodada hourly conforme a conta envelhece.
  // Não derruba o sync de insights se falhar — só loga em separado.
  try {
    const idsUnicos = [...new Set(rows.map((r) => r.ad_id).filter(Boolean))];
    const agoraCriativos = new Date().toISOString();
    let gravadosCriativos = 0;
    for (let i = 0; i < idsUnicos.length; i += 50) {
      const lote = idsUnicos.slice(i, i + 50);
      const idsUrl =
        `https://graph.facebook.com/${META_API_VERSION}/` +
        `?ids=${lote.join(",")}&fields=id,creative{thumbnail_url},permalink_url&access_token=${token}`;
      const res = await fetch(idsUrl);
      const json = await res.json();
      if (!res.ok || json.error) {
        throw new Error(`Meta API ${res.status}: ${json?.error?.message ?? JSON.stringify(json).slice(0, 300)}`);
      }
      const linhas = lote
        .filter((id) => json[id])
        .map((id) => ({
          ad_id: id,
          thumbnail_url: json[id]?.creative?.thumbnail_url ?? null,
          permalink_url: json[id]?.permalink_url ?? null,
          atualizado_em: agoraCriativos,
        }));
      if (linhas.length) {
        const { error: critErr } = await admin.from("meta_ads_criativos").upsert(linhas, { onConflict: "ad_id" });
        if (critErr) throw new Error(critErr.message);
        gravadosCriativos += linhas.length;
      }
    }
    await admin.from("sync_log").insert({
      fonte: "meta_ads_criativos",
      status: "ok",
      mensagem: `thumbnails sincronizados via Graph API ${META_API_VERSION} (${idsUnicos.length} ad_ids do período)`,
      registros: gravadosCriativos,
    });
  } catch (e) {
    const mensagem = e instanceof Error ? e.message : String(e);
    await admin.from("sync_log").insert({ fonte: "meta_ads_criativos", status: "erro", mensagem });
  }

  return { ok: true, registros: gravados, periodo: { since, until } };
}

// ===== Instagram (sync direto na Graph API, mesmo token do Meta Ads) =====
async function syncInstagram() {
  const token = Deno.env.get("META_ACCESS_TOKEN");
  if (!token) {
    await admin
      .from("sync_log")
      .insert({ fonte: "instagram", status: "erro", mensagem: "META_ACCESS_TOKEN não configurado" });
    return { ok: false, error: "missing_token" };
  }

  const hoje = new Date();
  const ontem = new Date(hoje.getTime() - 86400000);
  const hojeStr = hoje.toISOString().slice(0, 10);
  const ontemStr = ontem.toISOString().slice(0, 10);

  const perfilUrl = `https://graph.facebook.com/${META_API_VERSION}/${IG_USER_ID}?fields=followers_count,media_count&access_token=${token}`;
  const perfilRes = await fetch(perfilUrl);
  const perfil = await perfilRes.json();
  if (!perfilRes.ok || perfil.error) {
    const mensagem = `perfil: ${perfil?.error?.message ?? JSON.stringify(perfil).slice(0, 300)}`;
    await admin.from("sync_log").insert({ fonte: "instagram", status: "erro", mensagem });
    return { ok: false, error: mensagem };
  }

  let reach: number | null = null;
  let profileViews: number | null = null;
  let insightsErro: string | null = null;
  try {
    const insightsUrl =
      `https://graph.facebook.com/${META_API_VERSION}/${IG_USER_ID}/insights` +
      `?metric=reach,profile_views&period=day&metric_type=total_value&since=${ontemStr}&until=${hojeStr}&access_token=${token}`;
    const insightsRes = await fetch(insightsUrl);
    const insights = await insightsRes.json();
    if (insightsRes.ok && !insights.error) {
      for (const m of insights.data ?? []) {
        const valor = m.total_value?.value ?? null;
        if (m.name === "reach") reach = valor;
        if (m.name === "profile_views") profileViews = valor;
      }
    } else {
      insightsErro = insights?.error?.message ?? JSON.stringify(insights).slice(0, 300);
    }
  } catch (e) {
    insightsErro = e instanceof Error ? e.message : String(e);
  }

  const { error } = await admin.from("instagram_stats").upsert(
    {
      date: hojeStr,
      followers_count: perfil.followers_count ?? null,
      media_count: perfil.media_count ?? null,
      reach,
      profile_views: profileViews,
      inserted_at: new Date().toISOString(),
    },
    { onConflict: "date" },
  );
  if (error) throw new Error(error.message);

  await admin.from("sync_log").insert({
    fonte: "instagram",
    status: "ok",
    mensagem: insightsErro
      ? `sincronizado via Graph API ${META_API_VERSION} (seguidores/posts ok; insights falhou: ${insightsErro})`
      : `sincronizado via Graph API ${META_API_VERSION}`,
    registros: 1,
  });

  return {
    ok: true,
    followers_count: perfil.followers_count ?? null,
    media_count: perfil.media_count ?? null,
    reach,
    profile_views: profileViews,
    insightsErro,
  };
}

// Classifica o tipo de link de um pedido atribuído ao Instagram orgânico, a
// partir do que a própria VermFree já grava em utm_content/utm_medium hoje
// (confirmado direto na base: "link_in_bio"+medium=social, "stories"/"bio"
// +medium=vermefree, medium=live — às vezes com um hash de rastreio colado
// no fim, daí o startsWith em vez de igualdade exata).
function tipoLinkInstagram(utmContent: string | null, utmMedium: string | null): string {
  const c = (utmContent ?? "").toLowerCase();
  const m = (utmMedium ?? "").toLowerCase();
  if (m === "live" || c.startsWith("live")) return "Live";
  if (c.startsWith("stories") || m === "story" || m === "stories") return "Stories";
  if (c.startsWith("link_in_bio")) return "Link na bio";
  if (c.startsWith("bio")) return "Bio";
  return "Outro";
}

// Receita ligada ao Instagram orgânico (não-pago): mesmo canal "Instagram" já
// usado em Vendas (categoriaCanal), mas excluindo pedidos cujo utm_content é
// na verdade um ad_id da Meta (confirmado: posts turbinados às vezes gravam
// utm_source=ig/instagram em vez do padrão pago — sem esse filtro, a receita
// aqui duplicaria o que já é contado como Tráfego pago na aba Tráfego).
async function fetchInstagram(p: Periodo) {
  const { data, error } = await admin
    .from("instagram_stats")
    .select("*")
    .gte("date", p.from)
    .lte("date", p.to)
    .order("date", { ascending: true });
  if (error) throw new Error(error.message);

  const linhas = (data ?? []) as any[];
  const atual = linhas.length ? linhas[linhas.length - 1] : null;
  const reachTotal = linhas.reduce((s, r) => s + (r.reach ?? 0), 0);

  const { data: orders, error: ordersErr } = await admin
    .from("compra_aprovada")
    .select("valor, produto, utm_source, utm_content, utm_medium, data")
    .gte("data", p.from)
    .lte("data", p.to)
    .not("valor", "is", null);
  if (ordersErr) throw new Error(ordersErr.message);

  const todos = (orders ?? []) as any[];
  const faturamentoTotalPeriodo = todos.reduce((s, o) => s + num(o.valor), 0);
  const social = todos.filter(
    (o) => categoriaCanal(o.utm_source) === "Instagram" && extrairIdMeta(o.utm_content) === null,
  );

  const faturamentoSocial = social.reduce((s, o) => s + num(o.valor), 0);
  const pedidosSocial = social.length;

  const faturamentoPorDia = new Map<string, number>();
  for (const o of social) {
    const dia = String(o.data).slice(0, 10);
    faturamentoPorDia.set(dia, (faturamentoPorDia.get(dia) ?? 0) + num(o.valor));
  }

  const linkMap = new Map<string, { faturamento: number; pedidos: number }>();
  for (const o of social) {
    const tipo = tipoLinkInstagram(o.utm_content, o.utm_medium);
    const cur = linkMap.get(tipo) ?? { faturamento: 0, pedidos: 0 };
    cur.faturamento += num(o.valor);
    cur.pedidos += 1;
    linkMap.set(tipo, cur);
  }
  const porTipoLink = [...linkMap.entries()]
    .map(([tipo, v]) => ({ tipo, ...v }))
    .sort((a, b) => b.faturamento - a.faturamento);

  const produtoMap = new Map<string, { categoria: string; faturamento: number; pedidos: number }>();
  for (const o of social) {
    const categoria = categoriaProduto(o.produto);
    const cur = produtoMap.get(categoria) ?? { categoria, faturamento: 0, pedidos: 0 };
    cur.faturamento += num(o.valor);
    cur.pedidos += 1;
    produtoMap.set(categoria, cur);
  }
  const produtoLider = [...produtoMap.values()].sort((a, b) => b.faturamento - a.faturamento)[0] ?? null;

  const pAnterior = periodoAnterior(p);
  const { data: ordersAnterior } = await admin
    .from("compra_aprovada")
    .select("valor, utm_source, utm_content")
    .gte("data", pAnterior.from)
    .lte("data", pAnterior.to)
    .not("valor", "is", null);
  const faturamentoSocialAnterior = ((ordersAnterior ?? []) as any[])
    .filter((o) => categoriaCanal(o.utm_source) === "Instagram" && extrairIdMeta(o.utm_content) === null)
    .reduce((s, o) => s + num(o.valor), 0);

  return {
    periodo: p,
    atual,
    serie: linhas.map((r) => {
      const dia = String(r.date).slice(0, 10);
      return {
        dia,
        followers_count: r.followers_count,
        media_count: r.media_count,
        reach: r.reach,
        profile_views: r.profile_views,
        faturamento: faturamentoPorDia.get(dia) ?? 0,
      };
    }),
    reachTotal,
    receita: {
      faturamento: faturamentoSocial,
      pedidos: pedidosSocial,
      ticketMedio: pedidosSocial ? faturamentoSocial / pedidosSocial : 0,
      pctDoTotal: faturamentoTotalPeriodo ? (faturamentoSocial / faturamentoTotalPeriodo) * 100 : null,
      faturamentoAnterior: faturamentoSocialAnterior,
      deltaPct: deltaPct(faturamentoSocial, faturamentoSocialAnterior),
      receitaPorMilAlcance: reachTotal > 0 ? (faturamentoSocial / reachTotal) * 1000 : null,
      pedidosPorMilAlcance: reachTotal > 0 ? (pedidosSocial / reachTotal) * 1000 : null,
      porTipoLink,
      produtoLider,
    },
  };
}

// ===== WhatsApp Business (dado já alimentado por pipeline externo, só leitura) =====
async function fetchWhatsapp(p: Periodo) {
  const { data, error } = await admin
    .from("meta_whatsapp")
    .select("data, gasto_brl, mensagens_enviadas, mensagens_entregues, mensagens_recebidas, mensagens_gratuitas_entregues, conta, status_conta")
    .gte("data", p.from)
    .lte("data", p.to)
    .order("data", { ascending: true });
  if (error) throw new Error(error.message);

  const linhas = (data ?? []) as any[];
  const totais = linhas.reduce(
    (s, r) => ({
      gasto: s.gasto + num(r.gasto_brl),
      enviadas: s.enviadas + num(r.mensagens_enviadas),
      entregues: s.entregues + num(r.mensagens_entregues),
      recebidas: s.recebidas + num(r.mensagens_recebidas),
      gratuitas: s.gratuitas + num(r.mensagens_gratuitas_entregues),
    }),
    { gasto: 0, enviadas: 0, entregues: 0, recebidas: 0, gratuitas: 0 },
  );

  return {
    periodo: p,
    totais,
    statusConta: linhas.length ? linhas[linhas.length - 1].status_conta : null,
    serie: linhas.map((r) => ({
      dia: r.data,
      gasto: num(r.gasto_brl),
      enviadas: num(r.mensagens_enviadas),
      entregues: num(r.mensagens_entregues),
      recebidas: num(r.mensagens_recebidas),
    })),
  };
}

// ===== E-mail marketing (ActiveCampaign, dado já alimentado por pipeline externo) =====
async function fetchEmails(p: Periodo) {
  const { data, error } = await admin
    .from("emails")
    .select("nome_campanha, data, hora, envios, abertura, clique, taxa_abertura, taxa_clique, bounced, link")
    .gte("data", p.from)
    .lte("data", p.to)
    .order("data", { ascending: false });
  if (error) throw new Error(error.message);

  const linhas = (data ?? []) as any[];
  const totais = linhas.reduce(
    (s, r) => ({
      envios: s.envios + num(r.envios),
      aberturas: s.aberturas + num(r.abertura),
      cliques: s.cliques + num(r.clique),
      bounced: s.bounced + num(r.bounced),
    }),
    { envios: 0, aberturas: 0, cliques: 0, bounced: 0 },
  );

  return {
    periodo: p,
    totais: {
      ...totais,
      taxaAberturaMedia: totais.envios ? (totais.aberturas / totais.envios) * 100 : 0,
      taxaCliqueMedia: totais.aberturas ? (totais.cliques / totais.aberturas) * 100 : 0,
    },
    campanhas: linhas.map((r) => ({
      nome: r.nome_campanha,
      dia: r.data,
      envios: num(r.envios),
      abertura: num(r.abertura),
      clique: num(r.clique),
      taxaAbertura: num(r.taxa_abertura),
      taxaClique: num(r.taxa_clique),
      link: r.link,
    })),
  };
}

// ===== Automações (E-mail + WhatsApp API + Grupos, unificados) =====
// Cada canal usa o utm_source exato, não o bucket "WhatsApp" fundido de
// categoriaCanal() (que mistura API paga/rastreada por mensagem com Grupos,
// que são gratuitos e sem rastreio por mensagem) — aqui os dois precisam
// ficar separados porque têm perfis de custo e dado bem diferentes.
function canalAutomacao(utmSourceRaw: string | null): "email" | "whatsapp_api" | "grupos" | null {
  const s = (utmSourceRaw ?? "").toLowerCase().trim();
  if (s === "email_org") return "email";
  if (s === "whatsapp_api") return "whatsapp_api";
  if (s === "whatsapp_org" || s === "whatsapp") return "grupos";
  return null;
}

type AutomacaoAgg = { faturamento: number; pedidos: number };
type AutomacaoCanal = "email" | "whatsapp_api" | "grupos";

async function automacaoStatsPeriodo(from: string, to: string) {
  const { data, error } = await admin
    .from("compra_aprovada")
    .select("valor, utm_source, email, data")
    .gte("data", from)
    .lte("data", to)
    .not("valor", "is", null);
  if (error) throw new Error(error.message);

  const porCanal = new Map<AutomacaoCanal, AutomacaoAgg>();
  const serieDia = new Map<string, { email: number; whatsapp_api: number; grupos: number }>();
  const pedidosCanal: Array<{ email: string | null; canal: AutomacaoCanal }> = [];
  let faturamentoTotal = 0;
  for (const o of (data ?? []) as any[]) {
    faturamentoTotal += num(o.valor);
    const canal = canalAutomacao(o.utm_source);
    if (!canal) continue;
    const cur = porCanal.get(canal) ?? { faturamento: 0, pedidos: 0 };
    cur.faturamento += num(o.valor);
    cur.pedidos += 1;
    porCanal.set(canal, cur);
    pedidosCanal.push({ email: o.email ? String(o.email).toLowerCase() : null, canal });

    const dia = String(o.data).slice(0, 10);
    const sd = serieDia.get(dia) ?? { email: 0, whatsapp_api: 0, grupos: 0 };
    sd[canal] += num(o.valor);
    serieDia.set(dia, sd);
  }
  return { porCanal, faturamentoTotal, serieDia, pedidosCanal };
}

async function fetchAutomacoes(p: Periodo) {
  const pAnterior = periodoAnterior(p);
  const [atual, anterior] = await Promise.all([
    automacaoStatsPeriodo(p.from, p.to),
    automacaoStatsPeriodo(pAnterior.from, pAnterior.to),
  ]);

  // Recompra entre clientes das automações: mesmo critério da RPC recompra_taxa
  // (e-mail já tem compra com data < p.from), mas escopado só aos pedidos
  // atribuídos a algum canal de automação neste período.
  const emailsAutomacao = new Set<string>();
  for (const pc of atual.pedidosCanal) if (pc.email) emailsAutomacao.add(pc.email);
  const pedidosAutomacoesTotal = atual.pedidosCanal.length;
  let recompraAutomacoesPct = 0;
  if (emailsAutomacao.size > 0) {
    const { data: historico } = await admin
      .from("compra_aprovada")
      .select("email")
      .lt("data", p.from)
      .in("email", [...emailsAutomacao]);
    const comHistorico = new Set((historico ?? []).map((r: any) => String(r.email).toLowerCase()));
    const pedidosRecompra = atual.pedidosCanal.filter((pc) => pc.email && comHistorico.has(pc.email)).length;
    recompraAutomacoesPct = pedidosAutomacoesTotal ? (pedidosRecompra / pedidosAutomacoesTotal) * 100 : 0;
  }

  let recompraGeralPct = 0;
  try {
    const { data } = await admin.rpc("recompra_taxa", { p_from: p.from, p_to: p.to });
    const r = (Array.isArray(data) ? data[0] : data) as { taxa_recompra_pct?: number } | null;
    recompraGeralPct = Number(r?.taxa_recompra_pct ?? 0);
  } catch {
    recompraGeralPct = 0;
  }

  function montarCanal(id: AutomacaoCanal) {
    const a = atual.porCanal.get(id) ?? { faturamento: 0, pedidos: 0 };
    const ant = anterior.porCanal.get(id) ?? { faturamento: 0, pedidos: 0 };
    const serie = [...atual.serieDia.entries()]
      .sort((x, y) => x[0].localeCompare(y[0]))
      .map(([dia, v]) => ({ dia, faturamento: v[id] }));
    return {
      faturamento: a.faturamento,
      pedidos: a.pedidos,
      ticketMedio: a.pedidos ? a.faturamento / a.pedidos : 0,
      pctDoTotal: atual.faturamentoTotal ? (a.faturamento / atual.faturamentoTotal) * 100 : null,
      faturamentoAnterior: ant.faturamento,
      deltaPct: deltaPct(a.faturamento, ant.faturamento),
      serie,
    };
  }

  // E-mail: reaproveita os mesmos totais de envio/abertura/clique de fetchEmails.
  const { data: emailRows } = await admin
    .from("emails")
    .select("envios, abertura, clique, bounced")
    .gte("data", p.from)
    .lte("data", p.to);
  const emailTotais = (emailRows ?? []).reduce(
    (s: any, r: any) => ({
      envios: s.envios + num(r.envios),
      aberturas: s.aberturas + num(r.abertura),
      cliques: s.cliques + num(r.clique),
      bounced: s.bounced + num(r.bounced),
    }),
    { envios: 0, aberturas: 0, cliques: 0, bounced: 0 },
  );

  // WhatsApp API: reaproveita gasto/enviadas/entregues de meta_whatsapp (igual
  // fetchWhatsapp) — é o único canal de automação com custo rastreado por
  // mensagem, então dá pra calcular ROAS real de verdade aqui.
  const { data: waRows } = await admin
    .from("meta_whatsapp")
    .select("gasto_brl, mensagens_enviadas, mensagens_entregues")
    .gte("data", p.from)
    .lte("data", p.to);
  const waTotais = (waRows ?? []).reduce(
    (s: any, r: any) => ({
      gasto: s.gasto + num(r.gasto_brl),
      enviadas: s.enviadas + num(r.mensagens_enviadas),
      entregues: s.entregues + num(r.mensagens_entregues),
    }),
    { gasto: 0, enviadas: 0, entregues: 0 },
  );
  const faturamentoWhatsappApi = atual.porCanal.get("whatsapp_api")?.faturamento ?? 0;

  // Grupos: disparos confirmados (status="enviado" em agendamentos_disparos —
  // dado real de agendamento via SendFlow, mas só a partir de quando o time
  // passou a registrar ali, não é histórico completo) + breakdown por
  // campanha via utm_term. O mesmo utm_term pode aparecer em mais de uma
  // linha de agendamentos_disparos (mesmo horário, públicos/grupos
  // diferentes), mas sempre pertence a 1 única campanha — por isso dedupamos
  // por utm_term ANTES de cruzar com compra_aprovada, senão a mesma venda
  // seria contada duas vezes.
  const { data: disparosRows } = await admin
    .from("agendamentos_disparos")
    .select("status")
    .gte("data_disparo", p.from)
    .lte("data_disparo", p.to);
  const disparosConfirmados = (disparosRows ?? []).filter((r: any) => r.status === "enviado").length;

  const { data: todosDisparos } = await admin
    .from("agendamentos_disparos")
    .select("utm_term, campanha")
    .not("utm_term", "is", null);
  const termoCampanha = new Map<string, string>();
  for (const r of (todosDisparos ?? []) as any[]) {
    if (!termoCampanha.has(r.utm_term)) termoCampanha.set(r.utm_term, r.campanha);
  }
  const { data: ordersComTermo } = await admin
    .from("compra_aprovada")
    .select("valor, utm_term")
    .gte("data", p.from)
    .lte("data", p.to)
    .not("valor", "is", null)
    .not("utm_term", "is", null);
  const porCampanhaMap = new Map<string, { pedidos: number; receita: number }>();
  for (const o of (ordersComTermo ?? []) as any[]) {
    const campanha = termoCampanha.get(o.utm_term);
    if (!campanha) continue;
    const cur = porCampanhaMap.get(campanha) ?? { pedidos: 0, receita: 0 };
    cur.pedidos += 1;
    cur.receita += num(o.valor);
    porCampanhaMap.set(campanha, cur);
  }
  const porCampanha = [...porCampanhaMap.entries()]
    .map(([campanha, v]) => ({ campanha, ...v }))
    .sort((a, b) => b.receita - a.receita);

  return {
    periodo: p,
    canais: {
      email: {
        ...montarCanal("email"),
        envios: emailTotais.envios,
        taxaAberturaMedia: emailTotais.envios ? (emailTotais.aberturas / emailTotais.envios) * 100 : 0,
        taxaCliqueMedia: emailTotais.aberturas ? (emailTotais.cliques / emailTotais.aberturas) * 100 : 0,
        bounced: emailTotais.bounced,
      },
      whatsapp_api: {
        ...montarCanal("whatsapp_api"),
        gasto: waTotais.gasto,
        enviadas: waTotais.enviadas,
        entregues: waTotais.entregues,
        taxaEntrega: waTotais.enviadas ? (waTotais.entregues / waTotais.enviadas) * 100 : 0,
        roasReal: waTotais.gasto > 0 ? faturamentoWhatsappApi / waTotais.gasto : null,
      },
      grupos: {
        ...montarCanal("grupos"),
        disparosConfirmados,
        porCampanha,
      },
    },
    recompraAutomacoesPct,
    recompraGeralPct,
  };
}

// ===== Influenciadores (ticket médio, meta, novo×recorrente) =====
// Identidade do influenciador vem de cupons_influencers.influencer, já corrigido
// pra ter nome real só nos códigos de verdade atribuíveis — cupons de campanha
// (5OFF, cashback, etc, sem influenciador por trás) ficam com excluido_atribuicao
// = true e são ignorados aqui, mesmo critério já usado em fetchVendas().
function influencerDoCupom(cupomRaw: string | null, mapaCupom: Map<string, any>): string | null {
  if (!cupomRaw) return null;
  const meta = mapaCupom.get(String(cupomRaw).toUpperCase());
  if (!meta || meta.excluido_atribuicao) return null;
  if (!meta.influencer || meta.influencer === "(a definir)") return null;
  return meta.influencer;
}

type PedidoInfluencer = { influencer: string; email: string | null; valor: number };

async function influenciadoresStatsPeriodo(from: string, to: string, mapaCupom: Map<string, any>) {
  const { data: orders, error } = await admin
    .from("compra_aprovada")
    .select("valor, cupom, email, data")
    .gte("data", from)
    .lte("data", to)
    .not("valor", "is", null);
  if (error) throw new Error(error.message);

  let faturamentoLoja = 0;
  const porInfluencer = new Map<string, { faturamento: number; pedidos: number }>();
  const pedidosInfluencer: PedidoInfluencer[] = [];
  for (const o of (orders ?? []) as any[]) {
    faturamentoLoja += num(o.valor);
    const influencer = influencerDoCupom(o.cupom, mapaCupom);
    if (!influencer) continue;
    const cur = porInfluencer.get(influencer) ?? { faturamento: 0, pedidos: 0 };
    cur.faturamento += num(o.valor);
    cur.pedidos += 1;
    porInfluencer.set(influencer, cur);
    pedidosInfluencer.push({ influencer, email: o.email ? String(o.email).toLowerCase() : null, valor: num(o.valor) });
  }
  return { faturamentoLoja, porInfluencer, pedidosInfluencer };
}

async function fetchInfluenciadores(p: Periodo) {
  const pAnterior = periodoAnterior(p);

  const { data: cuponsRows, error: cuponsErr } = await admin.from("cupons_influencers").select("*");
  if (cuponsErr) throw new Error(cuponsErr.message);
  const mapaCupom = new Map<string, any>((cuponsRows ?? []).map((c: any) => [String(c.discount_code).toUpperCase(), c]));

  const [atual, anterior] = await Promise.all([
    influenciadoresStatsPeriodo(p.from, p.to, mapaCupom),
    influenciadoresStatsPeriodo(pAnterior.from, pAnterior.to, mapaCupom),
  ]);

  // Novo x recorrente: mesmo critério de recompra_taxa (RPC) e do recompraAutomacoesPct
  // da Fase 5 — recorrente = e-mail já tem pedido com data < p.from. Um único critério
  // reaproveitado, pra não ter duas definições de "recorrente" divergindo entre abas.
  const emails = new Set(atual.pedidosInfluencer.filter((x) => x.email).map((x) => x.email!));
  let comHistorico = new Set<string>();
  if (emails.size > 0) {
    const { data: historico } = await admin
      .from("compra_aprovada")
      .select("email")
      .lt("data", p.from)
      .in("email", [...emails]);
    comHistorico = new Set((historico ?? []).map((r: any) => String(r.email).toLowerCase()));
  }

  const ranking = [...atual.porInfluencer.entries()]
    .map(([influencer, agg]) => {
      const pedidosDoInfluencer = atual.pedidosInfluencer.filter((x) => x.influencer === influencer);
      const comEmail = pedidosDoInfluencer.filter((x) => x.email);
      const recorrentes = comEmail.filter((x) => comHistorico.has(x.email!)).length;
      const pctRecorrentes = comEmail.length ? (recorrentes / comEmail.length) * 100 : null;
      const anteriorAgg = anterior.porInfluencer.get(influencer) ?? { faturamento: 0, pedidos: 0 };
      return {
        influencer,
        faturamento: agg.faturamento,
        pedidos: agg.pedidos,
        ticketMedio: agg.pedidos ? agg.faturamento / agg.pedidos : 0,
        faturamentoAnterior: anteriorAgg.faturamento,
        deltaPct: deltaPct(agg.faturamento, anteriorAgg.faturamento),
        pctNovos: pctRecorrentes == null ? null : 100 - pctRecorrentes,
        pctRecorrentes,
      };
    })
    .sort((a, b) => b.faturamento - a.faturamento);

  const faturamentoTotal = ranking.reduce((s, i) => s + i.faturamento, 0);
  const pedidosTotal = ranking.reduce((s, i) => s + i.pedidos, 0);
  const faturamentoAnteriorTotal = [...anterior.porInfluencer.values()].reduce((s, a) => s + a.faturamento, 0);
  const pedidosAnteriorTotal = [...anterior.porInfluencer.values()].reduce((s, a) => s + a.pedidos, 0);
  const ticketMedioAtual = pedidosTotal ? faturamentoTotal / pedidosTotal : 0;
  const ticketMedioAnterior = pedidosAnteriorTotal ? faturamentoAnteriorTotal / pedidosAnteriorTotal : 0;

  const comEmailGeral = atual.pedidosInfluencer.filter((x) => x.email);
  const recorrentesGeral = comEmailGeral.filter((x) => comHistorico.has(x.email!)).length;
  const pctRecorrentesGeral = comEmailGeral.length ? (recorrentesGeral / comEmailGeral.length) * 100 : null;

  return {
    periodo: p,
    kpis: {
      faturamento: { atual: faturamentoTotal, anterior: faturamentoAnteriorTotal, deltaPct: deltaPct(faturamentoTotal, faturamentoAnteriorTotal) },
      pedidos: { atual: pedidosTotal, anterior: pedidosAnteriorTotal, deltaPct: deltaPct(pedidosTotal, pedidosAnteriorTotal) },
      ticketMedio: { atual: ticketMedioAtual, anterior: ticketMedioAnterior, deltaPct: deltaPct(ticketMedioAtual, ticketMedioAnterior) },
      influencersAtivos: { atual: ranking.length, anterior: anterior.porInfluencer.size, deltaPct: deltaPct(ranking.length, anterior.porInfluencer.size) },
    },
    pctDoFaturamentoLoja: atual.faturamentoLoja ? (faturamentoTotal / atual.faturamentoLoja) * 100 : null,
    aquisicao: {
      pctNovos: pctRecorrentesGeral == null ? null : 100 - pctRecorrentesGeral,
      pctRecorrentes: pctRecorrentesGeral,
    },
    ranking,
  };
}

// ===== Pedidos Shopify (todos os status — pago, pendente, reembolsado, expirado) =====
// Diferente de compra_aprovada (só grava pedido aprovado, vindo da Guru), esta tabela
// espelha o pedido Shopify como ele é: dá pra calcular taxa de aprovação, reembolso e
// volume bruto de verdade, igual o painel da Botanika faz.
type ShopifyOrderNode = {
  id: string;
  name: string;
  createdAt: string;
  displayFinancialStatus: string | null;
  currentTotalPriceSet?: { shopMoney?: { amount?: string } };
  totalRefundedSet?: { shopMoney?: { amount?: string } };
  paymentGatewayNames?: string[];
  discountCodes?: string[];
  sourceName?: string | null;
  email?: string | null;
};

function extrairIdNumerico(gid: string): number {
  const partes = gid.split("/");
  return Number(partes[partes.length - 1]);
}

async function syncShopifyOrders() {
  const shop = await getConfig("shopify_shop_domain");
  const token = await getConfig("shopify_access_token");
  const apiVersion = (await getConfig("shopify_api_version")) ?? "2025-01";

  if (!shop || !token) {
    await admin.from("sync_log").insert({
      fonte: "shopify_orders",
      status: "erro",
      mensagem: "app Shopify ainda não instalado/autorizado",
    });
    return { ok: false, error: "not_installed" };
  }

  const query = `query($cursor: String) {
    orders(first: 250, after: $cursor, sortKey: CREATED_AT, query: "status:any") {
      pageInfo { hasNextPage endCursor }
      edges {
        node {
          id
          name
          createdAt
          displayFinancialStatus
          currentTotalPriceSet { shopMoney { amount } }
          totalRefundedSet { shopMoney { amount } }
          paymentGatewayNames
          discountCodes
          sourceName
          email
        }
      }
    }
  }`;

  let cursor: string | null = null;
  let total = 0;
  for (let page = 0; page < 20; page++) {
    const res = await fetch(`https://${shop}/admin/api/${apiVersion}/graphql.json`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Shopify-Access-Token": token },
      body: JSON.stringify({ query, variables: { cursor } }),
    });

    if (!res.ok) {
      const detail = await res.text();
      await admin.from("sync_log").insert({ fonte: "shopify_orders", status: "erro", mensagem: `graphql: ${detail}` });
      return { ok: false, error: "graphql_failed", detail };
    }

    const body = await res.json();
    if (body.errors) {
      await admin
        .from("sync_log")
        .insert({ fonte: "shopify_orders", status: "erro", mensagem: `graphql: ${JSON.stringify(body.errors)}` });
      return { ok: false, error: "graphql_errors", detail: body.errors };
    }

    const edges = body.data?.orders?.edges ?? [];
    const lote = edges.map(({ node }: { node: ShopifyOrderNode }) => ({
      shopify_order_id: extrairIdNumerico(node.id),
      name: node.name ?? null,
      created_at: node.createdAt,
      financial_status: node.displayFinancialStatus ?? null,
      total_price: node.currentTotalPriceSet?.shopMoney?.amount != null ? Number(node.currentTotalPriceSet.shopMoney.amount) : 0,
      total_refunded: node.totalRefundedSet?.shopMoney?.amount != null ? Number(node.totalRefundedSet.shopMoney.amount) : 0,
      payment_gateway_names: (node.paymentGatewayNames ?? []).join(", ") || null,
      discount_codes: (node.discountCodes ?? []).join(", ") || null,
      source_name: node.sourceName ?? null,
      customer_email: node.email ?? null,
      synced_at: new Date().toISOString(),
    }));

    if (lote.length) {
      const { error } = await admin.from("shopify_orders").upsert(lote, { onConflict: "shopify_order_id" });
      if (error) throw new Error(error.message);
      total += lote.length;
    }

    const pageInfo = body.data?.orders?.pageInfo;
    if (!pageInfo?.hasNextPage) break;
    cursor = pageInfo.endCursor;
  }

  await admin.from("sync_log").insert({
    fonte: "shopify_orders",
    status: "ok",
    mensagem: "sincronizado via Admin API GraphQL",
    registros: total,
  });

  return { ok: true, registros: total };
}

// A loja opera no fuso America/Sao_Paulo (UTC-3, sem horário de verão desde 2019).
// p.from/p.to chegam como datas "YYYY-MM-DD" no calendário local da loja — o range
// precisa ser convertido pro UTC-3 local, não tratado como se já fosse UTC (bug
// antigo: media ~3h de um dia errado nos extremos de cada período, mais visível
// em ranges estreitos tipo "Hoje"/"Ontem").
const TZ_OFFSET_HOURS = 3;

function rangeDoPeriodo(p: Periodo): { desde: string; ate: string } {
  const desde = new Date(`${p.from}T00:00:00Z`);
  desde.setUTCHours(desde.getUTCHours() + TZ_OFFSET_HOURS);
  const ate = new Date(`${p.to}T00:00:00Z`);
  ate.setUTCDate(ate.getUTCDate() + 1);
  ate.setUTCHours(ate.getUTCHours() + TZ_OFFSET_HOURS);
  return { desde: desde.toISOString(), ate: ate.toISOString() };
}

// Soma bruto/reembolsado de um período, só pra comparação (reembolso vs período anterior).
async function reembolsoDoPeriodo(p: Periodo): Promise<{ totalBruto: number; totalReembolsado: number }> {
  const { desde, ate } = rangeDoPeriodo(p);
  const { data, error } = await admin
    .from("shopify_orders")
    .select("total_price, total_refunded")
    .gte("created_at", desde)
    .lt("created_at", ate);
  if (error) throw new Error(error.message);
  const rows = (data ?? []) as any[];
  return {
    totalBruto: rows.reduce((s, r) => s + num(r.total_price), 0),
    totalReembolsado: rows.reduce((s, r) => s + num(r.total_refunded), 0),
  };
}

// Sessões/conversão via ShopifyQL (exige scope read_reports). Falha em silêncio
// (retorna null) se a loja não tiver o scope liberado ou a consulta der erro —
// a UI trata null como "sem dado", não quebra a página.
async function fetchShopifySessoes(p: Periodo): Promise<{ sessoes: number | null; taxaConversaoPct: number | null }> {
  const shop = await getConfig("shopify_shop_domain");
  const token = await getConfig("shopify_access_token");
  const apiVersion = (await getConfig("shopify_api_version")) ?? "2025-01";
  if (!shop || !token) return { sessoes: null, taxaConversaoPct: null };

  try {
    const q = `FROM sessions SHOW sessions, conversion_rate SINCE ${p.from} UNTIL ${p.to} WITH TIMEZONE 'America/Sao_Paulo'`;
    const res = await fetch(`https://${shop}/admin/api/${apiVersion}/graphql.json`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Shopify-Access-Token": token },
      body: JSON.stringify({
        query: `query($q: String!) { shopifyqlQuery(query: $q) { parseErrors tableData { rows } } }`,
        variables: { q },
      }),
    });
    if (!res.ok) return { sessoes: null, taxaConversaoPct: null };

    const body = await res.json();
    const result = body.data?.shopifyqlQuery;
    if (!result || result.parseErrors?.length || !result.tableData) {
      return { sessoes: null, taxaConversaoPct: null };
    }

    const row = (result.tableData.rows ?? [])[0] as { sessions?: string; conversion_rate?: string } | undefined;
    if (!row) return { sessoes: null, taxaConversaoPct: null };

    return {
      sessoes: row.sessions != null ? Number(row.sessions) : null,
      taxaConversaoPct: row.conversion_rate != null ? Number(row.conversion_rate) * 100 : null,
    };
  } catch {
    return { sessoes: null, taxaConversaoPct: null };
  }
}

// "Total de vendas" oficial da Shopify (mesma fórmula que o admin deles mostra na
// tela inicial: vendas brutas - descontos - devoluções + frete + impostos). Nosso
// totalBruto (soma direta de total_price) é uma conta diferente — confirmado batendo
// exato contra o admin da Shopify e contra a mesma técnica usada na Botanika.
async function fetchShopifyTotalSales(p: Periodo): Promise<number | null> {
  const shop = await getConfig("shopify_shop_domain");
  const token = await getConfig("shopify_access_token");
  const apiVersion = (await getConfig("shopify_api_version")) ?? "2025-01";
  if (!shop || !token) return null;

  try {
    const q = `FROM sales SHOW total_sales SINCE ${p.from} UNTIL ${p.to} WITH TIMEZONE 'America/Sao_Paulo'`;
    const res = await fetch(`https://${shop}/admin/api/${apiVersion}/graphql.json`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Shopify-Access-Token": token },
      body: JSON.stringify({
        query: `query($q: String!) { shopifyqlQuery(query: $q) { parseErrors tableData { rows } } }`,
        variables: { q },
      }),
    });
    if (!res.ok) return null;

    const body = await res.json();
    const result = body.data?.shopifyqlQuery;
    if (!result || result.parseErrors?.length || !result.tableData) return null;

    const row = (result.tableData.rows ?? [])[0] as { total_sales?: string } | undefined;
    if (!row || row.total_sales == null) return null;
    return Number(row.total_sales);
  } catch {
    return null;
  }
}

// Taxa de recompra oficial da Shopify (returning_customer_rate do ShopifyQL) —
// pedido explícito pra bater com o número que aparece no admin da própria Shopify,
// em vez do recompra_taxa via Postgres que cruza compra_aprovada (que tem histórico
// incompleto/backfill da Guru e mistura as duas plataformas).
async function fetchShopifyReturningCustomerRate(p: Periodo): Promise<number | null> {
  const shop = await getConfig("shopify_shop_domain");
  const token = await getConfig("shopify_access_token");
  const apiVersion = (await getConfig("shopify_api_version")) ?? "2025-01";
  if (!shop || !token) return null;

  try {
    const q = `FROM sales SHOW returning_customer_rate SINCE ${p.from} UNTIL ${p.to} WITH TIMEZONE 'America/Sao_Paulo'`;
    const res = await fetch(`https://${shop}/admin/api/${apiVersion}/graphql.json`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Shopify-Access-Token": token },
      body: JSON.stringify({
        query: `query($q: String!) { shopifyqlQuery(query: $q) { parseErrors tableData { rows } } }`,
        variables: { q },
      }),
    });
    if (!res.ok) return null;

    const body = await res.json();
    const result = body.data?.shopifyqlQuery;
    if (!result || result.parseErrors?.length || !result.tableData) return null;

    const row = (result.tableData.rows ?? [])[0] as { returning_customer_rate?: string } | undefined;
    if (!row || row.returning_customer_rate == null) return null;
    return Number(row.returning_customer_rate) * 100;
  } catch {
    return null;
  }
}

// Métricas que só dá pra calcular com o pedido Shopify "cru" (todos os status),
// não com compra_aprovada (que só tem o que a Guru confirmou como aprovado).
async function fetchVendasShopify(p: Periodo) {
  const { desde, ate } = rangeDoPeriodo(p);
  const { data, error } = await admin
    .from("shopify_orders")
    .select("financial_status, total_price, total_refunded, payment_gateway_names, discount_codes")
    .gte("created_at", desde)
    .lt("created_at", ate);
  if (error) throw new Error(error.message);

  const rows = (data ?? []) as any[];
  const pedidosTotais = rows.length;
  const totalBruto = rows.reduce((s, r) => s + num(r.total_price), 0);
  const totalReembolsado = rows.reduce((s, r) => s + num(r.total_refunded), 0);

  const aprovadosSet = new Set(["PAID", "PARTIALLY_REFUNDED"]);
  const pendentesSet = new Set(["PENDING", "AUTHORIZED", "PARTIALLY_PAID"]);
  const reembolsadosSet = new Set(["REFUNDED"]);
  const expiradosSet = new Set(["EXPIRED", "VOIDED"]);

  let aprovados = 0;
  let pendentes = 0;
  let reembolsados = 0;
  let expirados = 0;
  let comCupom = 0;
  let faturamentoAprovadoComCupom = 0;
  const metodoMap = new Map<string, number>();

  for (const r of rows) {
    const status = String(r.financial_status ?? "").toUpperCase();
    if (aprovadosSet.has(status)) {
      aprovados++;
      const metodo = (r.payment_gateway_names || "—").trim() || "—";
      metodoMap.set(metodo, (metodoMap.get(metodo) ?? 0) + 1);
      if ((r.discount_codes || "").trim()) {
        comCupom++;
        faturamentoAprovadoComCupom += num(r.total_price);
      }
    } else if (pendentesSet.has(status)) {
      pendentes++;
    } else if (reembolsadosSet.has(status)) {
      reembolsados++;
    } else if (expiradosSet.has(status)) {
      expirados++;
    }
  }

  const metodosPagamento = [...metodoMap.entries()]
    .map(([metodo, pedidos]) => ({ metodo, pedidos }))
    .sort((a, b) => b.pedidos - a.pedidos)
    .slice(0, 6);

  return {
    periodo: p,
    totalBruto,
    pedidosTotais,
    status: {
      aprovados,
      pendentes,
      reembolsados,
      expirados,
      taxaAprovacao: pedidosTotais ? (aprovados / pedidosTotais) * 100 : 0,
      metodosPagamento,
    },
    reembolso: await (async () => {
      const taxa = totalBruto ? (totalReembolsado / totalBruto) * 100 : 0;
      const pAnterior = periodoAnterior(p);
      const anteriorAgg = await reembolsoDoPeriodo(pAnterior);
      const taxaAnterior = anteriorAgg.totalBruto
        ? (anteriorAgg.totalReembolsado / anteriorAgg.totalBruto) * 100
        : 0;
      return {
        total: totalReembolsado,
        taxa,
        anterior: { total: anteriorAgg.totalReembolsado, taxa: taxaAnterior },
        deltaPct: deltaPct(taxa, taxaAnterior),
      };
    })(),
    cupomPenetracaoPct: aprovados ? (comCupom / aprovados) * 100 : 0,
    totalSales: await fetchShopifyTotalSales(p),
    returningCustomerRatePct: await fetchShopifyReturningCustomerRate(p),
    ...(await fetchShopifySessoes(p)),
  };
}

type PlataformaAgg = { faturamento: number; pedidos: number; reembolso: number };

// Compara Shopify x Guru x Combinado pra bater com os números de cada plataforma.
// Shopify usa shopify_orders (sync direto), não compra_aprovada — o subset
// "plataforma=Shopify" do compra_aprovada vem de outro pipeline e fica incompleto
// (não é a mesma fonte que alimenta os cards "(SHOPIFY)" hoje).
async function agregarVendasPorPlataforma(p: Periodo) {
  const { desde, ate } = rangeDoPeriodo(p);

  const { data: shopifyRows, error: shopifyError } = await admin
    .from("shopify_orders")
    .select("financial_status, total_price, total_refunded")
    .gte("created_at", desde)
    .lt("created_at", ate);
  if (shopifyError) throw new Error(shopifyError.message);

  const aprovadosSet = new Set(["PAID", "PARTIALLY_REFUNDED"]);
  const shopifyAprovados = (shopifyRows ?? []).filter((r: any) =>
    aprovadosSet.has(String(r.financial_status ?? "").toUpperCase())
  );
  const shopify: PlataformaAgg = {
    faturamento: shopifyAprovados.reduce((s: number, r: any) => s + num(r.total_price), 0),
    pedidos: shopifyAprovados.length,
    reembolso: (shopifyRows ?? []).reduce((s: number, r: any) => s + num(r.total_refunded), 0),
  };

  // Filtra valor IS NOT NULL: a Guru dispara mais de um evento de webhook por
  // pedido, e eventos que não são a venda aprovada caem em compra_aprovada sem
  // valor/id_externo (linha "fantasma") — sem esse filtro eles inflam a contagem
  // de pedidos sem afetar o faturamento (valor null soma 0).
  const { data: guruRows, error: guruError } = await admin
    .from("compra_aprovada")
    .select("valor")
    .eq("plataforma", "Guru")
    .gte("data", p.from)
    .lte("data", p.to)
    .not("valor", "is", null);
  if (guruError) throw new Error(guruError.message);

  const guru: PlataformaAgg = {
    faturamento: (guruRows ?? []).reduce((s: number, r: any) => s + num(r.valor), 0),
    pedidos: (guruRows ?? []).length,
    reembolso: 0, // reembolso do Guru não é gravado no compra_aprovada hoje
  };

  const combinado: PlataformaAgg = {
    faturamento: shopify.faturamento + guru.faturamento,
    pedidos: shopify.pedidos + guru.pedidos,
    reembolso: shopify.reembolso + guru.reembolso,
  };

  return { shopify, guru, combinado };
}

function withTicket(x: PlataformaAgg) {
  return { ...x, ticketMedio: x.pedidos ? x.faturamento / x.pedidos : 0 };
}

// Igual a fetchVendas, o "Faturamento"/"Pedidos pagos"/"Ticket médio" do topo do
// dashboard usam o `combinado` daqui (não o compra_aprovada geral) — senão o topo
// não bate com a soma dos cards de Shopify + Guru exibidos logo abaixo.
async function fetchVendasPorPlataforma(p: Periodo) {
  const atual = await agregarVendasPorPlataforma(p);
  const pAnterior = periodoAnterior(p);
  const anterior = await agregarVendasPorPlataforma(pAnterior);

  return {
    periodo: p,
    shopify: withTicket(atual.shopify),
    guru: withTicket(atual.guru),
    combinado: {
      ...withTicket(atual.combinado),
      anterior: { periodo: pAnterior, ...withTicket(anterior.combinado) },
      deltas: {
        faturamentoPct: deltaPct(atual.combinado.faturamento, anterior.combinado.faturamento),
        pedidosPct: deltaPct(atual.combinado.pedidos, anterior.combinado.pedidos),
        ticketMedioPct: deltaPct(
          atual.combinado.pedidos ? atual.combinado.faturamento / atual.combinado.pedidos : 0,
          anterior.combinado.pedidos ? anterior.combinado.faturamento / anterior.combinado.pedidos : 0,
        ),
      },
    },
  };
}

function mondayOf(dateStr: string): string {
  const d = new Date(`${dateStr}T00:00:00Z`);
  const day = d.getUTCDay();
  const diff = day === 0 ? -6 : 1 - day;
  d.setUTCDate(d.getUTCDate() + diff);
  return d.toISOString().slice(0, 10);
}

function éCanalAtendimento(utmSourceRaw: string | null): boolean {
  return categoriaCanal(utmSourceRaw) === "Equipe de Vendas";
}

function metaSetor(metas: any[], termos: string[]): any {
  return (
    (metas ?? []).find((m: any) => {
      const s = String(m.setor ?? "").toLowerCase();
      return termos.some((t) => s.includes(t));
    }) ?? null
  );
}

// Faturamento/pedidos/produtos do canal "Equipe de Vendas" (SAC) num período —
// mesma base de dado que já alimenta "Por canal" em Vendas, só filtrada.
async function faturamentoAtendimento(p: Periodo) {
  const { data: orders, error } = await admin
    .from("compra_aprovada")
    .select("valor, produto, quantidade, utm_source")
    .gte("data", p.from)
    .lte("data", p.to)
    .not("valor", "is", null);
  if (error) throw new Error(error.message);

  const todos = (orders ?? []) as any[];
  const atd = todos.filter((o) => éCanalAtendimento(o.utm_source));
  const faturamento = atd.reduce((s, o) => s + num(o.valor), 0);
  const faturamentoTotalPeriodo = todos.reduce((s, o) => s + num(o.valor), 0);
  const pedidos = atd.length;

  const produtoMap = new Map<string, { nome: string; faturamento: number; unidades: number }>();
  for (const o of atd) {
    const nome = categoriaProduto(o.produto);
    const cur = produtoMap.get(nome) ?? { nome, faturamento: 0, unidades: 0 };
    cur.faturamento += num(o.valor);
    cur.unidades += num(o.quantidade) || 1;
    produtoMap.set(nome, cur);
  }

  return {
    faturamento,
    pedidos,
    ticket: pedidos ? faturamento / pedidos : 0,
    pctDoTotal: faturamentoTotalPeriodo ? (faturamento / faturamentoTotalPeriodo) * 100 : null,
    produtos: [...produtoMap.values()].sort((a, b) => b.faturamento - a.faturamento).slice(0, 6),
  };
}

async function fetchAtendimento(p: Periodo) {
  const pAnterior = periodoAnterior(p);
  const [atual, anterior] = await Promise.all([faturamentoAtendimento(p), faturamentoAtendimento(pAnterior)]);

  const reemb = await reembolsoDoPeriodo(p);
  const reembolso = {
    total: reemb.totalReembolsado,
    taxa: reemb.totalBruto ? (reemb.totalReembolsado / reemb.totalBruto) * 100 : 0,
  };

  let recompraPct = 0;
  try {
    const { data } = await admin.rpc("recompra_taxa", { p_from: p.from, p_to: p.to });
    const r = (Array.isArray(data) ? data[0] : data) as { taxa_recompra_pct?: number } | null;
    recompraPct = Number(r?.taxa_recompra_pct ?? 0);
  } catch {
    recompraPct = 0;
  }

  const { data: metasAtivas } = await admin.from("metas").select("*").eq("ativa", true).eq("arquivada", false);
  const metaRow = metaSetor(metasAtivas ?? [], ["atendimento", "sac", "suporte"]);
  let meta: unknown = null;
  if (metaRow) {
    const metaPeriodo = { from: metaRow.periodo_inicio as string, to: metaRow.periodo_fim as string };
    const realizadoMeta = await faturamentoAtendimento(metaPeriodo);
    const valorAlvo = Number(metaRow.valor_alvo) || 0;
    meta = {
      nome: metaRow.nome,
      valorAlvo,
      periodoInicio: metaRow.periodo_inicio,
      periodoFim: metaRow.periodo_fim,
      realizado: realizadoMeta.faturamento,
      pct: valorAlvo ? (realizadoMeta.faturamento / valorAlvo) * 100 : 0,
    };
  }

  const hoje = new Date().toISOString().slice(0, 10);
  const semanaAtual = mondayOf(hoje);
  const dAnt = new Date(`${semanaAtual}T00:00:00Z`);
  dAnt.setUTCDate(dAnt.getUTCDate() - 7);
  const semanaAnteriorStr = dAnt.toISOString().slice(0, 10);

  const { data: historico } = await admin
    .from("atendimento_metricas")
    .select("*")
    .order("semana", { ascending: false })
    .limit(8);
  const hist = (historico ?? []) as any[];
  const semanaAtualRow = hist.find((h) => h.semana === semanaAtual) ?? null;
  const semanaAnteriorRow = hist.find((h) => h.semana === semanaAnteriorStr) ?? null;

  return {
    periodo: p,
    vendas: {
      faturamento: atual.faturamento,
      faturamentoAnterior: anterior.faturamento,
      deltaPct: deltaPct(atual.faturamento, anterior.faturamento),
      pedidos: atual.pedidos,
      ticket: atual.ticket,
      pctDoTotal: atual.pctDoTotal,
      produtos: atual.produtos,
    },
    reembolso,
    recompraPct,
    meta,
    semanaAtual,
    semanaAnterior: semanaAnteriorStr,
    atual: semanaAtualRow,
    anterior: semanaAnteriorRow,
    historico: hist,
  };
}

async function upsertAtendimentoSemana(input: {
  semana: string;
  volume: number;
  tempo_resposta_min: number;
  csat: number;
  motivos: Record<string, number>;
}) {
  const { error } = await admin.from("atendimento_metricas").upsert(
    {
      semana: input.semana,
      volume: Math.max(0, Math.round(Number(input.volume) || 0)),
      tempo_resposta_min: Math.max(0, Number(input.tempo_resposta_min) || 0),
      csat: Math.max(0, Math.min(100, Number(input.csat) || 0)),
      motivos: input.motivos ?? {},
      atualizado_em: new Date().toISOString(),
    },
    { onConflict: "semana" },
  );
  if (error) throw new Error(error.message);
  return { ok: true };
}


// ===== Etapa 2 do padrão Botanika (01/12, Pedro) =====
// Funil do site (página KPIs) e metas por setor (página Metas).

// Funil via ShopifyQL (scope read_reports): sessões → carrinho → checkout → compra,
// com o período anterior e a série por dia. Falha em silêncio (null) como fetchShopifySessoes.
async function shopifyql(q: string): Promise<any[] | null> {
  const shop = await getConfig("shopify_shop_domain");
  const token = await getConfig("shopify_access_token");
  const apiVersion = (await getConfig("shopify_api_version")) ?? "2025-01";
  if (!shop || !token) return null;
  try {
    const res = await fetch(`https://${shop}/admin/api/${apiVersion}/graphql.json`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Shopify-Access-Token": token },
      body: JSON.stringify({
        query: `query($q: String!) { shopifyqlQuery(query: $q) { parseErrors tableData { rows } } }`,
        variables: { q },
      }),
    });
    if (!res.ok) return null;
    const body = await res.json();
    const r = body.data?.shopifyqlQuery;
    if (!r || r.parseErrors?.length || !r.tableData) return null;
    return (r.tableData.rows ?? []) as any[];
  } catch {
    return null;
  }
}

const FUNIL_CAMPOS = "sessions, sessions_with_cart_additions, sessions_that_reached_checkout, sessions_that_completed_checkout, conversion_rate";

function etapasFunil(row: any) {
  const sessoes = Number(row?.sessions ?? 0);
  const carrinho = Number(row?.sessions_with_cart_additions ?? 0);
  const checkout = Number(row?.sessions_that_reached_checkout ?? 0);
  const compra = Number(row?.sessions_that_completed_checkout ?? 0);
  const pct = (a: number, b: number) => (b ? (a / b) * 100 : 0);
  return {
    sessoes,
    carrinho,
    checkout,
    compra,
    conversaoPct: row?.conversion_rate != null ? Number(row.conversion_rate) * 100 : pct(compra, sessoes),
    taxaCarrinhoPct: pct(carrinho, sessoes),
    taxaCheckoutPct: pct(checkout, carrinho),
    taxaCompraPct: pct(compra, checkout),
  };
}

async function fetchFunil(p: Periodo) {
  const tz = "WITH TIMEZONE 'America/Sao_Paulo'";
  const pAnterior = periodoAnterior(p);
  const [atualRows, anteriorRows, serieRows, plataforma] = await Promise.all([
    shopifyql(`FROM sessions SHOW ${FUNIL_CAMPOS} SINCE ${p.from} UNTIL ${p.to} ${tz}`),
    shopifyql(`FROM sessions SHOW ${FUNIL_CAMPOS} SINCE ${pAnterior.from} UNTIL ${pAnterior.to} ${tz}`),
    shopifyql(`FROM sessions SHOW ${FUNIL_CAMPOS} TIMESERIES day SINCE ${p.from} UNTIL ${p.to} ${tz}`),
    agregarVendasPorPlataforma(p),
  ]);
  if (!atualRows) return { periodo: p, disponivel: false };
  const atual = etapasFunil(atualRows[0]);
  const anterior = anteriorRows ? etapasFunil(anteriorRows[0]) : null;
  const d = (k: keyof ReturnType<typeof etapasFunil>) => (anterior ? deltaPct(atual[k] as number, anterior[k] as number) : null);
  const comb = plataforma.combinado;
  return {
    periodo: p,
    disponivel: true,
    ...atual,
    ticketMedio: comb.pedidos ? comb.faturamento / comb.pedidos : 0,
    anterior: anterior ? { periodo: pAnterior, ...anterior } : null,
    deltas: {
      sessoesPct: d("sessoes"),
      carrinhoPct: d("carrinho"),
      checkoutPct: d("checkout"),
      compraPct: d("compra"),
      conversaoPct: d("conversaoPct"),
    },
    serie: (serieRows ?? []).map((r: any) => ({ dia: String(r.day ?? "").slice(0, 10), ...etapasFunil(r) })),
  };
}

// Metas por setor: uma meta por setor (tabela metas, campo setor) que cobre o mês atual.
// Sem meta cadastrada, o setor aparece com a meta em branco (null) e o realizado do mês.
// Realizado = mesma atribuição do Placar (receitaPorSetor).
const SETORES_META: Array<{ chave: SetorChave; nome: string; termos: string[] }> = [
  { chave: "trafego", nome: "Tráfego", termos: ["tráfego", "trafego", "meta ads", "mídia paga", "midia paga"] },
  { chave: "influenciadores", nome: "Influenciadores", termos: ["influenc", "creator"] },
  { chave: "atendimento", nome: "Atendimento", termos: ["atendimento", "sac", "suporte", "equipe de vendas"] },
  { chave: "social", nome: "Social Media", termos: ["social", "instagram", "orgânico", "organico"] },
  { chave: "automacoes", nome: "Automações", termos: ["automa", "e-mail", "email", "whatsapp api", "crm"] },
];

async function fetchMetasSetores() {
  const agoraBR = new Date(Date.now() - 3 * 3600e3);
  const hoje = agoraBR.toISOString().slice(0, 10);
  const ano = agoraBR.getUTCFullYear(), mes = agoraBR.getUTCMonth();
  const mesInicio = `${ano}-${String(mes + 1).padStart(2, "0")}-01`;
  const ultimo = new Date(Date.UTC(ano, mes + 1, 0)).getUTCDate();
  const mesFim = `${ano}-${String(mes + 1).padStart(2, "0")}-${String(ultimo).padStart(2, "0")}`;

  const { data: metas, error } = await admin
    .from("metas")
    .select("*")
    .eq("arquivada", false)
    .lte("periodo_inicio", mesFim)
    .gte("periodo_fim", mesInicio)
    .order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  const comSetor = (metas ?? []).filter((m: any) => String(m.setor ?? "").trim());

  const realizadoMes = await receitaPorSetor(mesInicio, hoje);
  const diasTotais = ultimo;
  const diaHoje = Number(hoje.slice(8, 10));
  const diasRestantes = Math.max(1, diasTotais - diaHoje + 1);

  const setores = [];
  for (const s of SETORES_META) {
    const m = metaSetor(comSetor, s.termos);
    let realizado = realizadoMes[s.chave];
    // Meta com período diferente do mês: realizado dentro do período dela (até hoje).
    if (m && (m.periodo_inicio !== mesInicio || m.periodo_fim < hoje)) {
      const fim = m.periodo_fim < hoje ? m.periodo_fim : hoje;
      realizado = (await receitaPorSetor(m.periodo_inicio, fim))[s.chave];
    }
    const alvo = m ? Number(m.valor_alvo) || null : null;
    const gap = alvo != null ? Math.max(0, alvo - realizado.faturamento) : null;
    setores.push({
      chave: s.chave,
      setor: s.nome,
      metaId: m?.id ?? null,
      metaNome: m?.nome ?? null,
      periodo: m ? { inicio: m.periodo_inicio, fim: m.periodo_fim } : { inicio: mesInicio, fim: mesFim },
      metaMes: alvo,
      pedidosAlvo: m ? Number(m.pedidos_alvo) || null : null,
      realizado: realizado.faturamento,
      pedidos: realizado.pedidos,
      gap,
      progressoPct: alvo ? (realizado.faturamento / alvo) * 100 : null,
      projecao: diaHoje ? (realizado.faturamento / diaHoje) * diasTotais : null,
      metaDiaria: gap != null ? gap / diasRestantes : null,
    });
  }
  return { mes: { inicio: mesInicio, fim: mesFim, hoje, diasRestantes }, setores };
}

async function isAuthorized(req: Request): Promise<boolean> {
  const provided = req.headers.get("x-dashboard-secret");
  if (!provided) return false;
  const { data, error } = await admin
    .from("app_config")
    .select("value")
    .eq("key", "dashboard_api_secret")
    .maybeSingle();
  if (error || !data) return false;
  return provided === data.value;
}

Deno.serve(async (req: Request) => {
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), { status: 405 });
  }

  if (!(await isAuthorized(req))) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 });
  }

  let body: { action?: string; params?: unknown };
  try {
    body = await req.json();
  } catch {
    return new Response(JSON.stringify({ error: "Invalid JSON body" }), { status: 400 });
  }

  try {
    let result: unknown;
    switch (body.action) {
      case "fetchVendas":
        result = await fetchVendas(body.params as Periodo);
        break;
      case "fetchFunil":
        result = await fetchFunil(body.params as Periodo);
        break;
      case "fetchMetasSetores":
        result = await fetchMetasSetores();
        break;
      case "fetchEstoque":
        result = await fetchEstoque();
        break;
      case "fetchRitmoVendas":
        result = await fetchRitmoVendas();
        break;
      case "runSyncEstoque":
        result = await runSyncEstoque();
        break;
      case "refreshEstoqueItem":
        result = await refreshEstoqueItem(body.params as any);
        break;
      case "saveShopifyToken":
        result = await saveShopifyToken(body.params as any);
        break;
      case "logSync":
        result = await logSync(body.params as any);
        break;
      case "fetchCampanhas":
        result = await fetchCampanhas(body.params as Periodo);
        break;
      case "fetchCupons":
        result = await fetchCupons();
        break;
      case "upsertCupom":
        result = await upsertCupom(body.params as any);
        break;
      case "deleteCupom":
        result = await deleteCupom((body.params as any)?.code);
        break;
      case "sincronizarCuponsUsados":
        result = await sincronizarCuponsUsados();
        break;
      case "fetchMetas":
        result = await fetchMetas();
        break;
      case "upsertMeta":
        result = await upsertMeta(body.params as any);
        break;
      case "setMetaAtiva":
        result = await setMetaAtiva((body.params as any)?.id);
        break;
      case "arquivarMeta":
        result = await arquivarMeta((body.params as any)?.id);
        break;
      case "setPesoDia":
        result = await setPesoDia(body.params as any);
        break;
      case "fetchPlacarSemanal":
        result = await fetchPlacarSemanal();
        break;
      case "processarVendaGuru":
        result = await processarVendaGuru((body.params as any)?.payload);
        break;
      case "ajustarEstoqueGuru":
        result = await ajustarEstoqueGuru(body.params as any);
        break;
      case "syncMetaAds":
        result = await syncMetaAds();
        break;
      case "syncInstagram":
        result = await syncInstagram();
        break;
      case "fetchInstagram":
        result = await fetchInstagram(body.params as Periodo);
        break;
      case "fetchWhatsapp":
        result = await fetchWhatsapp(body.params as Periodo);
        break;
      case "fetchEmails":
        result = await fetchEmails(body.params as Periodo);
        break;
      case "fetchAutomacoes":
        result = await fetchAutomacoes(body.params as Periodo);
        break;
      case "fetchInfluenciadores":
        result = await fetchInfluenciadores(body.params as Periodo);
        break;
      case "syncShopifyOrders":
        result = await syncShopifyOrders();
        break;
      case "fetchVendasShopify":
        result = await fetchVendasShopify(body.params as Periodo);
        break;
      case "fetchVendasPorPlataforma":
        result = await fetchVendasPorPlataforma(body.params as Periodo);
        break;
      case "fetchAtendimento":
        result = await fetchAtendimento(body.params as Periodo);
        break;
      case "upsertAtendimentoSemana":
        result = await upsertAtendimentoSemana(body.params as any);
        break;
      case "fetchSyncStatus":
        result = await fetchSyncStatus();
        break;
      case "fetchCogs":
        result = await fetchCogs();
        break;
      case "upsertCogsCategoria":
        result = await upsertCogsCategoria(body.params as any);
        break;
      default:
        return new Response(JSON.stringify({ error: `Unknown action: ${body.action}` }), { status: 400 });
    }
    return new Response(JSON.stringify({ data: result }), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (e) {
    const message = e instanceof Error ? e.message : String(e);
    return new Response(JSON.stringify({ error: message }), { status: 500 });
  }
});
