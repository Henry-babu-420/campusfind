export async function onRequest(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const backendBase = (env.BACKEND_URL || 'https://campusfind-1mkj.onrender.com').replace(/\/+$/, '');
  const targetUrl = `${backendBase}${url.pathname}${url.search}`;

  const headers = new Headers(request.headers);
  headers.set('X-Forwarded-Host', url.host);
  headers.set('X-Forwarded-Proto', 'https');
  headers.delete('host');

  const proxyRequest = new Request(targetUrl, {
    method: request.method,
    headers,
    body: request.method !== 'GET' && request.method !== 'HEAD' ? request.body : null,
    redirect: 'manual',
  });

  return fetch(proxyRequest);
}
