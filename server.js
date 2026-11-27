/* =====================================================
   THREAT-HUD // LOGIN AUTH BACKEND
   Pure Node.js (no dependencies).
   Serves the site files + login/register API.
   Run:  node server.js   →  http://localhost:3000
   ===================================================== */

const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;                           // serve pages from the backend folder
const USERS_FILE = path.join(__dirname, 'users.json');
const SALT = 'THREAT-HUD-SALT-v4.2';              // keep unchanged — existing accounts use it

const INDEX_PAGE = 'index.html';
const LOGIN_PAGE = 'login.html';

/* ---------- user data store (JSON file) ---------- */
function loadUsers() {
    try {
        return JSON.parse(fs.readFileSync(USERS_FILE, 'utf8'));
    } catch {
        return {};
    }
}
function saveUsers(users) {
    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
}

/* ---------- password hashing (SHA-256, salted) ---------- */
function hashPassword(password) {
    return crypto.createHash('sha256')
        .update(SALT + password)
        .digest('hex');
}

/* ---------- token ---------- */
function makeToken(username) {
    return 'TKN_' + crypto.randomBytes(16).toString('hex') + '_' + username;
}

/* ---------- helpers ---------- */
function send(res, status, obj) {
    const body = JSON.stringify(obj);
    res.writeHead(status, {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
        'Access-Control-Allow-Origin': '*'              // allow the page to be served from any origin
    });
    res.end(body);
}

function readBody(req) {
    return new Promise((resolve, reject) => {
        let data = '';
        req.on('data', c => {
            data += c;
            if (data.length > 1e6) { reject(new Error('payload too large')); req.destroy(); }
        });
        req.on('end', () => {
            try { resolve(JSON.parse(data || '{}')); }
            catch { reject(new Error('invalid JSON')); }
        });
        req.on('error', reject);
    });
}

function validate(name, email, password) {
    if (typeof email !== 'string' || typeof password !== 'string') return 'bad request';
    if (!email.trim()) return 'email required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return 'invalid email address';
    if (!password) return 'password required';
    if (email.length > 128 || password.length > 128) return 'credentials too long';
    if (name !== undefined) {
        if (typeof name !== 'string') return 'bad request';
        if (name.length > 64) return 'name too long';
    }
    return null;
}

/* ---------- API routes ---------- */
async function handleApi(req, res, url) {
    const body = await readBody(req);

    /* POST /api/register  { name, email, password } */
    if (url === '/api/register') {
        const err = validate(body.name, body.email, body.password);
        if (err) return send(res, 400, { ok: false, error: err });

        const users = loadUsers();
        const email = body.email.trim().toLowerCase();
        if (users[email]) {
            return send(res, 409, { ok: false, error: 'an account with this email already exists' });
        }
        users[email] = {
            name: (body.name || '').trim() || email.split('@')[0],
            password: hashPassword(body.password),
            createdAt: Date.now()
        };
        saveUsers(users);
        return send(res, 201, { ok: true, message: 'account created' });
    }

    /* POST /api/login  { email, password } */
    if (url === '/api/login') {
        const err = validate(undefined, body.email, body.password);
        if (err) return send(res, 400, { ok: false, error: err });

        const users = loadUsers();
        const email = body.email.trim().toLowerCase();
        const user = users[email];
        if (!user || user.password !== hashPassword(body.password)) {
            return send(res, 401, { ok: false, error: 'invalid email or password' });
        }
        return send(res, 200, {
            ok: true,
            token: makeToken(email),
            profile: { email: email, name: user.name }
        });
    }

    /* POST /api/profile  { token, name, email, password? } — update own profile */
    if (url === '/api/profile') {
        const users = loadUsers();
        const currentEmail = String(body.token || '').split('_').pop().toLowerCase();
        const user = users[currentEmail];
        if (!user) return send(res, 401, { ok: false, error: 'not authenticated' });

        if (body.password) {
            if (typeof body.password !== 'string' || body.password.length > 128)
                return send(res, 400, { ok: false, error: 'bad request' });
            user.password = hashPassword(body.password);
        }
        if (typeof body.name === 'string' && body.name.trim())
            user.name = body.name.trim().slice(0, 64);

        let newEmail = currentEmail;
        if (typeof body.email === 'string' && body.email.trim()) {
            newEmail = body.email.trim().toLowerCase();
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newEmail))
                return send(res, 400, { ok: false, error: 'invalid email address' });
            if (newEmail !== currentEmail && users[newEmail])
                return send(res, 409, { ok: false, error: 'that email is already in use' });
            if (newEmail !== currentEmail) { users[newEmail] = user; delete users[currentEmail]; }
        }
        saveUsers(users);
        return send(res, 200, {
            ok: true,
            token: makeToken(newEmail),
            profile: { email: newEmail, name: user.name, createdAt: user.createdAt }
        });
    }

    /* GET /api/health — used by the frontend to detect if the server is up */
    if (url === '/api/health') {
        return send(res, 200, { ok: true, uptime: process.uptime() });
    }

    return send(res, 404, { ok: false, error: 'not found' });
}

/* ---------- static file server ---------- */
const MIME = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon'
};

function serveStatic(req, res, url) {
    let file = url === '/' ? INDEX_PAGE : url.replace(/^\/+/, '');
    if (file === 'index.html') file = INDEX_PAGE;
    if (file === 'login' || file === 'login/') file = LOGIN_PAGE;
    const full = path.normalize(path.join(ROOT, file));
    if (!full.startsWith(ROOT)) { res.writeHead(403); return res.end('forbidden'); }

    fs.readFile(full, (err, data) => {
        if (err) { res.writeHead(404); return res.end('not found'); }
        res.writeHead(200, { 'Content-Type': MIME[path.extname(full)] || 'application/octet-stream' });
        res.end(data);
    });
}

/* ---------- server ---------- */
const server = http.createServer(async (req, res) => {
    const url = req.url.split('?')[0];
    try {
        if (url.startsWith('/api/')) {
            // CORS preflight — browsers send OPTIONS before a cross-origin POST
            if (req.method === 'OPTIONS') {
                res.writeHead(204, {
                    'Access-Control-Allow-Origin': '*',
                    'Access-Control-Allow-Methods': 'GET, POST',
                    'Access-Control-Allow-Headers': 'Content-Type'
                });
                return res.end();
            }
            if (url === '/api/health' && req.method === 'GET') {
                return send(res, 200, { ok: true, uptime: process.uptime() });
            }
            if (req.method !== 'POST') return send(res, 405, { ok: false, error: 'method not allowed' });
            return await handleApi(req, res, url);
        }
        serveStatic(req, res, url);
    } catch (e) {
        send(res, 500, { ok: false, error: e.message });
    }
});

server.listen(PORT, () => {
    console.log('Expense Tracker backend running → http://localhost:' + PORT);
    console.log('Login page:  http://localhost:' + PORT + '/login.html');
    console.log('App:         http://localhost:' + PORT + '/index.html');
    console.log('Endpoints:   POST /api/login, POST /api/register, POST /api/profile');
    console.log('User store:  ' + USERS_FILE);
});