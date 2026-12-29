// /admin is the stats page of tree's server, shown under this address. everything else is just the files
const SERVER = 'https://api.treeclient.workers.dev';

export default {
  async fetch(request, env) {
    const path = new URL(request.url).pathname;
    if (path !== '/admin' && !path.startsWith('/admin/')) return env.ASSETS.fetch(request);

    const headers = new Headers(request.headers);
    headers.set('X-Tree-IP', request.headers.get('CF-Connecting-IP') || '');
    const post = request.method === 'POST';
    const answer = await fetch((env.SERVER || SERVER) + '/stats' + path.slice(6).replace(/\/$/, ''), {
      method: post ? 'POST' : 'GET', headers, body: post ? await request.text() : undefined, redirect: 'manual',
    });

    const out = new Headers(answer.headers);
    out.delete('Content-Encoding');
    out.delete('Content-Length');
    for (const name of ['Location', 'Set-Cookie']) {
      if (out.has(name)) out.set(name, out.get(name).replace('/stats', '/admin'));
    }
    const html = (await answer.text()).replaceAll('action="/stats/', 'action="/admin/');
    return new Response(answer.status === 303 ? null : html, { status: answer.status, headers: out });
  },
};
