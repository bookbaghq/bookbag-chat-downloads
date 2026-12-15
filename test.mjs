import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtemp, readdir, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { selectInstaller, saveVerified } from './release.mjs';

const bytes = Buffer.from('mock');
const digest = 'sha256:'+createHash('sha256').update(bytes).digest('hex');
const release = (version,os)=>({tag_name:'v'+version, assets:['arm64','x64'].map(arch=>({state:'uploaded',name:os==='win32'?'Bookbag-Chat-Setup-'+version+'-'+arch+'.exe':'Bookbag-Chat-'+version+'-'+arch+'.dmg',digest,size:bytes.length}))});
const releases=[{...release('0.1.4','darwin'),prerelease:true},release('0.1.3','win32'),release('0.1.2','darwin')];
test('resolves stable versions separately for each platform and architecture',()=>{
  for(const arch of ['x64','arm64']){
    assert.equal(selectInstaller(releases,'win32',arch).name,'Bookbag-Chat-Setup-0.1.3-'+arch+'.exe');
    assert.equal(selectInstaller(releases,'darwin',arch).name,'Bookbag-Chat-0.1.2-'+arch+'.dmg');
  }
  assert.throws(()=>selectInstaller(releases,'linux','x64'));
  assert.throws(()=>selectInstaller(releases,'darwin','arm'));
});
test('rejects bad checksums and paths, removes partials, and preserves existing downloads',async t=>{
  const dir=await mkdtemp(join(tmpdir(),'chat-test-'));
  t.after(()=>rm(dir,{recursive:true,force:true}));
  const file=selectInstaller(releases,'darwin','arm64');
  await assert.rejects(saveVerified(file,[Buffer.from('bad!')],dir),/verification/);
  await assert.rejects(saveVerified({...file,name:'../test'},[bytes],dir),/name/);
  assert.deepEqual(await readdir(dir),[]);
  assert.equal(await saveVerified(file,[bytes],dir),join(dir,file.name));
  await assert.rejects(saveVerified(file,[bytes],dir),{code:'EEXIST'});
});
