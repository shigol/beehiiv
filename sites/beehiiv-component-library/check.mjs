import assert from 'node:assert/strict';
import {readFile,access} from 'node:fs/promises';
import {catalog} from './dist/catalog.js';
import {preview,escapeHTML,button,field,alert} from './dist/ui.js';

assert.equal(new Set(catalog.map(c=>c.id)).size,catalog.length,'Component IDs must be unique');
let states=0;
for(const component of catalog){
  assert.ok(component.guidance.length && component.source && component.copy);
  for(const state of component.states){
    const rendered=preview(component.id,state);
    assert.ok(rendered.length>30,`${component.id} ${state} must render`);
    assert.ok(!rendered.includes('undefined'),`${component.id} ${state} has undefined output`);
    states++;
  }
}
const attack='<img src=x onerror="alert(1)">';
assert.equal(escapeHTML(attack),'&lt;img src=x onerror=&quot;alert(1)&quot;&gt;');
for(const html of [button(attack),field(attack,{value:attack,help:attack}),alert(attack,attack)]){
  assert.ok(!html.includes('<img'),'UI primitives must escape user-facing text');
}
const evidence=JSON.parse(await readFile('./dist/evidence.json','utf8'));
assert.equal(evidence.length,12);
assert.equal(new Set(evidence.map(s=>s.id)).size,12);
for(const s of evidence)await access(`./dist/${s.file}`);
const writing=JSON.parse(await readFile('./dist/writing-guide.json','utf8'));
assert.equal(writing.principles.length,8);
assert.ok(writing.sources.every(s=>s.url.startsWith('https://')));
for(const file of ['index.html','styles.css','tokens.css','tokens.json','app.js','flow.js','newsletter.js','newsletter.css','newsletter-catalog.js','design-brief-template.json','docs/live-newsletter-review.md','docs/newsletter-evidence-v2.md','docs/accessibility-review-v2.md','README.md'])await access(`./dist/${file}`);
const html=await readFile('./dist/index.html','utf8');
assert.ok(html.includes('lang="en"'));
assert.ok(html.includes('name="viewport"'));
const css=await readFile('./dist/tokens.css','utf8');
const tokens=JSON.parse(await readFile('./dist/tokens.json','utf8'));
for(const [name,value] of Object.entries(tokens.tokens))assert.ok(css.includes(`${name}: ${value};`),`Token JSON must match CSS: ${name}`);
console.log(JSON.stringify({passed:true,componentFamilies:catalog.length,declaredStates:states,referenceImages:evidence.length,writingPrinciples:writing.principles.length,checks:['unique component IDs','all declared states render','text escaping','reference integrity','required runtime files','page language and viewport']},null,2));
