import { createHash } from 'node:crypto';
import { createWriteStream } from 'node:fs';
import { link, mkdtemp, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { pipeline } from 'node:stream/promises';

const repository = 'bookbaghq/bookbag-chat-downloads';
export function selectInstaller(releases, os, arch) {
  if (!['darwin','win32'].includes(os) || !['arm64','x64'].includes(arch)) {
    throw new Error('Use macOS or Windows on x64 or arm64. Web Chat is available at https://chat.bookbag.ai');
  }
  for (const release of releases) {
    if (release.draft || release.prerelease || !/^v\d+\.\d+\.\d+$/.test(release.tag_name)) continue;
    const v = release.tag_name.slice(1);
    const name = os === 'darwin' ? 'Bookbag-Chat-'+v+'-'+arch+'.dmg' : 'Bookbag-Chat-Setup-'+v+'-'+arch+'.exe';
    const asset = release.assets.find(a => a.name === name && a.state === 'uploaded');
    if (!asset) continue;
    if (!/^sha256:[a-f0-9]{64}$/.test(asset.digest)) throw new Error('Release has no SHA-256 digest.');
    const url = 'https://github.com/'+repository+'/releases/download/'+release.tag_name+'/'+name;
    return {name, url, digest:asset.digest, size:asset.size};
  }
  throw new Error('No matching stable release. Check https://bookbag.ai/download');
}

async function request(url) {
  const res = await fetch(url, {signal:AbortSignal.timeout(300000)});
  if (!res.ok) throw new Error('GitHub returned HTTP '+res.status+'. Try https://bookbag.ai/download');
  return res;
}

export async function latestInstaller(os = process.platform, arch = process.arch) {
  const res = await request('https://api.github.com/repos/'+repository+'/releases?per_page=30');
  return selectInstaller(await res.json(), os, arch);
}

// A file only gets its installer name after verification. Never replace an existing download.
export async function saveVerified(asset, body, directory) {
  if (!/^Bookbag-Chat-(Setup-)?\d+\.\d+\.\d+-(x64|arm64)\.(exe|dmg)$/.test(asset.name)) throw new Error('Unexpected file name');
  const tmp = await mkdtemp(join(directory,'.bookbag-chat-'));
  const file = join(tmp,'download');
  try {
    const hash = createHash('sha256');
    let bytes = 0;
    await pipeline(body, async function* (stream) {
      for await (const chunk of stream) {
        bytes += chunk.length;
        if (bytes > asset.size) throw new Error('Unexpected file size');
        hash.update(chunk);
        yield chunk;
      }
    }, createWriteStream(file, {flags:'wx'}));
    if (bytes !== asset.size || 'sha256:'+hash.digest('hex') !== asset.digest) throw new Error('Installer verification failed');
    const output = join(directory,asset.name);
    await link(file,output);
    return output;
  } finally {
    await rm(tmp,{recursive:true,force:true});
  }
}

export async function downloadInstaller(directory = process.cwd()) {
  const asset = await latestInstaller();
  return saveVerified(asset,(await request(asset.url)).body,directory);
}
