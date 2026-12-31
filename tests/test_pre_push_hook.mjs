import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import fs from 'node:fs';
import os from 'node:os';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const FINISH_CHECK = path.join(ROOT, 'scripts/finish_check.mjs');
const PRE_PUSH_HOOK = path.join(ROOT, '.githooks/pre-push');

function git(cwd, args) {
  const result = spawnSync('git', args, { cwd, encoding: 'utf8' });
  assert.equal(result.status, 0, `git ${args.join(' ')} failed: ${result.stderr}`);
  return result.stdout.trim();
}

test('pre-push hook blocks a commit with mismatched distribution versions', (t) => {
  const workDir = fs.mkdtempSync(path.join(os.tmpdir(), 'pre-push-version-check-'));
  t.after(() => fs.rmSync(workDir, { recursive: true, force: true }));

  const repoDir = path.join(workDir, 'repo');
  const remoteDir = path.join(workDir, 'remote.git');
  fs.mkdirSync(repoDir);
  git(workDir, ['init', '--bare', '--initial-branch=main', remoteDir]);
  git(repoDir, ['init', '--initial-branch=main']);
  git(repoDir, ['config', 'user.name', 'Version Gate Test']);
  git(repoDir, ['config', 'user.email', 'version-gate@example.invalid']);

  fs.mkdirSync(path.join(repoDir, 'scripts'));
  fs.mkdirSync(path.join(repoDir, '.codex-plugin'));
  fs.mkdirSync(path.join(repoDir, '.githooks'));
  fs.copyFileSync(FINISH_CHECK, path.join(repoDir, 'scripts/finish_check.mjs'));
  if (fs.existsSync(PRE_PUSH_HOOK)) {
    const hook = path.join(repoDir, '.githooks/pre-push');
    fs.copyFileSync(PRE_PUSH_HOOK, hook);
    fs.chmodSync(hook, 0o755);
  }

  fs.writeFileSync(path.join(repoDir, 'package.json'), JSON.stringify({ version: '1.11.6' }));
  fs.writeFileSync(path.join(repoDir, 'antigravity-extension.json'), JSON.stringify({ version: '1.11.6' }));
  fs.writeFileSync(path.join(repoDir, '.codex-plugin/plugin.json'), JSON.stringify({ version: '1.11.6' }));
  fs.writeFileSync(path.join(repoDir, 'initial.txt'), 'initial');
  git(repoDir, ['add', '.']);
  git(repoDir, ['commit', '-m', 'initial version manifests']);
  const baseCommit = git(repoDir, ['rev-parse', 'HEAD']);
  git(repoDir, ['remote', 'add', 'origin', remoteDir]);
  git(repoDir, ['push', '--set-upstream', 'origin', 'main']);

  fs.writeFileSync(path.join(repoDir, 'package.json'), JSON.stringify({ version: '1.12.0' }));
  git(repoDir, ['add', 'package.json']);
  git(repoDir, ['commit', '-m', 'introduce a version mismatch']);
  git(repoDir, ['config', 'core.hooksPath', '.githooks']);

  const push = spawnSync('git', ['push', 'origin', 'main'], { cwd: repoDir, encoding: 'utf8' });
  assert.notEqual(push.status, 0, 'a version-mismatched commit must not be pushed');
  assert.match(`${push.stdout}\n${push.stderr}`, /バージョンが一致しません/);
  assert.equal(git(remoteDir, ['rev-parse', 'refs/heads/main']), baseCommit);
});

test('pre-commit はステージ済みのコア変更と実際の版の上昇を照合する', (t) => {
  // why: 作業ツリーだけの更新やマニフェストの整形で配布版の更新漏れを隠せないようにする。
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'version-index-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  git(dir, ['init']);
  git(dir, ['config', 'user.name', 'Test']);
  git(dir, ['config', 'user.email', 'test@example.invalid']);
  for (const folder of ['.codex-plugin', 'scripts', 'observations']) fs.mkdirSync(path.join(dir, folder));
  fs.copyFileSync(FINISH_CHECK, path.join(dir, 'scripts/finish_check.mjs'));
  const manifests = ['package.json', 'antigravity-extension.json', '.codex-plugin/plugin.json'];
  const setVersion = version => manifests.forEach(file =>
    fs.writeFileSync(path.join(dir, file), JSON.stringify({ version })));
  setVersion('1.0.9');
  git(dir, ['add', '.']);
  git(dir, ['commit', '-m', 'base']);
  git(dir, ['config', 'core.hooksPath', path.join(ROOT, '.githooks')]);
  fs.writeFileSync(path.join(dir, 'observations/test.md'), '変更');
  git(dir, ['add', 'observations']);
  const blocked = () => {
    const result = spawnSync('git', ['commit', '-m', 'invalid'], { cwd: dir, encoding: 'utf8' });
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /バージョン/);
  };
  setVersion('1.0.10');
  blocked();
  for (const version of ['1.0.8', '1.0.9', 'invalid']) {
    setVersion(version);
    for (const file of manifests) fs.appendFileSync(path.join(dir, file), '\n');
    git(dir, ['add', '.']);
    blocked();
  }
  setVersion('1.0.10');
  git(dir, ['add', '.']);
  setVersion('1.0.9');
  git(dir, ['commit', '-m', 'valid']);
});
