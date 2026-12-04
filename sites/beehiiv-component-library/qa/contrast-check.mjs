/**
 * Source-based contrast calculation for the 4 December 2026 accessibility review.
 * Reads tokens.css; literal CSS colors below are the reviewed styles.css values.
 * This does not inspect browser computed styles, alpha compositing or screenshots.
 * Run: node qa/contrast-check.mjs [--json]
 */
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const css = readFileSync(new URL('../dist/tokens.css', import.meta.url), 'utf8');
const tokens = Object.fromEntries([...css.matchAll(/(--bh-[\w-]+):\s*(#[\da-f]{6})\s*;/gi)].map(m=>[m[1],m[2]]));
function resolve(value){const result=tokens[value]||value;if(!/^#[\da-f]{6}$/i.test(result))throw Error(`Unsupported color: ${value}`);return result;}
export function luminance(hex){const [r,g,b]=resolve(hex).slice(1).match(/../g).map(c=>parseInt(c,16)/255).map(c=>c<=0.04045?c/12.92:((c+0.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b;}
export function contrast(a,b){const x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);}
assert.equal(contrast('#000000','#ffffff'),21);
assert.equal(contrast('#ffffff','#ffffff'),1);
assert.equal(contrast('#626875','#ffffff'),contrast('#ffffff','#626875'));
const cases=[
 ['Primary text','--bh-ink','--bh-surface',4.5],
 ['Primary button text','#ffffff','--bh-ink',4.5],
 ['Muted text on white','--bh-muted','--bh-surface',4.5],
 ['Muted text on page','--bh-muted','--bh-bg',4.5],
 ['Subtle text on white','--bh-subtle','--bh-surface',4.5],
 ['Subtle text on page','--bh-subtle','--bh-bg',4.5],
 ['Placeholder text','--bh-placeholder','--bh-surface',4.5],
 ['Pink text on white','--bh-pink','--bh-surface',4.5],
 ['Pink selected text','--bh-pink','--bh-pink-soft',4.5],
 ['Violet text on white','--bh-violet','--bh-surface',4.5],
 ['Violet badge text','--bh-violet','--bh-violet-soft',4.5],
 ['Info token on info surface','--bh-info','--bh-info-bg',4.5],
 ['Actual info text','#423d94','--bh-info-bg',4.5],
 ['Success text','--bh-success','--bh-success-bg',4.5],
 ['Warning token on warning surface','--bh-warning','--bh-warning-bg',4.5],
 ['Actual warning text','#7d590b','--bh-warning-bg',4.5],
 ['Error text','--bh-error','--bh-error-bg',4.5],
 ['Ordinary badge text','#535a66','#f1f2f5',4.5],
 ['Tooltip white text','#ffffff','--bh-ink',4.5],
 ['Default focus ring on white','#8051da','--bh-surface',3],
 ['Default focus ring on page','#8051da','--bh-bg',3],
 ['Podcast focus ring on white','--bh-pink','--bh-surface',3],
 ['Progress fill against track','--bh-violet','#eee8fb',3],
 ['Input boundary on white','--bh-input-border','--bh-surface',3],
 ['Input boundary on page','--bh-input-border','--bh-bg',3],
 ['Selected pink border on white','--bh-selection-border','--bh-surface',3],
 ['Selected pink border on pink surface','--bh-selection-border','--bh-pink-soft',3],
 ['Disabled button text','#7b808a','#e1e3e7',null,'EXEMPT'],
 ['Disabled input text','#8b919c','--bh-hover',null,'EXEMPT'],
 ['Newsletter canvas note','--bh-muted','--bh-surface',4.5],
 ['Newsletter audience helper','--bh-muted','#f0f1f4',4.5],
 ['Newsletter selected channel text','--bh-violet','--bh-violet-soft',4.5],
 ['Newsletter review icon','--bh-pink','--bh-surface',3],
 ['Newsletter off switch track','--bh-input-border','--bh-surface',3],
 ['Newsletter search preview title','#244f9e','--bh-surface',4.5],
 ['Proposed secondary text on white','#68707d','--bh-surface',4.5,'PROPOSED'],
 ['Proposed secondary text on page','#68707d','--bh-bg',4.5,'PROPOSED'],
 ['Proposed input border on white','#7b8390','--bh-surface',3,'PROPOSED'],
 ['Proposed input border on page','#7b8390','--bh-bg',3,'PROPOSED'],
 ['Proposed selected border on white','--bh-pink','--bh-surface',3,'PROPOSED']
];
const results=cases.map(([name,foreground,background,threshold,scope='CURRENT'])=>{
 const ratio=contrast(foreground,background);
 return {name,foreground:resolve(foreground),background:resolve(background),ratio,threshold,result:threshold===null?'EXEMPT':ratio>=threshold?'PASS':'FAIL',scope};
});
assert.ok(results.filter(r=>r.scope==='CURRENT').every(r=>r.result==='PASS'), 'A current required contrast pair failed');
if(process.argv.includes('--json')) console.log(JSON.stringify(results,null,2));
else {
 console.log('| Pair | Foreground | Background | Ratio | Target | Result | Scope |');
 console.log('|---|---|---|---:|---:|---|---|');
 for(const r of results)console.log(`| ${r.name} | ${r.foreground} | ${r.background} | ${r.ratio.toFixed(3)} | ${r.threshold??'None'} | ${r.result} | ${r.scope} |`);
}
