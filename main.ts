import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
const file = readdirSync('/input')[0];
writeFileSync('/output/' + file.slice(0, -3) + '.out', readFileSync('/input/' + file).map(c => (c | 32) > 96 && (c | 32) < 123 ? c ^ 32 : c));
