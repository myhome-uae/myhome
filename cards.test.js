import test from 'node:test';import assert from 'node:assert/strict';import {extract,duplicates,vcf,qrFields} from './src/cards.js';
test('English card',()=>assert.equal(extract('Company: ABC Ltd\nMobile: +86 13812345678\nEmail: a@abc.com').email,'a@abc.com'));
test('Chinese card',()=>assert.equal(extract('佛山有限公司\n联系人：王明\n手機：13812345678').contact,'王明'));
test('Arabic card',()=>assert.equal(extract('الشركة: النور\nالاسم: أحمد').name,'النور'));
test('duplicate China phone',()=>assert.equal(duplicates([{mobile:'+86 138 1234 5678'}],{id:'new',mobile:'13812345678'}).length,1));
test('duplicate email',()=>assert.equal(duplicates([{email:'A@B.COM'}],{id:'new',email:'a@b.com'}).length,1));
test('vcard escapes newline',()=>assert.ok(vcf({name:'A\nB'}).includes('ORG:A\\nB')));
test('QR vcard parse',()=>assert.equal(qrFields('BEGIN:VCARD\nFN:Li\nTEL;TYPE=CELL:12345678\nEND:VCARD').mobile,'12345678'));
