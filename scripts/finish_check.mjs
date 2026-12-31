#!/usr/bin/env node

/**
 * finish_check.mjs
 * 完了宣言前にプロジェクトの物理的な不整合をチェックするバリデータ。
 */

import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const staged = process.argv[2] === '--staged';
const baseRef = staged ? 'HEAD' : process.argv[2] || 'origin/main';

/** 通常の3要素の配布版を数値順に比較する。 */
function increased(before, after) {
  const valid = /^(0|[1-9]\d*)[.](0|[1-9]\d*)[.](0|[1-9]\d*)$/;
  if (![before, after].every(v => typeof v === 'string' && valid.test(v))) return false;
  const old = before.split('.').map(BigInt);
  const next = after.split('.').map(BigInt);
  const i = old.findIndex((value, index) => value !== next[index]);
  return i >= 0 && next[i] > old[i];
}

function runGit(args) {
  const result = spawnSync('git', args, { encoding: 'utf8' });
  if (result.status !== 0) {
    console.error(`Git command failed: git ${args.join(' ')}`);
    console.error(result.stderr);
    process.exit(1);
  }
  return result.stdout.trim();
}

console.log(`--- Finish Check (Baseline: ${baseRef}) ---`);

let hasError = false;

// 1. Dirty Check
if (!staged) {
  const status = runGit(['status', '--porcelain']);
  if (status) {
    console.error('❌ FAIL: 未コミットまたは未追跡のファイルがあります。');
    console.error(status);
    hasError = true;
  } else {
    console.log('✅ Git Status: Clean');
  }
}

// 2. Delta Analysis & Version Check
const diff = runGit(['diff', '--no-renames', '--name-only', '-z',
  ...(staged ? ['--cached', baseRef] : [`${baseRef}..HEAD`]), '--']);
const files = diff.split('\0').filter(Boolean);
const versionManifests = ['package.json', 'antigravity-extension.json', '.codex-plugin/plugin.json'];

const coreDirectories = ['skills/', 'observations/', 'scripts/', 'agents/'];
const hasCoreChanges = files.some(f =>
  coreDirectories.some(dir => f.startsWith(dir)) ||
  f === 'AGENTS.md'
);
// 2027年1月1日の告知公開から90日を確保し、次の配布更新で削除を確認する。
const removalDue = Date.parse('2027-04-01T09:00:00+09:00');
if (!staged && Date.now() >= removalDue &&
    (hasCoreChanges || versionManifests.some(file => files.includes(file)))) {
  const remaining = runGit(['ls-tree', '-r', '--name-only', 'HEAD', '--',
    'skills/session-coordination', 'scripts/gpac_sub.mjs']);
  if (remaining) {
    console.error('❌ FAIL: GPAC の削除期限を過ぎています。docs/TODO.md に沿って削除してください。');
    console.error(remaining);
    hasError = true;
  }
}

const manifestVersions = versionManifests.map(manifest => {
  try {
    const content = staged ? runGit(['show', ':' + manifest]) : readFileSync(manifest, 'utf8');
    const version = JSON.parse(content).version;
    if (hasCoreChanges) {
      const previous = JSON.parse(runGit(['show', baseRef + ':' + manifest])).version;
      if (!increased(previous, version)) {
        console.error(`❌ FAIL: コアに変更がありますが、${manifest} のバージョンが更新されていません。（${previous} → ${version}）`);
        hasError = true;
      }
    }
    return [manifest, version];
  } catch (error) {
    console.error(`❌ FAIL: ${manifest} のバージョンを読み取れません: ${error.message}`);
    hasError = true;
    return [manifest, undefined];
  }
});
const distinctVersions = new Set(manifestVersions.map(([, version]) => version));
if (distinctVersions.size !== 1 || distinctVersions.has(undefined)) {
  console.error(`❌ FAIL: 配布マニフェストのバージョンが一致しません: ${manifestVersions.map(([manifest, version]) => `${manifest}=${version ?? '未設定'}`).join(', ')}`);
  hasError = true;
} else {
  console.log(`✅ Version: Synchronized (${manifestVersions[0][1]})`);
}

// 変更ファイルリストの提示（AI へのヒント）
if (files.length > 0) {
  console.log('\n--- セッション内の変更ファイル ---');
  files.forEach(f => console.log(`  ${f}`));
}

if (hasError) {
  process.exit(1);
} else {
  console.log('\n✨ All checks passed.');
  process.exit(0);
}
