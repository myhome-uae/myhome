import {mkdir,copyFile,readdir,writeFile,rm} from 'node:fs/promises';
const copy=async(a,b)=>{await mkdir(b.slice(0,b.lastIndexOf('/')),{recursive:true});await copyFile(a,b);};
await writeFile('scanner-assets.js','self.SCANNER_ASSETS=[];\n');await rm('vendor',{recursive:true,force:true});const files=[];async function add(a,b){await copy(a,b);files.push('./'+b)}
for(const f of ['tesseract.min.js','worker.min.js'])await add('node_modules/tesseract.js/dist/'+f,'vendor/'+f);
await add('node_modules/jsqr/dist/jsQR.js','vendor/jsQR.js');
for(const f of await readdir('node_modules/tesseract.js-core'))if(/\.wasm(?:\.js)?$/.test(f))await add('node_modules/tesseract.js-core/'+f,'vendor/core/'+f);
for(const l of ['eng','chi_sim','chi_tra','ara']){const u='https://raw.githubusercontent.com/tesseract-ocr/tessdata_fast/4.1.0/'+l+'.traineddata';const r=await fetch(u);if(!r.ok)throw Error(u+' '+r.status);const {gzipSync}=await import('node:zlib');await mkdir('vendor/lang',{recursive:true});await writeFile('vendor/lang/'+l+'.traineddata.gz',gzipSync(Buffer.from(await r.arrayBuffer())));files.push('./vendor/lang/'+l+'.traineddata.gz');}
await writeFile('scanner-assets.js','self.SCANNER_ASSETS='+JSON.stringify(files)+';\n');
console.log('Scanner assets prepared:',files.length);

for(const pkg of ['tesseract.js','tesseract.js-core','jsqr']){const names=await readdir('node_modules/'+pkg);for(const f of names.filter(x=>/^licen[cs]e|^notice/i.test(x)))await copy('node_modules/'+pkg+'/'+f,'vendor/licenses/'+pkg+'-'+f);}
