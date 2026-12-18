import path from 'node:path';
import { execFile, execFileSync } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));

export const ASSETS_DIR = path.resolve(__dirname, '..', 'assets');
export const PENDING_DIR = path.join(ASSETS_DIR, 'meme-pending');
export const MANIFEST_PATH = path.join(ASSETS_DIR, 'manifest.json');
export const SKILL_MD_PATH = path.resolve(__dirname, '..', 'SKILL.md');
export const CLASSIC_INDEX_PATH = path.resolve(__dirname, '..', 'references', 'classic-index.md');

export const EXPECTED_CDN_BASE = 'https://cdn.jsdelivr.net/gh/svtrhub/memefied@main/skills/memefied/assets';
export const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
export const DHASH_RE = /^[0-9a-f]{16}$/;

export const VALID_TIERS = new Set(['classic', 'unhinged']);
export const VALID_MAX_DISPLAY = new Set(['inline-only', 'card']);
export const VALID_FORMAT_TYPES = new Set(['reaction_frame', 'macro_template']);
export const VALID_LANGUAGES = new Set(['textless', 'en', 'id', 'id-en']);
export const VALID_PROFANITY = new Set(['none', 'mild', 'explicit']);
export const VALID_LIFECYCLES = new Set(['evergreen', 'fresh', 'saturated', 'retired']);
export const VALID_LICENSES = new Set(['editorial_noncommercial', 'public_domain', 'self_made', 'cc0', 'cc-by']);

export function getJpegDimensions(buf) {
  if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) {
    throw new Error('Missing JPEG SOI header (0xFF 0xD8)');
  }
  let offset = 2;
  while (offset + 3 < buf.length) {
    if (buf[offset] !== 0xff) {
      offset++;
      continue;
    }
    const marker = buf[offset + 1];
    if (marker === 0x00 || (marker >= 0xd0 && marker <= 0xd9)) {
      offset += 2;
      continue;
    }
    if (marker === 0xff) {
      offset++;
      continue;
    }
    if (offset + 4 > buf.length) break;
    const len = buf.readUInt16BE(offset + 2);
    const isSof =
      (marker >= 0xc0 && marker <= 0xc3) ||
      (marker >= 0xc5 && marker <= 0xc7) ||
      (marker >= 0xc9 && marker <= 0xcb) ||
      (marker >= 0xcd && marker <= 0xcf);
    if (isSof && offset + 9 <= buf.length) {
      return {
        height: buf.readUInt16BE(offset + 5),
        width: buf.readUInt16BE(offset + 7)
      };
    }
    if (len < 2) break;
    offset += 2 + len;
  }
  throw new Error('Could not find JPEG SOF dimension marker');
}

export function buildOptimizeArgs(srcPath, dstPath) {
  return [
    '-y',
    '-v',
    'error',
    '-i',
    srcPath,
    '-vf',
    "scale='min(800,iw)':'min(800,ih)':force_original_aspect_ratio=decrease",
    '-map_metadata',
    '-1',
    '-q:v',
    '4',
    dstPath
  ];
}

export function buildDHashArgs(filePath) {
  return [
    '-v',
    'error',
    '-i',
    filePath,
    '-frames:v',
    '1',
    '-vf',
    'scale=9:8:flags=area,format=gray',
    '-f',
    'rawvideo',
    '-pix_fmt',
    'gray',
    'pipe:1'
  ];
}

export function dhashFromGrayBuffer(buf, label = 'image') {
  if (!Buffer.isBuffer(buf) || buf.length < 72) {
    throw new Error(`Unexpected grayscale frame length (${buf?.length ?? 0}) for ${label}`);
  }
  let hash = 0n;
  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 8; x++) {
      if (buf[y * 9 + x] > buf[y * 9 + x + 1]) {
        hash |= 1n << BigInt(y * 8 + x);
      }
    }
  }
  return hash;
}

export function formatDHash(hash) {
  return hash.toString(16).padStart(16, '0');
}

export function parseDHash(hex) {
  if (typeof hex !== 'string' || !DHASH_RE.test(hex)) return null;
  return BigInt(`0x${hex}`);
}

export function hammingDistance(a, b) {
  let x = a ^ b;
  let dist = 0;
  while (x > 0n) {
    x &= x - 1n;
    dist++;
  }
  return dist;
}

export function computeDHashSync(filePath) {
  const stdout = execFileSync('ffmpeg', buildDHashArgs(filePath), { maxBuffer: 1024 * 1024 });
  return dhashFromGrayBuffer(stdout, path.basename(filePath));
}

export async function computeDHashAsync(filePath) {
  const { stdout } = await execFileAsync('ffmpeg', buildDHashArgs(filePath), {
    encoding: 'buffer',
    maxBuffer: 1024 * 1024
  });
  return dhashFromGrayBuffer(stdout, path.basename(filePath));
}
