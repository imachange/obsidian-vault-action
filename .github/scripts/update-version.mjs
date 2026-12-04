// manifest.json の version / minAppVersion を versions.json に追記する（冪等）
import { readFileSync, writeFileSync, existsSync } from "node:fs";

const manifest = JSON.parse(readFileSync("manifest.json", "utf8"));
const { version, minAppVersion } = manifest;

if (!version || !minAppVersion) {
  console.error("manifest.json に version / minAppVersion が必要です");
  process.exit(1);
}
if (!/^0\.0\.\d+$/.test(version)) {
  console.error(`version は 0.0.z 形式である必要があります: ${version}`);
  process.exit(1);
}

const versions = existsSync("versions.json")
  ? JSON.parse(readFileSync("versions.json", "utf8"))
  : {};
versions[version] = minAppVersion;

writeFileSync("versions.json", JSON.stringify(versions, null, "\t") + "\n");
console.log(`versions.json: ${version} -> ${minAppVersion}`);
