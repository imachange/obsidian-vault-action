import fs from 'node:fs';

const tag = process.env.TAG;
if (!tag) {
  console.error('TAG 環境変数が設定されていません');
  process.exit(1);
}

const version = tag.replace(/^v/, '');
const manifest = JSON.parse(fs.readFileSync('manifest.json', 'utf8'));
const versions = JSON.parse(fs.readFileSync('versions.json', 'utf8'));

if (manifest.version !== version) {
  console.error(
    `manifest.json の version (${manifest.version}) とタグ (${tag} -> ${version}) が一致しません`
  );
  process.exit(1);
}

if (!Object.prototype.hasOwnProperty.call(versions, version)) {
  console.error(`versions.json に ${version} がありません`);
  process.exit(1);
}

console.log(`バージョン整合性OK: ${version}`);