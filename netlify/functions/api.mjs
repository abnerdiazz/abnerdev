// abnerdev · API (Netlify Functions v2)
// Rutas: /api/config, /api/productos, /api/crear-orden, /api/capturar, /api/descargar
import fs from 'node:fs';
import path from 'node:path';

export const config = { path: '/api/*' };

const json = (data, status = 200, extra = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...extra },
  });

// ---------- datos (carpeta /datos, fuera de la parte pública) ----------
function datosDir() {
  const bases = [process.env.LAMBDA_TASK_ROOT, process.cwd(), path.join(process.cwd(), '..')].filter(Boolean);
  for (const b of bases) {
    for (const sub of ['datos', 'var/task/datos']) {
      const p = path.join(b, sub);
      if (fs.existsSync(path.join(p, 'productos.json'))) return p;
    }
  }
  return process.env.DATOS_DIR || path.join(process.cwd(), 'datos');
}
const leer = (f) => JSON.parse(fs.readFileSync(path.join(datosDir(), f), 'utf8'));
const catalogo = () => leer('productos.json');
const buscar = (id) => catalogo().productos.find((p) => p.id === id);
const valor = (p) => Number(p.precio).toFixed(2);

// ---------- PayPal ----------
const ppBase = () => (process.env.PAYPAL_ENV === 'live' ? 'https://api-m.paypal.com' : 'https://api-m.sandbox.paypal.com');
async function ppToken() {
  const id = process.env.PAYPAL_CLIENT_ID, sec = process.env.PAYPAL_SECRET;
  if (!id || !sec) throw new Error('PayPal no está configurado');
  const r = await fetch(ppBase() + '/v1/oauth2/token', {
    method: 'POST',
    headers: { authorization: 'Basic ' + Buffer.from(id + ':' + sec).toString('base64'), 'content-type': 'application/x-www-form-urlencoded' },
    body: 'grant_type=client_credentials',
  });
  const d = await r.json().catch(() => ({}));
  if (!r.ok || !d.access_token) throw new Error('No se pudo conectar con PayPal');
  return d.access_token;
}
async function pp(method, ruta, body) {
  const t = await ppToken();
  const r = await fetch(ppBase() + ruta, {
    method,
    headers: { authorization: 'Bearer ' + t, 'content-type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  const d = await r.json().catch(() => ({}));
  return { ok: r.ok, status: r.status, data: d };
}

// Una orden vale si está COMPLETED, es de este producto y pagó el precio completo
function ordenValida(orden, prod) {
  const u = orden && orden.purchase_units && orden.purchase_units[0];
  if (!u || orden.status !== 'COMPLETED') return false;
  if (u.custom_id !== prod.id && u.reference_id !== prod.id) return false;
  const caps = (u.payments && u.payments.captures) || [];
  return caps.some((c) => c.status === 'COMPLETED' && c.amount && c.amount.currency_code === 'USD' && c.amount.value === valor(prod));
}

const publico = (p) => {
  const { archivo, ...resto } = p;
  return { ...resto, disponible: !p.demo && !!archivo };
};

export default async (req) => {
  const url = new URL(req.url);
  const ruta = url.pathname.replace(/^\/api/, '') || '/';
  try {
    if (req.method === 'GET' && ruta === '/config') {
      return json({ sitio: leer('sitio.json'), paypalClientId: process.env.PAYPAL_CLIENT_ID || '', paypalListo: !!(process.env.PAYPAL_CLIENT_ID && process.env.PAYPAL_SECRET) });
    }
    if (req.method === 'GET' && ruta === '/productos') {
      const c = catalogo();
      return json({ categorias: c.categorias, productos: c.productos.map(publico) });
    }
    if (req.method === 'POST' && ruta === '/crear-orden') {
      const { id } = await req.json().catch(() => ({}));
      const p = buscar(String(id || ''));
      if (!p) return json({ error: 'Producto no encontrado' }, 404);
      if (p.demo || !p.archivo) return json({ error: 'Este código aún no está a la venta' }, 400);
      const r = await pp('POST', '/v2/checkout/orders', {
        intent: 'CAPTURE',
        purchase_units: [{ reference_id: p.id, custom_id: p.id, description: p.titulo.slice(0, 120), amount: { currency_code: 'USD', value: valor(p) } }],
      });
      if (!r.ok) return json({ error: 'PayPal no pudo crear la orden' }, 502);
      return json({ id: r.data.id });
    }
    if (req.method === 'POST' && ruta === '/capturar') {
      const { orden, id } = await req.json().catch(() => ({}));
      const p = buscar(String(id || ''));
      if (!p || !orden || !/^[A-Z0-9-]{8,40}$/i.test(String(orden))) return json({ error: 'Datos inválidos' }, 400);
      let r = await pp('POST', `/v2/checkout/orders/${orden}/capture`, {});
      if (!r.ok) r = await pp('GET', `/v2/checkout/orders/${orden}`); // ya capturada: la consultamos
      if (!r.ok || !ordenValida(r.data, p)) return json({ error: 'El pago no se pudo confirmar' }, 402);
      return json({ ok: true, descarga: `/api/descargar?orden=${encodeURIComponent(orden)}&id=${encodeURIComponent(p.id)}` });
    }
    if (req.method === 'GET' && ruta === '/descargar') {
      const orden = url.searchParams.get('orden') || '';
      const p = buscar(url.searchParams.get('id') || '');
      if (!p || !p.archivo || !/^[A-Z0-9-]{8,40}$/i.test(orden)) return json({ error: 'Enlace inválido' }, 400);
      const r = await pp('GET', `/v2/checkout/orders/${orden}`);
      if (!r.ok || !ordenValida(r.data, p)) return json({ error: 'No encontramos un pago completado para este código' }, 402);
      const archivo = path.join(datosDir(), 'archivos', path.basename(p.archivo));
      if (!fs.existsSync(archivo)) return json({ error: 'El archivo no está disponible. Escríbeme y te lo envío.' }, 404);
      const buf = fs.readFileSync(archivo);
      return new Response(buf, { headers: { 'content-type': 'application/zip', 'content-disposition': `attachment; filename="${path.basename(p.archivo)}"`, 'cache-control': 'private, no-store' } });
    }
    if (req.method === 'GET' && ruta === '/compartir') {
      // Página para compartir (WhatsApp, Facebook...): trae la vista previa del código y redirige a la ficha
      const p = buscar(url.searchParams.get('id') || '');
      const origen = url.origin;
      const h = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
      const img = p && p.imagen ? new URL(p.imagen, origen).href : origen + '/img/og.png';
      const titulo = p ? `${p.titulo} · abnerdev` : 'abnerdev · Códigos listos para regalar y editar';
      const desc = p ? `${p.resumen} Precio: $${Number(p.precio).toFixed(2).replace(/\.00$/, '')} USD` : 'Códigos web en HTML, CSS y JavaScript para regalar y editar.';
      const destino = p ? `/producto.html?p=${encodeURIComponent(p.id)}` : '/';
      const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>${h(titulo)}</title>
<meta name="description" content="${h(desc)}"><meta property="og:type" content="website"><meta property="og:site_name" content="abnerdev">
<meta property="og:title" content="${h(titulo)}"><meta property="og:description" content="${h(desc)}"><meta property="og:image" content="${h(img)}">
<meta property="og:url" content="${h(origen + url.pathname.replace('/api/compartir', '/c/' + (p ? p.id : '')))}"><meta name="twitter:card" content="summary_large_image">
<meta http-equiv="refresh" content="0;url=${h(destino)}"></head><body><script>location.replace(${JSON.stringify(destino)})</script><a href="${h(destino)}">Continuar</a></body></html>`;
      return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300' } });
    }
    return json({ error: 'No encontrado' }, 404);
  } catch (e) {
    return json({ error: e.message || 'Error' }, 500);
  }
};
