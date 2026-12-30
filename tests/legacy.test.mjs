import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { createHash } from 'node:crypto';
import { projects, filterProjects } from '../src/data/projects.ts';
import { githubProfiles } from '../src/data/github-profiles.ts';
import { prepareContactDraft } from '../src/lib/contact-draft.ts';

test('catalogue IDs, images, account counts and filters use actual data', () => {
  assert.equal(new Set(projects.map(p => p.id)).size, projects.length);
  assert.equal(githubProfiles.length, new Set(githubProfiles.map(p => p.username.toLowerCase())).size);
  assert.deepEqual(filterProjects('All', '   '), projects);
  for (const p of projects) {
    if (p.image) assert.ok(existsSync('public' + p.image), p.image);
    assert.ok(filterProjects(p.category, p.title).some(x => x.id === p.id), p.title);
  }
  assert.ok(filterProjects('data', 'NEPSE python').length > 0);
  assert.ok(filterProjects('data', 'NEPSE python').every(p => p.category === 'data'));
  assert.deepEqual(filterProjects('All', 'unfindable-token-12345'), []);
});
test('draft encodes delimiters, unicode, CR/LF and leaves body intact', () => {
  const draft = prepareContactDraft('example@example.com', {name:' Test ',email:'u@example.com',subject:'A & B\r\nC?',message:'नमस्ते\n&bcc=bad@example.com'});
  const [recipient, query] = draft.url.split('?');
  const params = new URLSearchParams(query);
  assert.equal(recipient, 'mailto:example@example.com');
  assert.deepEqual([...params.keys()], ['subject', 'body']);
  assert.equal(params.get('subject'), 'A & B C?');
  assert.ok(params.get('body').includes('नमस्ते\n&bcc=bad@example.com'));
  assert.ok(draft.text.includes('Subject: A & B C?'));
});
test('draft rejects blank fields and malformed address; subject is optional', () => {
  const valid = {name:'A',email:'u@example.com',subject:' ',message:'Hi'};
  for (const data of [{...valid,name:' '},{...valid,message:' '},{...valid,email:'not-email'}]) assert.equal(prepareContactDraft('example@example.com',data), null);
  assert.equal(new URLSearchParams(prepareContactDraft('example@example.com',valid).url.split('?')[1]).get('subject'),'Portfolio Contact');
});
const guard = readFileSync('src/components/system/RotationGuard.tsx', 'utf8');
const guardSha = createHash('sha1').update(`blob ${Buffer.byteLength(guard)}\0`).update(guard).digest('hex');
const script = guard.match(/const SCRIPT = `([\s\S]*?)`;/)[1].replace(/\\\\/g, '\\');
const order = [...script.matchAll(/"https:\/\/([^"]+)"/g)].map(match => 'https://' + match[1]);
function run(origin, path='/', search='', hash='', stored=null, userAgent='Mozilla/5.0') {
  let redirect, replaced, value=stored;
  runInNewContext(script, {
    location:{origin,hostname:new URL(origin).hostname,pathname:path,search,hash,replace(url){redirect=url;}},
    navigator:{userAgent}, URLSearchParams,
    sessionStorage:{getItem(){return value;},setItem(_,v){value=v;}},
    history:{state:null,replaceState(_state,_title,url){replaced=url;}}
  });
  return {redirect,replaced,value};
}
test('rotation script is byte-identical to the deployed Nature-first version and excludes Glass', () => {
  assert.equal(guardSha, '1c157873a5db5a1d0e2d42b09c1593e7c3e00c65');
  assert.equal(order.length,7);
  assert.deepEqual(order, ['nature','nocturne','workbench','legacy','swarm','postcard',''].map(sub=>'https://'+(sub ? sub+'.' : '')+'jagdishsah.com.np'));
  assert.ok(!order.some(x => x.includes('glass')));
});
test('all seven refresh handoffs preserve referral and hash; receiving origin consumes token', () => {
  for (const [i, origin] of order.entries()) {
    const result=run(origin,'/','?utm_source=review','#section',String(i+1));
    const target=new URL(result.redirect);
    assert.equal(target.origin,order[(i+1)%7]);
    assert.equal(target.searchParams.get('utm_source'),'review');
    assert.equal(target.hash,'#section');
    const receiving=run(target.origin,'/',target.search,target.hash);
    assert.equal(receiving.redirect,undefined);
    assert.equal(receiving.replaced,'/?utm_source=review#section');
  }
});
test('direct visit, mobile zero token, crawler and inner routes remain unchanged', () => {
  const legacy=order[3];
  const first=run(legacy);
  assert.equal(first.redirect,undefined);
  assert.equal(first.value,'4');
  assert.equal(run(legacy,'/','','',first.value).redirect,order[4]+'/?r=5');
  assert.equal(run(order[4],'/','?preview=1','','5').redirect,undefined);
  assert.equal(run(legacy,'/','?r=7').value,'4');
  assert.equal(run('https://glass.jagdishsah.com.np','/','','','2').redirect,undefined);
  assert.equal(run('http://localhost:3000','/','','','2').redirect,undefined);
  assert.equal(run(legacy,'/','?r=0&ref=test','#top').replaced,'/?ref=test#top');
  assert.equal(run(legacy,'/portfolio','?r=1','#p','7').redirect,undefined);
  assert.equal(run(legacy,'/','','','7','Googlebot').redirect,undefined);
});
test('canonical alternate-design SEO policy is maintained', () => {
  const root=readFileSync('src/app/layout.tsx','utf8');
  assert.match(root,/robots:\s*\{\s*index:\s*false,\s*follow:\s*true/);
  assert.match(root,/canonical: 'https:\/\/jagdishsah\.com\.np\/'/);
  for (const [route,canonical] of Object.entries({about:'about',portfolio:'projects',github:'spaces',cv:'cv',contact:'contact'})) {
    const layout=readFileSync(`src/app/${route}/layout.tsx`,'utf8');
    assert.ok(layout.includes(`https://jagdishsah.com.np/${canonical}/`));
  }
  assert.ok(existsSync('public/images/og-legacy.jpg'));
});

test('selected project anchors, screenshots and demo correspond to the catalogue',()=>{
  const hero=readFileSync('src/components/home/HeroSection.tsx','utf8');
  for(const [id,title] of [['2','Canteen (WRC Hostel PWA)'],['24','The_Moon'],['26','NEPSE Floorsheet Archive Visual']]){
    assert.equal(projects.find(p=>p.id===id)?.title,title)
    assert.ok(hero.includes("'"+id+"'"))
  }
  for(const file of ['broker-flow.jpg','moon.jpg','canteen.gif']) assert.ok(existsSync('public/images/projects/'+file))
})
test('private analytics projects do not publish source links',()=>{
 for(const id of ['5','6']) assert.ok(!projects.find(p=>p.id===id)?.githubUrl)
 for(const repo of githubProfiles.flatMap(p=>p.repos)){
   if(['Nepse_Data','My_Nepse_Diary'].includes(repo.name)) assert.ok(!repo.url)
 }
})
