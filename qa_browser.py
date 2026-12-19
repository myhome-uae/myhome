from playwright.sync_api import sync_playwright
import subprocess,sys,time, tempfile
from pathlib import Path
server=subprocess.Popen([sys.executable,'-m','http.server','8765','--bind','127.0.0.1'],cwd=Path(__file__).parent,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
try:
 time.sleep(.5)
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']); c=b.new_context(accept_downloads=True,viewport={'width':390,'height':844}); page=c.new_page(); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.goto('http://localhost:8765/');page.wait_for_function("document.querySelectorAll('#nav button').length===16");page.evaluate('navigator.serviceWorker.ready');page.reload();page.wait_for_function('!!navigator.serviceWorker.controller'); print('PASS initial load and service worker control')
  result=page.evaluate('''async()=>{const {openDB,save,snapshot,importBackup}=await import('./src/db.js');const {pack,unpack,plan}=await import('./src/backup.js');const db=await openDB();const a=await save(db,'Suppliers',{name:'<img src=x onerror=alert(1)>'},'qa');const newer=await save(db,'Suppliers',{id:a.id,name:'QA supplier'},'qa',a.revision);let rejected=false;try{await save(db,'Suppliers',{id:a.id,name:'stale'},'qa',a.revision)}catch{rejected=true}if(!rejected)throw Error('stale write');await save(db,'Attachments',{name:'qa.bin',size:4,blob:new Blob([new Uint8Array([0,255,2,3])]),ownerTable:'Suppliers',ownerId:a.id},'qa');const snap=await snapshot(db),packet=await unpack(await pack(snap,'full','capture','qa'));const p=plan(snap,packet,'master');if(p.changes.length||p.conflicts.length)throw Error('roundtrip mismatch');const sig=JSON.stringify([[],[]]);await importBackup(db,packet,'master',sig,{});return [...new Uint8Array(await packet.records.Attachments[0].blob.arrayBuffer())]}''');assert result==[0,255,2,3];print('PASS real IndexedDB, stale edit rejection, binary backup roundtrip and merge transaction')
  page.reload();page.wait_for_function("document.querySelectorAll('#nav button').length===16");page.locator('#lang').click();assert page.locator('html').get_attribute('dir')=='ltr';page.locator('#theme').select_option('dark');assert page.locator('html').get_attribute('data-theme')=='dark';print('PASS language and theme')
  for i in range(16):page.locator('#nav button').nth(i).click();assert page.locator('#content section').count()>0
  print('PASS all 16 module routes')
  page.locator('#nav button').nth(13).click()
  with page.expect_download() as dl:page.get_by_text('Excel (.xlsx)',exact=True).click()
  import openpyxl
  w=openpyxl.load_workbook(dl.value.path());assert len(w.sheetnames)==5;print('PASS downloaded XLSX opens in independent parser')
  c.set_offline(True);page.reload();page.wait_for_function("document.querySelectorAll('#nav button').length===16");page.locator('#nav button').nth(3).click();assert page.get_by_text('QA supplier',exact=True).count()==1;print('PASS offline reload and persisted supplier')
  assert not errors,errors;print('PASS no uncaught page errors');b.close()
finally:server.terminate();server.wait()
