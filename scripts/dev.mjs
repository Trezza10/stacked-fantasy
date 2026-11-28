import { spawn, execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, writeFileSync, readFileSync, unlinkSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import net from 'node:net';
import os from 'node:os';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const app = path.join(root, 'apps/gameplay');
const state = path.join(root, '.dev/process.json');
const args = process.argv.slice(2);
const previewIndex = args.indexOf('--preview-host');
const previewHost = previewIndex >= 0 ? args[previewIndex + 1] : '';
if (previewIndex >= 0 && (!previewHost || !/^[a-z0-9][a-z0-9.-]*\.ts\.net$/i.test(previewHost))) throw Error('PreviewHost must be your exact Tailscale DNS hostname, without https:// or a path.');
if (existsSync(state)) {
  const previous = JSON.parse(readFileSync(state, 'utf8'));
  try { process.kill(previous.pid, 0); throw Error('Development environment already running. Use dev-status.ps1 or dev-stop.ps1.'); }
  catch (error) { if (error.code !== 'ESRCH') throw error; }
}
async function requirePort(port) {
  await new Promise((resolve, reject) => {
    const server = net.createServer();
    server.once('error', () => reject(Error(`Port ${port} is occupied; stop its owner or change the development configuration.`)));
    server.listen(port, '127.0.0.1', () => server.close(resolve));
  });
}
for (const port of [4200, 5100, 5101, 5102]) await requirePort(port);
mkdirSync(path.dirname(state), { recursive: true });
writeFileSync(state, JSON.stringify({pid:process.pid, root, startedAt:new Date().toISOString(), previewHost}, null, 2));
const children = [];
let stopping = false;
function cleanup() {
  if (stopping) return;
  stopping = true;
  for (const child of children) {
    try {
      if (process.platform === 'win32') execFileSync('taskkill', ['/pid', String(child.pid), '/T', '/F'], {stdio:'ignore', windowsHide:true});
      else child.kill('SIGTERM');
    } catch { /* A child may have already exited. */ }
  }
  try { unlinkSync(state); } catch { /* Already cleaned. */ }
  const pgCtl = path.join(root, '.tools/postgres/pgsql/bin/pg_ctl.exe');
  if (existsSync(pgCtl)) {
    try { execFileSync(pgCtl, ['stop', '-D', path.join(root,'.dev/postgres/data'), '-m','fast','-w'], {stdio:'ignore', windowsHide:true}); } catch { /* May already be stopped. */ }
  }
}
process.on('SIGINT', () => {cleanup(); process.exit(0)});
process.on('SIGTERM', () => {cleanup(); process.exit(0)});
process.on('exit', cleanup);
function start(label, executable, commandArgs, cwd = root, extraEnv = {}) {
  const child = spawn(executable, commandArgs, {cwd, env:{...process.env, ...extraEnv}, windowsHide:true, stdio:['ignore','pipe','pipe']});
  children.push(child);
  child.stdout.on('data', data => process.stdout.write(`[${label}] ${data}`));
  child.stderr.on('data', data => process.stderr.write(`[${label}] ${data}`));
  child.on('error', error => {console.error(`${label}: ${error.message}`); cleanup(); process.exit(1)});
  child.on('exit', code => {if (!stopping) {console.error(`${label} stopped (${code}). Shutting down the owned development processes.`); cleanup(); process.exit(1)}});
}
const dotnet = process.env.STACKED_DOTNET || (process.platform === 'win32' ? path.join(root,'.tools/dotnet/dotnet.exe') : 'dotnet');
const aspireEnv = {
  DOTNET_ROOT: path.dirname(dotnet),
  PATH: `${path.dirname(dotnet)}${path.delimiter}${path.dirname(process.execPath)}${path.delimiter}${process.env.PATH}`,
  NodePath: process.execPath,
  DotnetPath: dotnet,
  PreviewHost: previewHost,
  Lan: String(args.includes('--lan')),
  ASPIRE_ALLOW_UNSECURED_TRANSPORT: 'true',
};
start('aspire', dotnet, ['run', '--no-build', '--no-launch-profile', '--project', path.join(root,'backend/AppHost')], root, aspireEnv);
async function waitFor(url) {
  for (let attempt=0; attempt<360; attempt++) {
    try {const response=await fetch(url,{signal:AbortSignal.timeout(1500)}); if(response.ok) return;} catch {}
    await new Promise(resolve=>setTimeout(resolve,500));
  }
  throw Error(`Timed out waiting for ${url}`);
}
try {
  await waitFor('http://127.0.0.1:4200/api/ui/status');
  console.log('\nSTACKED FANTASY READY: http://localhost:4200\nKeep this terminal open. Ctrl+C stops only this development stack.');
  if (args.includes('--lan')) {
    for (const addresses of Object.values(os.networkInterfaces())) for (const address of addresses || []) if(address.family === 'IPv4' && !address.internal) console.log(`Same-Wi-Fi candidate: http://${address.address}:4200`);
  }
  if (previewHost) console.log(`Private phone URL (after Tailscale Serve setup): https://${previewHost}`);
} catch(error) { console.error(error.message); cleanup(); process.exit(1); }
