import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

// This is a publication allowlist, not an automatic redactor of private text.
function requireCondition(ok, location) {
  if (!ok) throw new Error(`Invalid public update at ${location}`);
}
function keys(value, expected, location) {
  requireCondition(value !== null && typeof value === 'object' && !Array.isArray(value), location);
  requireCondition(Object.keys(value).sort().join(',') === [...expected].sort().join(','), location);
}
function text(value, location) {
  requireCondition(typeof value === 'string' && value.length > 0 && value.length <= 400 && value.trim() === value, location);
  // Reject markup, links, addresses, paths, identifiers and common credential forms.
  // Human review is still required for personal data and confidential prose.
  const blocked = /[<>\[\]{}\\/`@\r\n\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2060-\u206f]|(?:https?|ssh|file):|\b(?:[a-z0-9-]+\.)+(?:com|org|net|io|dev|app|edu|ca|cn)\b|\b(?:\d{1,3}\.){3}\d{1,3}\b|\b[0-9a-f]{7,}\b|\b[A-Z][A-Z0-9]*_[A-Z0-9_]+\b|(?:gh[pousr]_|github_pat_|sk-|sb_secret_|AKIA|-----BEGIN)|(?:supabase|postgres|service.role|api.key|access.token|refresh.token)/i;
  // Also reject underscore-separated identifiers, including environment names.
  requireCondition(!blocked.test(value), location);
  return value;
}
function localized(value, location) {
  keys(value, ['zh', 'en'], location);
  return { zh: text(value.zh, `${location}.zh`), en: text(value.en, `${location}.en`) };
}
export function validate(input) {
  keys(input, ['schemaVersion', 'releases'], 'root');
  requireCondition(input.schemaVersion === 1, 'schemaVersion');
  requireCondition(Array.isArray(input.releases) && input.releases.length > 0 && input.releases.length <= 500, 'releases');
  const seen = new Set();
  let previousDate = '9999-12-31';
  const releases = input.releases.map((release, i) => {
    const at = `releases[${i}]`;
    keys(release, ['version', 'date', 'title', 'changes'], at);
    requireCondition(typeof release.version === 'string' && /^\d+\.\d+\.\d+(?:-[a-z]+\d*)?$/.test(release.version) && release.version.length < 60 && !seen.has(release.version), `${at}.version`);
    seen.add(release.version);
    requireCondition(typeof release.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(release.date) && Number.isFinite(Date.parse(release.date)) && new Date(release.date).toISOString().slice(0, 10) === release.date && release.date <= previousDate, `${at}.date`);
    previousDate = release.date;
    requireCondition(Array.isArray(release.changes) && release.changes.length > 0 && release.changes.length <= 30, `${at}.changes`);
    return { version: release.version, date: release.date, title: localized(release.title, `${at}.title`), changes: release.changes.map((change, j) => localized(change, `${at}.changes[${j}]`)) };
  });
  return { schemaVersion: 1, releases };
}
const escapeMarkdown = (value) => value.replace(/([*_~|#!])/g, '\\$1');
const REPO = 'https://github.com/Dos7t3r/RUFREE-UPDATEs/releases';
// Same address as APP_STORE_URL in lib/official-site.ts.
const APP_STORE = 'https://apps.apple.com/app/rufree/id6834476736';
const HISTORY = 5;

const compare = (a, b) => b.version.localeCompare(a.version, 'en', { numeric: true });
// Published "<prefix>-v<version>" releases, newest version first.
function published(releases, prefix) {
  const tag = new RegExp(`^${prefix}-v(\\d+(?:\\.\\d+){0,3})$`);
  return releases.filter((item) => !item.draft && tag.test(item.tag_name))
    .map((item) => ({ ...item, version: tag.exec(item.tag_name)[1] })).sort(compare);
}
function installer(release, pattern) {
  const asset = release?.assets?.find((item) => pattern.test(item.name) && item.browser_download_url?.startsWith(`${REPO}/download/${release.tag_name}/`));
  return asset ? { version: release.version, url: asset.browser_download_url } : null;
}
// Release descriptions were written for the release page: drop the updater's and checksum lines,
// and keep their headings and HTML from breaking the structure of this page.
function notes(body) {
  return String(body ?? '').replace(/\r\n?/g, '\n')
    // A checksum heading with its fenced block.
    .replace(/^[ \t]*(?:#{1,6}[ \t]*|\*\*)?SHA-?256(?:\*\*)?[ \t]*[:：]?[ \t]*\n+```[\s\S]*?```/gim, '').split('\n')
    .filter((line) => !/^\s*(?:build|minimum[-_ ]build|minimum-version|sha-?256)\b[^:：]{0,60}[:：]/i.test(line) && !/^\s*`?[0-9a-f]{64}\b/i.test(line))
    .map((line) => line.replace(/^\s{0,3}#{1,6}\s+(.*)$/, '**$1**').replace(/<(?=[!/a-z])/gi, '&lt;'))
    .join('\n').replace(/\n{3,}/g, '\n\n').trim() || '（这一版没有填写说明）';
}
function clientSections(releases) {
  requireCondition(Array.isArray(releases), 'client releases');
  const platforms = [
    { name: 'Android', list: published(releases, 'android'), file: /\.apk$/i },
    { name: 'Mac', list: published(releases, 'macos'), file: /\.dmg$/i },
    { name: 'Windows', list: published(releases, 'windows'), file: /^RUFREE-Setup-.*\.exe$/i },
  ];
  // The universal Mac installer is preferred, but only once it has caught up with the app itself.
  const universal = published(releases, 'macos-installer')[0];
  const buttons = platforms.map((platform) => {
    const latest = platform.list[0];
    const found = (platform.name === 'Mac' && universal?.version === latest?.version ? installer(universal, platform.file) : null)
      ?? installer(latest, platform.file);
    // An incomplete release list must not replace a working page with one that lacks a button.
    requireCondition(found, `client releases.${platform.name}`);
    return `| **${platform.name}** | ${found.version} | **[⬇️ 点击下载 Download](${found.url})** |`;
  });
  const lines = ['## 📲 下载 · Download', '', '| 设备 Device | 版本 Version | 下载 |', '| --- | --- | --- |', ...buttons,
    `| **iPhone / iPad** | App Store | **[⬇️ 前往 App Store](${APP_STORE})** |`, '',
    '> 直接点上面表格里的链接即可。**不要**点页面上方绿色的 Code → Download ZIP，那里面没有 App。',
    '> 中国大陆区 App Store 暂未上架，可使用[网页版](https://web.rufree.app)。', '',
    '## 🆕 客户端最新更新', ''];
  for (const { name, list } of platforms) {
    const [latest, ...older] = list;
    lines.push(`### ${name} ${latest.version} · ${String(latest.published_at).slice(0, 10)}`, '', notes(latest.body), '');
    if (!older.length) continue;
    lines.push('<details>', `<summary>${name} 历史版本</summary>`, '');
    for (const release of older.slice(0, HISTORY)) lines.push(`#### ${release.version} · ${String(release.published_at).slice(0, 10)}`, '', notes(release.body), '');
    lines.push(`[查看全部版本](${REPO})`, '', '</details>', '');
  }
  return lines;
}
// The school-connect code is public (docs/architecture/school-connect.md): say so where users look for updates.
function openSource() {
  return ['## 🔓 学校连接的代码已公开 · School connect is open source', '',
    '「连接学校」（浏览器插件和 Android 里的同名功能）读什么、传到哪里，代码都是公开的，你可以自己检查：[RUFREE-Connector](https://github.com/Dos7t3r/RUFREE-Connector) · [怎么验证](https://docs.rufree.app/verify/)。', '',
    'The code of the "connect school" feature (the browser extension and the Android part) is public, so you can check what it reads and what it sends: [RUFREE-Connector](https://github.com/Dos7t3r/RUFREE-Connector) · [how to check](https://docs.rufree.app/verify/).', ''];
}
export function render(input, clientReleases) {
  const data = validate(input);
  const lines = ['# RUFREE 更新动态 · Updates', '', 'RUFREE 面向用户的公开版本说明。', '', 'Public, user-facing release notes for RUFREE.', '', '仅展示已审核的公开更新；不代表线上部署状态。', '', 'Reviewed public updates only; this is not a live deployment status.', '', ...(clientReleases === undefined ? [] : [...clientSections(clientReleases), ...openSource()]), '## 🗒️ 整体更新日志 · Changelog', '', '更新日志版本 · Changelog version: **' + data.releases[0].version + '**', '', '机器可读记录 · Machine-readable feed: [updates.json](updates.json)', ''];
  for (const release of data.releases) {
    lines.push(`### ${release.version} · ${release.date}`, '', `#### ${escapeMarkdown(release.title.zh)}`, '');
    for (const change of release.changes) lines.push(`- ${escapeMarkdown(change.zh)}`);
    lines.push('', `#### ${escapeMarkdown(release.title.en)}`, '');
    for (const change of release.changes) lines.push(`- ${escapeMarkdown(change.en)}`);
    lines.push('');
  }
  return { 'README.md': lines.join('\n'), 'updates.json': JSON.stringify(data, null, 2) + '\n' };
}
export function generate(inputPath, outputPath, releasesPath) {
  // Fully validate before writing anything; never read commits, env files or source notes.
  const source = readFileSync(inputPath, 'utf8');
  let input;
  try { input = JSON.parse(source); }
  catch { throw new Error('Invalid public updates JSON'); }
  const files = render(input, releasesPath && JSON.parse(readFileSync(releasesPath, 'utf8')));
  mkdirSync(outputPath, { recursive: true });
  for (const [name, content] of Object.entries(files)) writeFileSync(resolve(outputPath, name), content);
}
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  if (process.argv.length !== 4 && process.argv.length !== 5) throw new Error('Usage: node scripts/public-updates.mjs INPUT_JSON OUTPUT_DIRECTORY [CLIENT_RELEASES_JSON]');
  generate(process.argv[2], process.argv[3], process.argv[4]);
}
