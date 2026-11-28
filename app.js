import express from 'express';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.join(__dirname, 'data');
const TILES_FILE = path.join(DATA_DIR, 'tiles.json');
const AUTH_FILE = path.join(DATA_DIR, 'auth.json');

const MEMORY_SESSION_SECRET = crypto.randomBytes(32).toString('hex');
const TOKEN_TTL_MS = 2 * 60 * 60 * 1000;

export const DEFAULT_TILES = [
  {
    id: 'cemos11',
    name: 'Cemos-11',
    bio: 'Virtual device running fully in your browser.',
    url: 'https://cemos-11.vercel.app',
    icon: 'memory',
    iconColor: '#7dfcff',
    cssClass: 'cemos11',
    customColor: null,
    badgeIcon: 'rocket_launch',
    badgeClass: 'new-star',
    badgeColor: '#7dfcff',
    creatorTag: 'made by zoro'
  },
  {
    id: 'mistfall',
    name: 'Mist Fall',
    bio: 'Cozy multiplayer forest survival.',
    url: 'https://mist-fall.vercel.app',
    icon: 'forest',
    iconColor: '#8fffe0',
    cssClass: 'mistfall',
    customColor: null,
    badgeIcon: 'bolt',
    badgeClass: 'mistfall-badge',
    badgeColor: '',
    creatorTag: 'made by zoro'
  },
  {
    id: 'glacier',
    name: 'Glacier.AI',
    bio: 'Fastest self Hosted AI chatbot and model!',
    url: 'https://glacier-gamma.vercel.app/',
    icon: 'ac_unit',
    iconColor: '#6ee7ff',
    cssClass: 'glacier',
    customColor: null,
    badgeIcon: 'auto_awesome',
    badgeClass: 'new-star',
    badgeColor: '#00e5ff',
    creatorTag: 'made by zoro'
  },
  {
    id: 'zorflix',
    name: 'ZorFlix',
    bio: 'Free movies & shows.',
    url: 'https://zorflix.vercel.app',
    icon: 'movie_filter',
    iconColor: '#00d2b4',
    cssClass: 'zorflix',
    customColor: null,
    badgeIcon: 'play_circle_filled',
    badgeClass: 'new-star',
    badgeColor: '#ff50a0',
    creatorTag: 'made by zoro'
  },
  {
    id: 'aetheria',
    name: 'Aetheria',
    bio: 'Custom 3rd person adventure.',
    url: 'https://aetheria-lemon.vercel.app',
    icon: 'terrain',
    iconColor: '#b47aff',
    cssClass: 'aetheria',
    customColor: null,
    badgeIcon: 'eco',
    badgeClass: 'new-star',
    badgeColor: '#8bc34a',
    creatorTag: 'made by zoro'
  },
  {
    id: 'diddyshotv2',
    name: 'DiddyShot V2',
    bio: 'Diddyshot remake using Babylon.js engine.',
    url: 'https://diddyshotv2.vercel.app',
    icon: 'precision_manufacturing',
    iconColor: '#7df9ff',
    cssClass: 'diddyshotv2',
    customColor: null,
    badgeIcon: 'new_releases',
    badgeClass: 'verified-icon',
    badgeColor: '#00ffff',
    creatorTag: 'made by zoro'
  },
  {
    id: 'cemabyss',
    name: 'CemAbyss',
    bio: 'Video streaming platform.',
    url: 'https://cemabyss.vercel.app',
    icon: 'smart_display',
    iconColor: '#a78bfa',
    cssClass: 'cemabyss',
    customColor: null,
    badgeIcon: 'auto_awesome',
    badgeClass: 'new-star',
    badgeColor: '#a78bfa',
    creatorTag: 'made by zoro'
  },
  {
    id: 'cemgrid',
    name: 'CemGrid',
    bio: 'Godot engine kart racer.',
    url: 'https://cemgrid.vercel.app',
    icon: 'sports_motorsports',
    iconColor: '#ff7eb3',
    cssClass: 'cemgrid',
    customColor: null,
    badgeIcon: 'bolt',
    badgeClass: 'new-star',
    badgeColor: '#ff7eb3',
    creatorTag: 'made by zoro'
  },
  {
    id: 'diddyshot',
    name: 'DiddyShot',
    bio: 'HTML monster killer FPS.',
    url: 'https://diddyshot.vercel.app',
    icon: 'gps_fixed',
    iconColor: '#f87171',
    cssClass: 'diddyshot',
    customColor: null,
    badgeIcon: 'whatshot',
    badgeClass: 'new-star',
    badgeColor: '#f87171',
    creatorTag: 'made by zoro'
  },
  {
    id: 'zoripas',
    name: 'ZorIPAs',
    bio: 'Premium IPA library.',
    url: 'https://portonvpn.github.io/ZorIPAS/',
    icon: 'install_mobile',
    iconColor: '#00D4FF',
    cssClass: 'zoripas',
    customColor: null,
    badgeIcon: 'verified',
    badgeClass: 'verified-icon',
    badgeColor: '#00D4FF',
    creatorTag: 'made by zoro'
  },
  {
    id: 'apk',
    name: 'ZorApks',
    bio: 'Premium APK library.',
    url: 'https://portonvpn.github.io/ZorApks/',
    icon: 'shop',
    iconColor: '#00e676',
    cssClass: 'apk',
    customColor: null,
    badgeIcon: 'fiber_new',
    badgeClass: 'new-star',
    badgeColor: '#00e676',
    creatorTag: 'made by zoro'
  },
  {
    id: 'netflix',
    name: 'Netflix Free',
    bio: 'Premium streaming.',
    url: 'https://net22.cc/home',
    icon: 'live_tv',
    iconColor: '',
    cssClass: 'netflix',
    customColor: null,
    badgeIcon: '',
    badgeClass: '',
    badgeColor: '',
    creatorTag: ''
  },
  {
    id: 'yt-premium',
    name: 'YouTube Premium TV',
    bio: 'Android TV Client.',
    url: 'https://github.com/reisxd/TizenTubeCobalt/releases/download/v1.0.8/cobalt-arm64.apk',
    icon: 'workspace_premium',
    iconColor: '',
    cssClass: 'yt-premium',
    customColor: null,
    badgeIcon: '',
    badgeClass: '',
    badgeColor: '',
    creatorTag: ''
  },
  {
    id: 'minecraft',
    name: 'Minecraft PE',
    bio: 'v1.26.21 latest',
    url: 'https://dl.minecraftandroid.net/minecraft-pe/1-26-66-1/minecraft-1.26.66.1-arm64-v8a-compressed.apk',
    icon: 'layers',
    iconColor: '',
    cssClass: 'minecraft',
    customColor: null,
    badgeIcon: '',
    badgeClass: '',
    badgeColor: '',
    creatorTag: ''
  },
  {
    id: 'fmhy',
    name: 'FMHY.net',
    bio: 'Global megathread.',
    url: 'https://fmhy.net/',
    icon: 'language',
    iconColor: '',
    cssClass: 'fmhy',
    customColor: null,
    badgeIcon: '',
    badgeClass: '',
    badgeColor: '',
    creatorTag: ''
  },
  {
    id: 'gta',
    name: 'GTA V Android',
    bio: 'Full experience mobile.',
    url: 'https://mega.nz/file/JtATDKSA#ghftzzoPblrZOjnQ_x5GrNSiRdVvIZIwX7zaMMY3Ovw',
    icon: 'smartphone',
    iconColor: '',
    cssClass: 'gta',
    customColor: null,
    badgeIcon: '',
    badgeClass: '',
    badgeColor: '',
    creatorTag: ''
  },
  {
    id: 'spotify',
    name: 'Spotify DL',
    bio: 'Playlist rip.',
    url: 'https://spotidownloader.com/en14',
    icon: 'music_note',
    iconColor: '',
    cssClass: 'spotify',
    customColor: null,
    badgeIcon: '',
    badgeClass: '',
    badgeColor: '',
    creatorTag: ''
  },
  {
    id: 'youtube',
    name: 'YouTube DL',
    bio: 'Convert & Download.',
    url: 'https://v6.www-y2mate.com/',
    icon: 'play_circle',
    iconColor: '',
    cssClass: 'youtube',
    customColor: null,
    badgeIcon: '',
    badgeClass: '',
    badgeColor: '',
    creatorTag: ''
  },
  {
    id: 'movies',
    name: 'HD Movies',
    bio: 'Pahe.ink library.',
    url: 'https://pahe.ink',
    icon: 'movie_filter',
    iconColor: '',
    cssClass: 'movies',
    customColor: null,
    badgeIcon: '',
    badgeClass: '',
    badgeColor: '',
    creatorTag: ''
  },
  {
    id: 'games',
    name: 'PC Repacks',
    bio: "FitGirl's library.",
    url: 'https://fitgirl-repacks.site/',
    icon: 'videogame_asset',
    iconColor: '',
    cssClass: 'games',
    customColor: null,
    badgeIcon: '',
    badgeClass: '',
    badgeColor: '',
    creatorTag: ''
  }
];

function getRedisConfig() {
  const url = (process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || '').trim();
  const token = (process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || '').trim();
  if (url && token) {
    return { url, token };
  }
  return null;
}

function hasPersistentStorage() {
  return Boolean(getRedisConfig() || !process.env.VERCEL);
}

async function redisCommand(commandArgs) {
  const cfg = getRedisConfig();
  if (!cfg) throw new Error('Redis is not configured');
  const res = await fetch(cfg.url, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${cfg.token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(commandArgs)
  });
  const data = await res.json();
  if (!res.ok || data.error) {
    throw new Error(data.error || `Redis error (${res.status})`);
  }
  return data.result;
}

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

async function readTiles() {
  const redis = getRedisConfig();
  if (redis) {
    try {
      const raw = await redisCommand(['GET', 'zoro:tiles']);
      if (!raw) {
        await redisCommand(['SETNX', 'zoro:tiles', JSON.stringify(DEFAULT_TILES)]);
        return DEFAULT_TILES;
      }
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : DEFAULT_TILES;
    } catch {
      return DEFAULT_TILES;
    }
  }

  if (process.env.VERCEL) {
    return DEFAULT_TILES;
  }

  try {
    ensureDataDir();
    if (!fs.existsSync(TILES_FILE)) {
      fs.writeFileSync(TILES_FILE, JSON.stringify(DEFAULT_TILES, null, 2), 'utf-8');
      return DEFAULT_TILES;
    }
    const raw = fs.readFileSync(TILES_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : DEFAULT_TILES;
  } catch {
    return DEFAULT_TILES;
  }
}

async function writeTiles(tiles) {
  const redis = getRedisConfig();
  if (redis) {
    await redisCommand(['SET', 'zoro:tiles', JSON.stringify(tiles)]);
    return;
  }
  if (process.env.VERCEL) {
    throw new Error('Persistent storage not configured on Vercel.');
  }
  ensureDataDir();
  const tmpFile = `${TILES_FILE}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(tiles, null, 2), 'utf-8');
  fs.renameSync(tmpFile, TILES_FILE);
}

async function readClaimedAuth() {
  const redis = getRedisConfig();
  if (redis) {
    try {
      const raw = await redisCommand(['GET', 'zoro:auth']);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.salt === 'string' && typeof parsed.hash === 'string') {
        return parsed;
      }
      return null;
    } catch {
      return null;
    }
  }
  if (process.env.VERCEL) return null;
  try {
    ensureDataDir();
    if (!fs.existsSync(AUTH_FILE)) return null;
    const raw = fs.readFileSync(AUTH_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.salt === 'string' && typeof parsed.hash === 'string') {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

async function claimAuthRecord(salt, hash) {
  const redis = getRedisConfig();
  if (redis) {
    const res = await redisCommand(['SETNX', 'zoro:auth', JSON.stringify({ salt, hash })]);
    return res === 1;
  }
  if (process.env.VERCEL) {
    throw new Error('Persistent storage not configured on Vercel.');
  }
  ensureDataDir();
  try {
    fs.writeFileSync(AUTH_FILE, JSON.stringify({ salt, hash }, null, 2), { flag: 'wx', encoding: 'utf-8' });
    return true;
  } catch (err) {
    if (err && err.code === 'EEXIST') return false;
    throw err;
  }
}

async function getSessionSecret() {
  if (process.env.SESSION_SECRET && process.env.SESSION_SECRET.trim()) {
    return process.env.SESSION_SECRET.trim();
  }
  const redis = getRedisConfig();
  if (redis) {
    try {
      const existingSecret = await redisCommand(['GET', 'zoro:session_secret']);
      if (typeof existingSecret === 'string' && existingSecret.length >= 32) {
        return existingSecret;
      }
      const generated = crypto.randomBytes(32).toString('hex');
      await redisCommand(['SETNX', 'zoro:session_secret', generated]);
      const finalSecret = await redisCommand(['GET', 'zoro:session_secret']);
      if (typeof finalSecret === 'string' && finalSecret.length >= 32) {
        return finalSecret;
      }
    } catch {}
  }
  return MEMORY_SESSION_SECRET;
}

function getEnvPin() {
  const pin = process.env.ADMIN_PIN;
  return typeof pin === 'string' && pin.trim().length > 0 ? pin.trim() : null;
}

async function isPinConfigured() {
  if (getEnvPin()) return true;
  const claimed = await readClaimedAuth();
  return Boolean(claimed);
}

function hashPin(pin, saltHex) {
  return crypto.scryptSync(pin, saltHex, 64).toString('hex');
}

function safeEqualHex(a, b) {
  const bufA = Buffer.from(a, 'hex');
  const bufB = Buffer.from(b, 'hex');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

async function verifyPin(inputPin) {
  const envPin = getEnvPin();
  if (envPin) {
    const a = crypto.createHash('sha256').update(inputPin).digest();
    const b = crypto.createHash('sha256').update(envPin).digest();
    return crypto.timingSafeEqual(a, b);
  }
  const claimed = await readClaimedAuth();
  if (!claimed) return false;
  const computed = hashPin(inputPin, claimed.salt);
  return safeEqualHex(computed, claimed.hash);
}

async function issueToken() {
  const secret = await getSessionSecret();
  const payload = {
    role: 'editor',
    exp: Date.now() + TOKEN_TTL_MS,
    nonce: crypto.randomBytes(8).toString('hex')
  };
  const encoded = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

async function verifyToken(token) {
  if (typeof token !== 'string') return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [encoded, sig] = parts;
  const secret = await getSessionSecret();
  const expectedSig = crypto.createHmac('sha256', secret).update(encoded).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return false;
  }
  try {
    const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf-8'));
    return payload && payload.role === 'editor' && typeof payload.exp === 'number' && payload.exp > Date.now();
  } catch {
    return false;
  }
}

const attemptBuckets = new Map();
function checkRateLimit(req, res, next) {
  const key = req.ip || 'global';
  const now = Date.now();
  const windowMs = 5 * 60 * 1000;
  const record = attemptBuckets.get(key) || { count: 0, resetAt: now + windowMs };
  if (now > record.resetAt) {
    record.count = 0;
    record.resetAt = now + windowMs;
  }
  if (record.count >= 15) {
    return res.status(429).json({ error: 'Too many PIN attempts. Please wait a few minutes.' });
  }
  record.count += 1;
  attemptBuckets.set(key, record);
  next();
}

async function requireEditorAuth(req, res, next) {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Editor PIN verification required.' });
  }
  const token = authHeader.slice(7).trim();
  if (!(await verifyToken(token))) {
    return res.status(401).json({ error: 'Session expired or invalid. Please re-enter PIN.' });
  }
  next();
}

function validateSafeUrl(rawUrl) {
  if (typeof rawUrl !== 'string') return null;
  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed.length > 2048) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

function validateTilePayload(body, isUpdate = false) {
  if (!body || typeof body !== 'object') {
    return { error: 'Invalid request payload.' };
  }
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const bio = typeof body.bio === 'string' ? body.bio.trim() : '';
  const validUrl = validateSafeUrl(body.url);

  if (!name || name.length > 60) {
    return { error: 'Name must be between 1 and 60 characters.' };
  }
  if (!bio || bio.length > 160) {
    return { error: 'Bio must be between 1 and 160 characters.' };
  }
  if (!validUrl) {
    return { error: 'Link must be a valid http:// or https:// URL.' };
  }

  let customColor = null;
  if (typeof body.customColor === 'string' && body.customColor.trim() !== '') {
    const hex = body.customColor.trim();
    if (!/^#[0-9a-fA-F]{6}$/.test(hex)) {
      return { error: 'Color must be a valid hex value.' };
    }
    customColor = hex;
  } else if (!isUpdate) {
    customColor = '#b983ff';
  }

  let icon = 'apps';
  if (typeof body.icon === 'string' && body.icon.trim() !== '') {
    const cleanIcon = body.icon.trim();
    if (!/^[a-z0-9_]{1,40}$/.test(cleanIcon)) {
      return { error: 'Invalid icon identifier.' };
    }
    icon = cleanIcon;
  }

  const creatorTag = typeof body.creatorTag === 'string' ? body.creatorTag.trim().slice(0, 30) : '';

  return {
    data: {
      name,
      bio,
      url: validUrl,
      icon,
      customColor,
      creatorTag
    }
  };
}

export function createApp({ serveStatic = true } = {}) {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  if (serveStatic) {
    app.use((req, res, next) => {
      const reqPath = req.path.toLowerCase();
      if (
        reqPath.startsWith('/data') ||
        reqPath.startsWith('/.env') ||
        (reqPath.startsWith('/api/') && reqPath.endsWith('.js')) ||
        reqPath === '/app.js' ||
        reqPath === '/server.js' ||
        reqPath === '/vercel.json' ||
        reqPath === '/package.json' ||
        reqPath === '/package-lock.json' ||
        reqPath === '/metadata.json'
      ) {
        return res.status(404).end();
      }
      next();
    });
  }

  app.get('/api/tiles', async (req, res) => {
    const tiles = await readTiles();
    res.json({ tiles });
  });

  app.get('/api/auth/status', async (req, res) => {
    res.json({
      configured: await isPinConfigured(),
      persistentStorage: hasPersistentStorage()
    });
  });

  app.post('/api/auth/claim', checkRateLimit, async (req, res) => {
    if (!hasPersistentStorage()) {
      return res.status(503).json({
        error: 'Add Upstash Redis in Vercel -> Storage so your PIN and tiles save for everyone.'
      });
    }
    if (await isPinConfigured()) {
      return res.status(403).json({ error: 'PIN is already configured.' });
    }
    const pin = typeof req.body?.pin === 'string' ? req.body.pin.trim() : '';
    if (!/^[0-9A-Za-z]{4,32}$/.test(pin)) {
      return res.status(400).json({ error: 'PIN must be 4-32 alphanumeric characters.' });
    }
    const salt = crypto.randomBytes(16).toString('hex');
    const hash = hashPin(pin, salt);
    try {
      const created = await claimAuthRecord(salt, hash);
      if (!created) {
        return res.status(403).json({ error: 'PIN is already configured.' });
      }
    } catch {
      return res.status(500).json({ error: 'Failed to save PIN.' });
    }
    attemptBuckets.delete(req.ip || 'global');
    res.json({ token: await issueToken() });
  });

  app.post('/api/auth/verify', checkRateLimit, async (req, res) => {
    if (!hasPersistentStorage()) {
      return res.status(503).json({
        error: 'Add Upstash Redis in Vercel -> Storage so edits save for everyone.'
      });
    }
    if (!(await isPinConfigured())) {
      return res.status(400).json({ error: 'PIN not set yet.', needsSetup: true });
    }
    const pin = typeof req.body?.pin === 'string' ? req.body.pin.trim() : '';
    if (!pin || !(await verifyPin(pin))) {
      return res.status(401).json({ error: 'Incorrect PIN.' });
    }
    attemptBuckets.delete(req.ip || 'global');
    res.json({ token: await issueToken() });
  });

  app.post('/api/tiles', requireEditorAuth, async (req, res) => {
    if (!hasPersistentStorage()) {
      return res.status(503).json({
        error: 'Add Upstash Redis in Vercel -> Storage so edits save for everyone.'
      });
    }
    const validated = validateTilePayload(req.body, false);
    if (validated.error) {
      return res.status(400).json({ error: validated.error });
    }
    const tiles = await readTiles();
    const newTile = {
      id: `tile-${crypto.randomUUID().slice(0, 8)}`,
      name: validated.data.name,
      bio: validated.data.bio,
      url: validated.data.url,
      icon: validated.data.icon,
      iconColor: validated.data.customColor || '#b983ff',
      cssClass: '',
      customColor: validated.data.customColor || '#b983ff',
      badgeIcon: '',
      badgeClass: '',
      badgeColor: '',
      creatorTag: validated.data.creatorTag
    };
    tiles.unshift(newTile);
    await writeTiles(tiles);
    res.status(201).json({ tile: newTile, tiles });
  });

  app.put('/api/tiles/reorder', requireEditorAuth, async (req, res) => {
    if (!hasPersistentStorage()) {
      return res.status(503).json({
        error: 'Add Upstash Redis in Vercel -> Storage so edits save for everyone.'
      });
    }
    const orderedIds = req.body?.orderedIds;
    if (!Array.isArray(orderedIds)) {
      return res.status(400).json({ error: 'orderedIds must be an array.' });
    }
    const tiles = await readTiles();
    if (orderedIds.length !== tiles.length) {
      return res.status(400).json({ error: 'orderedIds must include every tile exactly once.' });
    }
    const tileMap = new Map(tiles.map((t) => [t.id, t]));
    const seen = new Set();
    const reordered = [];
    for (const rawId of orderedIds) {
      if (typeof rawId !== 'string' || seen.has(rawId) || !tileMap.has(rawId)) {
        return res.status(400).json({ error: 'Invalid tile order list.' });
      }
      seen.add(rawId);
      reordered.push(tileMap.get(rawId));
    }
    await writeTiles(reordered);
    res.json({ tiles: reordered });
  });

  app.put('/api/tiles/:id', requireEditorAuth, async (req, res) => {
    if (!hasPersistentStorage()) {
      return res.status(503).json({
        error: 'Add Upstash Redis in Vercel -> Storage so edits save for everyone.'
      });
    }
    const id = String(req.params.id || '');
    const tiles = await readTiles();
    const idx = tiles.findIndex((t) => t.id === id);
    if (idx === -1) {
      return res.status(404).json({ error: 'Tile not found.' });
    }
    const validated = validateTilePayload(req.body, true);
    if (validated.error) {
      return res.status(400).json({ error: validated.error });
    }
    const existing = tiles[idx];
    const updatedColor = validated.data.customColor;
    const updatedTile = {
      ...existing,
      name: validated.data.name,
      bio: validated.data.bio,
      url: validated.data.url,
      icon: validated.data.icon,
      customColor: updatedColor !== null ? updatedColor : existing.customColor,
      iconColor: updatedColor !== null ? updatedColor : existing.iconColor,
      creatorTag: validated.data.creatorTag
    };
    tiles[idx] = updatedTile;
    await writeTiles(tiles);
    res.json({ tile: updatedTile, tiles });
  });

  app.delete('/api/tiles/:id', requireEditorAuth, async (req, res) => {
    if (!hasPersistentStorage()) {
      return res.status(503).json({
        error: 'Add Upstash Redis in Vercel -> Storage so edits save for everyone.'
      });
    }
    const id = String(req.params.id || '');
    const tiles = await readTiles();
    const filtered = tiles.filter((t) => t.id !== id);
    if (filtered.length === tiles.length) {
      return res.status(404).json({ error: 'Tile not found.' });
    }
    await writeTiles(filtered);
    res.json({ tiles: filtered });
  });

  if (serveStatic) {
    app.use(express.static(__dirname));
    app.use((req, res) => {
      res.sendFile(path.join(__dirname, 'index.html'));
    });
  }

  return app;
}
