import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

const read=path=>readFile(new URL(path,import.meta.url),'utf8');

test('Android 0.9.56 build and direct-download page agree',async()=>{
 const [pkg,manifest,build,prepare,download]=await Promise.all([
  read('../package.json'),read('../android/AndroidManifest.xml'),read('../scripts/build-android.ps1'),read('../scripts/prepare-site.mjs'),read('../docs/download.html'),
 ]);
 const metadata=JSON.parse(pkg);
 assert.equal(metadata.version,'0.9.58');
 assert.equal(metadata.apkVersion,'0.9.56');
 assert.match(manifest,/android:versionCode="75"/);
 assert.match(manifest,/android:versionName="0\.9\.56"/);
 assert.match(build,/BarTheGates-0\.9\.56\.apk/g);
 assert.doesNotMatch(build,/BarTheGates-0\.9\.55\.apk/);
 assert.match(prepare,/BarTheGates-0\.9\.56\.apk/g);
 assert.doesNotMatch(prepare,/BarTheGates-0\.9\.54\.apk/);
 assert.match(download,/Version 0\.9\.56/);
 assert.match(download,/href="\/downloads\/BarTheGates\.apk"[^>]*><img src="\/assets\/android-download-qr\.png"/);
});
