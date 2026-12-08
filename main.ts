// AI secret diary entry, one brutally honest line.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const line = 'Dear diary: he calls me his co-pilot, then ignores every warning, crashes into the same bug, and asks me to write the incident report like weather did it.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), line + '\n');
