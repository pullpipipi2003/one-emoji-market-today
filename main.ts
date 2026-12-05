import { mkdirSync, writeFileSync } from 'node:fs';

const ENTRY = '🪤';
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(out + '/entry.txt', ENTRY, 'utf8');
