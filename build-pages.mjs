import {readFile,cp,mkdir,rm,access} from 'node:fs/promises';
const manifest=await readFile('scanner-assets.js','utf8');
const assets=JSON.parse(manifest.match(/self\.SCANNER_ASSETS\s*=\s*(\[[\s\S]*?\])/)[1]);
for(const f of ['tesseract.min.js','worker.min.js','jsQR.js','lang/eng.traineddata.gz','lang/chi_sim.traineddata.gz','lang/chi_tra.traineddata.gz','lang/ara.traineddata.gz'])if(!assets.includes('./vendor/'+f))throw Error('Missing scanner asset: '+f);
if(!assets.some(f=>f.endsWith('.wasm')))throw Error('Missing WASM');
for(const f of assets){if(!/^\.\/vendor\/[\w./-]+$/.test(f)||f.includes('..'))throw Error('Invalid asset path');await access(f)}
await rm('dist',{recursive:true,force:true});await mkdir('dist/src',{recursive:true});
for(const f of ['index.html','style.css','manifest.webmanifest','sw.js','scanner-assets.js','icon-192.png','icon-512.png','.nojekyll'])await cp(f,'dist/'+f);
for(const f of ['app','core','db','master','features','backup','finance','xlsx','cards','scanner'])await cp('src/'+f+'.js','dist/src/'+f+'.js',{recursive:true});
await cp('vendor','dist/vendor',{recursive:true});
