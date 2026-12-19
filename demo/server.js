const http = require('node:http');

const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const path = url.pathname;

  // Health endpoint
  if (req.method === 'GET' && path === '/api/health') {
    res.writeHead(200, { 'content-type': 'application/json' });
    return res.end(JSON.stringify({ status: 'ok' }));
  }

  // User endpoint
  if (req.method === 'GET' && /^\/api\/users\/[^/]+$/.test(path)) {
    const userId = path.split('/').pop();

    if (userId === '1') {
      res.writeHead(200, { 'content-type': 'application/json' });
      return res.end(JSON.stringify({
        id: 1,
        name: 'Alex Morgan',
        role: 'QA Engineer'
      }));
    }

    res.writeHead(404, { 'content-type': 'application/json' });
    return res.end(JSON.stringify({ error: 'User not found' }));
  }

  // Unknown API endpoints
  if (path.startsWith('/api/')) {
    res.writeHead(404, { 'content-type': 'application/json' });
    return res.end(JSON.stringify({ error: 'Endpoint not found' }));
  }

  // Demo login page
  res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
  res.end(`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Quality Demo</title>
</head>
<body>
  <main>
    <h1>Account Portal</h1>
    <label for="email">Email</label>
    <input id="email" type="email">
    <label for="password">Password</label>
    <input id="password" type="password">
    <button id="login">Sign in</button>
    <p id="message" role="status" aria-live="polite"></p>
  </main>
  <script>
    document.querySelector('#login').addEventListener('click', () => {
      const email = document.querySelector('#email').value;
      const password = document.querySelector('#password').value;

      document.querySelector('#message').textContent =
        email === 'qa@example.com' && password === 'CorrectHorse1!'
          ? 'Welcome back'
          : 'Invalid email or password';
    });
  </script>
</body>
</html>`);
});

server.listen(3000, '127.0.0.1', () => {
  console.log('Demo app: http://127.0.0.1:3000');
});