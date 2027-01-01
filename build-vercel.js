import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';

const arena = process.env.ARENA_URL ? new URL(process.env.ARENA_URL) : null;
if (arena && (arena.protocol !== 'wss:' || arena.pathname !== '/arena' ||
    arena.username || arena.password || arena.search || arena.hash)) {
  throw new Error('Set ARENA_URL to wss://your-server.example/arena');
}

await mkdir('dist', { recursive: true });
for (const file of ['src', 'assets', 'style.css']) {
  await cp(file, 'dist/' + file, { recursive: true });
}
const html = await readFile('index.html', 'utf8');
const page = html
  .replace('</head>', '<meta name="arena-url" content="' + (arena?.href || '') + '">\n</head>')
  .replace('<script src="game.js"></script>', '<script type="module" src="src/main.js"></script>');
await writeFile('dist/index.html', page);
