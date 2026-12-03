// LIVE DR. WILLIAM (10/12): cópia do /api/lead da LP do Grupo VIP, para a página vip.vermefree.com.br/live.
// Manda o cadastro para o webhook do n8n da live (N8N_LIVE_URL; a Sarah liga ao CRM com a tag webinario_drwilliam_1012).
// Recebe o formulário do pop-up (nome, e-mail, WhatsApp) e cria/atualiza o contato no ActiveCampaign
// com a tag da live. Variáveis no projeto da Vercel:
//   AC_API_URL, AC_API_KEY (secreta), AC_TAG_ID_LIVE (tag da live, a criar), AC_LIST_ID (opcional)
// Sem AC_API_URL/AC_API_KEY, o lead vai para o webhook do n8n da live (N8N_LIVE_URL, padrão /webhook/vf-live-drwilliam-lead, a criar).
const crypto = require('crypto');
// API de Conversões do Meta (pixel VermeFree). Só liga com META_CAPI_TOKEN na Vercel; event_id igual ao do navegador.
const PIXEL_ID = '2239781696850189';
const sha = v => crypto.createHash('sha256').update(String(v).trim().toLowerCase()).digest('hex');
const hs = v => (v ? [sha(v)] : undefined);
async function enviarMeta(req, b, nome, email, fone) {
  const token = process.env.META_CAPI_TOKEN;
  if (!token || !b.eid_cr) { console.log('META_SKIP ' + JSON.stringify({ token: !!token, eid_cr: b.eid_cr || null })); return; }
  const [fn, ...resto] = nome.split(/\s+/);
  const user_data = {
    em: hs(email), ph: hs(fone), fn: hs(fn), ln: hs(resto.join(' ')), country: hs('br'), external_id: hs(email),
    fbp: b.fbp || undefined, fbc: b.fbc || undefined,
    client_ip_address: String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || undefined,
    client_user_agent: req.headers['user-agent'] || undefined,
  };
  const base = { event_time: Math.floor(Date.now() / 1000), action_source: 'website', event_source_url: b.pagina, user_data,
    custom_data: { content_name: 'Live Dr. William 10/12' } };
  const payload = { data: [
    { ...base, event_name: 'Lead', event_id: b.eid_lead },
    { ...base, event_name: 'CompleteRegistration', event_id: b.eid_cr },
  ] };
  if (b.test_event_code) payload.test_event_code = String(b.test_event_code).slice(0, 40);
  try {
    const r = await fetch('https://graph.facebook.com/v21.0/' + PIXEL_ID + '/events?access_token=' + encodeURIComponent(token), {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    const txt = (await r.text()).slice(0, 300);
    if (r.ok) console.log('META_RESP ' + r.status + ' ' + txt); else console.error('META_CAPI ' + r.status + ' ' + txt);
  } catch (e) { console.error('META_CAPI_ERRO ' + e.message); }
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') { res.status(405).json({ ok: false }); return; }
  let b = req.body || {};
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = {}; } }
  const nome = String(b.nome || '').trim().slice(0, 120);
  const email = String(b.email || '').trim().toLowerCase().slice(0, 160);
  let fone = String(b.whatsapp || '').replace(/\D/g, '');
  if (fone.length === 10 || fone.length === 11) fone = '55' + fone;
  if (!nome || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || fone.length < 12) {
    res.status(400).json({ ok: false, erro: 'dados' }); return;
  }
  const URL = (process.env.AC_API_URL || '').replace(/\/$/, '');
  const KEY = process.env.AC_API_KEY;
  const registro = JSON.stringify({ nome, email, fone, utm: b.utm || {}, em: new Date().toISOString() });
  const meta = enviarMeta(req, b, nome, email, fone);
  if (!URL || !KEY) {
    // Sem chave do AC na Vercel: manda para o webhook do n8n da live (a Sarah liga ao CRM com a tag da live).
    console.log('LEAD_LIVE ' + registro);
    try {
      const r = await fetch(process.env.N8N_LIVE_URL || 'https://n8n.vermefree.com.br/webhook/vf-live-drwilliam-lead', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: registro });
      if (!r.ok) throw new Error('n8n ' + r.status);
      await meta;
      res.status(200).json({ ok: true, via: 'n8n' });
    } catch (e) {
      console.error('LEAD_LIVE_ERRO_N8N ' + registro + ' ' + e.message);
      await meta;
      res.status(200).json({ ok: false, erro: 'n8n' });
    }
    return;
  }
  const h = { 'Api-Token': KEY, 'Content-Type': 'application/json' };
  const [primeiro, ...resto] = nome.split(/\s+/);
  try {
    const r = await fetch(URL + '/api/3/contact/sync', { method: 'POST', headers: h,
      body: JSON.stringify({ contact: { email, firstName: primeiro, lastName: resto.join(' '), phone: '+' + fone } }) });
    const j = await r.json();
    const id = j && j.contact && j.contact.id;
    if (!id) throw new Error('sync ' + r.status + ' ' + JSON.stringify(j).slice(0, 300));
    const extras = [];
    if (process.env.AC_TAG_ID_LIVE) extras.push(fetch(URL + '/api/3/contactTags', { method: 'POST', headers: h,
      body: JSON.stringify({ contactTag: { contact: id, tag: process.env.AC_TAG_ID_LIVE } }) }));
    if (process.env.AC_LIST_ID) extras.push(fetch(URL + '/api/3/contactLists', { method: 'POST', headers: h,
      body: JSON.stringify({ contactList: { list: process.env.AC_LIST_ID, contact: id, status: 1 } }) }));
    await Promise.all(extras.concat(meta));
    res.status(200).json({ ok: true });
  } catch (e) {
    console.error('LEAD_ERRO_AC ' + JSON.stringify({ nome, email, fone, utm: b.utm || {}, erro: e.message }));
    res.status(200).json({ ok: false, erro: 'ac' });
  }
};
