import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const tag = process.env.TAG;
if (!tag) {
  console.error('TAG 環境変数が設定されていません');
  process.exit(1);
}

const candidates = ['main.js', 'manifest.json', 'styles.css', 'theme.css'];
const files = candidates.filter((file) => fs.existsSync(file));

if (files.length === 0) {
  console.error('アップロード対象の成果物が見つかりません');
  process.exit(1);
}

console.log('アップロード対象:', files.join(', '));
execFileSync('gh', ['release', 'upload', tag, ...files, '--clobber'], {
  stdio: 'inherit',
});