// One-time OAuth helper — saves plain credentials for gws
// Usage: node gws-auth.js
//
// Requires GWS_CLIENT_ID and GWS_CLIENT_SECRET in .env
// See docs/integrations/google-workspace.md for setup instructions.

require('dotenv').config();
const http = require('http');
const https = require('https');
const { URL } = require('url');

const CLIENT_ID = process.env.GWS_CLIENT_ID;
const CLIENT_SECRET = process.env.GWS_CLIENT_SECRET;

if (!CLIENT_ID || !CLIENT_SECRET) {
  console.error('Error: GWS_CLIENT_ID and GWS_CLIENT_SECRET must be set in .env');
  console.error('See docs/integrations/google-workspace.md for setup instructions.');
  process.exit(1);
}

const SCOPES = [
  'https://www.googleapis.com/auth/drive',
  'https://www.googleapis.com/auth/spreadsheets',
  'https://www.googleapis.com/auth/gmail.modify',
  'https://www.googleapis.com/auth/calendar',
  'https://www.googleapis.com/auth/documents',
  'https://www.googleapis.com/auth/presentations',
  'https://www.googleapis.com/auth/tasks',
  'https://www.googleapis.com/auth/contacts',
  'openid',
  'https://www.googleapis.com/auth/userinfo.email',
].join(' ');

const CREDS_PATH = require('path').join(require('os').homedir(), '.config', 'gws', 'credentials.json');

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost`);
  const code = url.searchParams.get('code');
  if (!code) {
    res.writeHead(400);
    res.end('No code received');
    return;
  }

  // Exchange code for tokens
  const body = new URLSearchParams({
    code,
    client_id: CLIENT_ID,
    client_secret: CLIENT_SECRET,
    redirect_uri: `http://localhost:${server.address().port}`,
    grant_type: 'authorization_code',
  }).toString();

  const tokenReq = https.request('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
  }, (tokenRes) => {
    let data = '';
    tokenRes.on('data', (d) => data += d);
    tokenRes.on('end', () => {
      const tokens = JSON.parse(data);
      if (tokens.error) {
        res.writeHead(500);
        res.end(`Token error: ${tokens.error_description}`);
        server.close();
        return;
      }
      const creds = {
        type: 'authorized_user',
        client_id: CLIENT_ID,
        client_secret: CLIENT_SECRET,
        refresh_token: tokens.refresh_token,
      };
      require('fs').mkdirSync(require('path').dirname(CREDS_PATH), { recursive: true });
      require('fs').writeFileSync(CREDS_PATH, JSON.stringify(creds, null, 2));
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end('<h1>Auth complete!</h1><p>You can close this tab. Credentials saved as plain JSON.</p>');
      console.log(`Credentials saved to ${CREDS_PATH}`);
      server.close();
    });
  });
  tokenReq.write(body);
  tokenReq.end();
});

server.listen(0, () => {
  const port = server.address().port;
  const authUrl = `https://accounts.google.com/o/oauth2/auth?scope=${encodeURIComponent(SCOPES)}&access_type=offline&redirect_uri=${encodeURIComponent(`http://localhost:${port}`)}&response_type=code&client_id=${CLIENT_ID}&prompt=select_account+consent`;
  console.log(`Open this URL in your browser:\n\n  ${authUrl}\n`);
});
