// Rebuilds the resume picture shown in the dialog from public/resume.pdf. macOS only (uses sips).
import { execFileSync } from 'node:child_process';
import { renameSync } from 'node:fs';
import sharp from 'sharp';

const out = 'src/assets/images/resume.png';
execFileSync('sips', ['-s', 'format', 'png', '-Z', '2200', 'public/resume.pdf', '--out', out]);
await sharp(out).flatten({ background: '#fff' }).png({ palette: true }).toFile(`${out}.tmp`);
renameSync(`${out}.tmp`, out);
