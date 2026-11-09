import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const briefScript = path.resolve('skills/subagent-driven-development/scripts/task-brief');
const startScript = path.resolve('skills/executing-plans/scripts/task-start');

test('派生番号を含む日本語タスクを抽出し次の番号で停止する', () => {
  // why: タスク番号の接頭辞が同じ別タスクの混入を防ぐ。
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'brief-id-'));
  try {
    const plan = path.join(dir, 'plan.md');
    const out = path.join(dir, 'brief.md');
    fs.writeFileSync(plan, '### タスク 6: 親\n#### タスク 6b: 子\n子の内容\n### Task 7: 次\n次の内容\n');
    const result = spawnSync('bash', [briefScript, plan, '6', out], { encoding: 'utf8' });
    assert.equal(result.status, 0, result.stderr);
    assert.equal(fs.readFileSync(out, 'utf8'), '### タスク 6: 親\n#### タスク 6b: 子\n子の内容\n');
    const child = spawnSync('bash', [briefScript, plan, '6b', out], { encoding: 'utf8' });
    assert.equal(child.status, 0, child.stderr);
    assert.equal(fs.readFileSync(out, 'utf8'), '#### タスク 6b: 子\n子の内容\n');
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

test('未閉鎖フェンスが次のタスクを隠す場合は不完全な成果物を残さない', () => {
  // why: 複数タスクを単一の要件として誤って渡さない。
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'brief-fence-'));
  try {
    const plan = path.join(dir, 'plan.md');
    const out = path.join(dir, 'brief.md');
    fs.writeFileSync(plan, '### タスク 1: 対象\n```text\n### タスク 2: 次\n');
    fs.writeFileSync(out, '既存の内容\n');
    fs.chmodSync(out, 0o640);
    const result = spawnSync('bash', [briefScript, plan, '1', out], { encoding: 'utf8' });
    assert.equal(result.status, 4, result.stderr);
    assert.equal(fs.readFileSync(out, 'utf8'), '既存の内容\n');
    const missing = spawnSync('bash', [briefScript, plan, '9', out], { encoding: 'utf8' });
    assert.equal(missing.status, 3);
    assert.equal(fs.readFileSync(out, 'utf8'), '既存の内容\n');
    fs.writeFileSync(plan, '### タスク 1: 対象\n本文\n');
    const success = spawnSync('bash', [briefScript, plan, '1', out], { encoding: 'utf8' });
    assert.equal(success.status, 0, success.stderr);
    assert.equal(fs.statSync(out).mode & 0o777, 0o640);
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

for (const [first, next] of [['タスク', 'Task'], ['Task', 'タスク'], ['タスク', 'タスク'], ['Task', 'Task']]) {
  test(`${first} の本文を抽出し、次の ${next} 見出しで停止する`, () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'task-brief-'));
    try {
      const plan = path.join(dir, 'plan.md');
      const out = path.join(dir, 'brief.md');
      const expected = `### ${first} 1: 対象\n本文\n#### 手順\n詳細\n\x60\x60\x60text\n### ${next} 2: コード内\n\x60\x60\x60\n`;
      fs.writeFileSync(plan, `# 計画\n### ${next} 10: 別番号\n対象外\n${expected}## ${next} 2: 次\n次の本文\n`);
      const result = spawnSync('bash', [briefScript, plan, '1', out], { encoding: 'utf8' });
      assert.equal(result.status, 0, result.stderr);
      assert.equal(fs.readFileSync(out, 'utf8'), expected);
      const missing = spawnSync('bash', [briefScript, plan, '9', out], { encoding: 'utf8' });
      assert.equal(missing.status, 3);
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });
}

test('task-start が日本語計画から本文と現在のコミットを返す', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'task-start-'));
  try {
    const git = (...args) => {
      const result = spawnSync('git', args, { cwd: dir, encoding: 'utf8' });
      assert.equal(result.status, 0, result.stderr);
      return result.stdout.trim();
    };
    git('init', '-q');
    git('-c', 'user.name=Test', '-c', 'user.email=test@example.com', '-c', 'commit.gpgsign=false', 'commit', '--allow-empty', '-qm', 'fixture');
    fs.writeFileSync(path.join(dir, 'plan.md'), '### タスク 1: 対象\n本文\n');
    const result = spawnSync('bash', [startScript, 'plan.md', '1'], { cwd: dir, encoding: 'utf8' });
    assert.equal(result.status, 0, result.stderr);
    const brief = path.join(fs.realpathSync(dir), '.superpowers/sdd/plan/task-1-brief.md');
    assert.equal(result.stdout, `brief: ${brief}\nbase: ${git('rev-parse', 'HEAD')}\n`);
    assert.equal(fs.readFileSync(brief, 'utf8'), '### タスク 1: 対象\n本文\n');
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
