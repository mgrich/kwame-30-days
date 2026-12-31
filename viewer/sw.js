// Streams private Google Drive media to the <video>/<audio> player, adding the
// signed-in viewer's access token. The token is kept only in memory here.
let TOKEN = null;
let API = 'https://www.googleapis.com';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('message', e => {
  const d = e.data || {};
  if (d.type === 'token') {
    TOKEN = d.token || null;
    if (d.api) API = d.api;
    if (e.ports && e.ports[0]) e.ports[0].postMessage('ok');
  }
});

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin) return;
  const m = u.pathname.match(/\/media\/([A-Za-z0-9_-]+)$/);
  if (!m) return;
  e.respondWith(proxy(e.request, m[1], u));
});

async function proxy(req, id, u) {
  if (!TOKEN) return new Response('Not signed in', { status: 401 });
  const size = Number(u.searchParams.get('size')) || 0;
  const mime = u.searchParams.get('mime') || 'application/octet-stream';
  const range = req.headers.get('range');
  const headers = { Authorization: 'Bearer ' + TOKEN };
  if (range) headers.Range = range;
  let r;
  try {
    r = await fetch(API + '/drive/v3/files/' + encodeURIComponent(id) + '?alt=media&supportsAllDrives=true', { headers });
  } catch (err) {
    return new Response('Network error', { status: 502 });
  }
  if (!r.ok) return new Response(null, { status: r.status });
  const out = new Headers({ 'Content-Type': mime, 'Accept-Ranges': 'bytes' });
  const len = r.headers.get('content-length');
  if (len) out.set('Content-Length', len);
  if (r.status === 206) {
    let cr = r.headers.get('content-range');
    if (!cr) {
      const mm = /bytes=(\d+)-(\d*)/.exec(range || '');
      const start = mm ? Number(mm[1]) : 0;
      const end = len ? start + Number(len) - 1 : (mm && mm[2] ? Number(mm[2]) : size - 1);
      cr = 'bytes ' + start + '-' + end + '/' + (size || '*');
    }
    out.set('Content-Range', cr);
  }
  return new Response(r.body, { status: r.status, headers: out });
}
