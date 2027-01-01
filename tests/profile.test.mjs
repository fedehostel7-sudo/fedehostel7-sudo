// From this repository run node --test tests/profile.test.mjs. No network or dependencies.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync as read } from 'node:fs';
const file = name => new URL('../'+name,import.meta.url);
const md=read(file('README.md'),'utf8');
const links=Array.from(md.matchAll(/\[([^\]]+)\]\((https:\/\/[^)]+)\)/g),m=>[m[1].replaceAll('*',''),m[2]]);
const domain='fedehostel7-sudo.github.io';
const works=['pleamar/','pleamar/taller.html','la-misma-cocina/'];
test('the presentation is versioned and connects sculpture and poetry',()=>{
    assert.match(read(file('VERSION'),'utf8').trim(),/^\d+\.\d+\.\d+$/);
    for (const word of ['sculptor','escultor','El lugar que me guardaban','La misma cocina','Montepilatus']) assert.ok(md.includes(word));
});
test('five local photographs or illustrations, each with English and Spanish descriptions',()=>{
    const images=Array.from(md.matchAll(/<img src="(img\/[a-z-]+\.jpg)"[^>]* alt="([^"]+)"/g));
    assert.equal(images.length,5);
    for(const [,src,alt] of images){
        assert.equal(read(file(src)).readUInt16BE(0),0xffd8);
        const labels=alt.split(' / ');assert.equal(labels.length,2);assert.ok(labels.every(s=>s.length>35));
    }
    assert.match(md,/Sebastián Bistiancic/);assert.match(md,/Las fotos quedan fuera/);
});
test('unique link labels and the three covers in reading order',()=>{
    assert.equal(links.length,new Set(links.map(([label])=>label)).size);
    assert.deepEqual(Array.from(md.matchAll(/<a href="https:\/\/fedehostel7-sudo\.github\.io\/([^"]+)">/g),m=>m[1]),works);
    const urls=links.map(([,url])=>url);
    for(const site of works) for(const lang of ['en','es','pt']) assert.ok(urls.includes('https://'+domain+'/'+site+'?lang='+lang));
    for(const lang of ['es','en','pt']) assert.ok(urls.includes('https://'+domain+'/pleamar/aula/index.html?lang='+lang));
    for(const project of ['pleamar','taller','la-misma-cocina']) assert.ok(urls.includes('https://github.com/fedehostel7-sudo/'+project));
});

test('photographs keep their shape on a phone',()=>assert.doesNotMatch(md,/<img[^>]*height=/));
