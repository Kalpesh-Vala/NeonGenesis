import { execFileSync } from 'node:child_process';
const bin = process.env.ESBUILD_BINARY_PATH;
const args = ['src/main.js', '--bundle', '--outfile=game.js'];
if (bin) execFileSync(bin, args, {
  stdio: 'inherit'
});else execFileSync(process.execPath, [process.env.npm_execpath, 'exec', '--yes', '--', 'esbuild@0.27.7', ...args], {
  stdio: 'inherit'
});
await import('./pack.js');
