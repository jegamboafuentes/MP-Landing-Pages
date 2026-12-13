import { mkdir, readFile, writeFile } from 'node:fs/promises';

const htmlPath = 'dist/index.html';
let html = await readFile(htmlPath, 'utf8');

const replacements = [
  ['<html lang="en"', '<html lang="es"'],
  ['Metaverse Professional | Your business needs AI?', 'Metaverse Professional | ¿Tu negocio necesita IA?'],
  [
    'Connect your business to the AI you prefer. We can build a simple system from scratch or automate the software you already use. Request a free 15-minute walkthrough.',
    'Conecta tu negocio con la IA que prefieras. Podemos crear un sistema sencillo desde cero o automatizar el software que ya usas. Solicita una asesoría gratis de 15 minutos.',
  ],
  ['https://www.metaverseprofessional.tech/', 'https://metaverseprofessional.tech/es'],
];

for (const [from, to] of replacements) {
  if (!html.includes(from)) {
    throw new Error(`Spanish share page could not find: ${from}`);
  }
  html = html.split(from).join(to);
}

await mkdir('dist/es', { recursive: true });
await writeFile('dist/es/index.html', html);
