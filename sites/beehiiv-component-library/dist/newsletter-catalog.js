/**
 * Newsletter specimens reconstructed from live inspection and official support.
 * No original beehiiv assets, exact production tokens, or app font are claimed.
 * Controls below use native HTML. No dependency on ui.js or gallery handlers.
 */
const e = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const source = area => `Live newsletter inspection · 4 Dec 2026; ${area} support reference`;
const item = (id,name,category,description,states,area,guidance,copy) => ({id,name,category,description,states,source:source(area),guidance,copy,provenance:'Observed pattern'});
export const newsletterCatalog = [
  item('newsletter-stages','Authoring stages','Navigation','A shared sequence that adapts to the publishing destination.',['Compose','Review','Web only'],'Compose and Audience',[
    'Keep stage names and the current position visible. The full flow supports direct navigation.',
    'Omit Email when publishing only to the website. Omit Web when sending only by email.',
    'This specimen shows the sequence. Stage transitions belong in the complete flow.'
  ],'Use the product’s stage names. Do not describe the sequence as five mandatory visits.'),
  item('newsletter-save-status','Draft and save status','Feedback','Document state and save feedback in the editor toolbar.',['Synced','Saving','Save error'],'Compose',[
    'Keep the draft state separate from whether changes are saved.',
    'The synced status is observed. Saving and error variants are proposed examples.',
    'Word counts and save outcomes here are fictional. This specimen does not persist content.'
  ],'Name the save outcome. Saving a draft is different from publishing it.'),
  item('newsletter-channels','Publishing destinations','Inputs','A single choice between email, website, or both.',['Email and web','Email only','Web only'],'Audience',[
    'Use one mutually exclusive selection for the destination.',
    'Retain entered content when changing destination in the full flow.',
    'These native radio controls demonstrate selection; they do not send or publish.'
  ],'State the destination directly. Avoid a generic “Publish” label where the channel is unclear.'),
  item('newsletter-recipients','Audience selection cards','Inputs','Subscriber groups, counts, and selection inside a nested card.',['With subscribers','Empty audience'],'Audience',[
    'Keep each group’s subscriber count beside its label.',
    'A group count is not the final send count when exclusions apply.',
    'The example uses fictional group counts. Eligibility and recipient totals belong in the full flow.'
  ],'Explain an empty email audience before the final action. Offer only supported alternatives.'),
  item('newsletter-style-inspector','Content style inspector','Inputs','Compact controls for styling a selected content element.',['Typography','Spacing'],'Visual Editor',[
    'Style the selected content element rather than changing the application interface.',
    'Instrument Sans, Bold, 20 px, and 1.4 were observed for one publication H2. They are not app-wide font tokens.',
    'Native inputs demonstrate settings. They do not restyle a separate document in this specimen. Spacing values are illustrative.'
  ],'Name the selected element and the setting. Distinguish publication content from application styling.'),
  item('newsletter-search-preview','Search result preview','Structure','A readable preview of a post’s search metadata.',['Filled','Missing description'],'Web',[
    'Show the page address, title, and description as separate lines.',
    'Keep suggested content length distinct from a hard field limit.',
    'This is an illustrative preview, not a guarantee of how a search engine displays the page.'
  ],'Use a specific title and a description that accurately describes the post.'),
  item('newsletter-review-cards','Publication review cards','Structure','Expandable summaries of the choices that affect publication.',['Collapsed','Expanded'],'Review',[
    'Group destination, post details, email details, and template choices separately.',
    'Only show email details when email is a selected destination.',
    'Use disclosure controls with native keyboard support. The complete flow provides editing and final confirmation.'
  ],'Summarize what will happen. A scheduled action is not completed delivery.'),
  item('newsletter-slug','Post address field','Inputs','A fixed publication address joined to an editable post slug.',['Default','Custom'],'Web',[
    'Keep the fixed address distinct from the editable part.',
    'A title-derived slug may be customized. Preserve deliberate edits when changing the title.',
    'This specimen is an editable field only. Syncing and normalization are handled in the complete flow.'
  ],'Use a clear, readable address. Explain the format beside the field.')
];

let counter = 0;
const note = text => `<p class="bh-help" style="margin:12px 0 0">${e(text)}</p>`;
const badge = (text,variant='') => `<span class="bh-badge ${variant}">${e(text)}</span>`;
const card = content => `<div class="bh-card" style="width:100%;min-width:0;padding:20px">${content}</div>`;
const field = (id,label,value,type='text',extra='') => `<div class="bh-field"><label for="${id}">${e(label)}</label><input class="bh-input" id="${id}" type="${type}" value="${e(value)}" ${extra}></div>`;

export function newsletterPreview(id,state='Default',compact=false) {
  const prefix = `newsletter-specimen-${++counter}`;
  const wrap = content => `<div style="width:100%;min-width:0;max-width:${compact?'420':'620'}px">${content}</div>`;
  switch(id) {
    case 'newsletter-stages': {
      const stages = state==='Web only'?['Compose','Audience','Web','Review']:['Compose','Audience','Email','Web','Review'];
      const current=state==='Review'?'Review':state==='Web only'?'Web':'Compose';
      return wrap(`<ol aria-label="Post authoring stages" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px;list-style:none;padding:14px 0;margin:0">${stages.map((name,i)=>`<li ${name===current?'aria-current="step"':''} style="display:flex;align-items:center;gap:8px;font-size:${compact?'11':'13'}px;color:${name===current?'var(--bh-ink)':'var(--bh-muted)'};font-weight:${name===current?'600':'400'}">${i?'<span aria-hidden="true" style="width:12px;border-top:1px solid var(--bh-border)"></span>':''}${e(name)}</li>`).join('')}</ol>${compact?'':note('Sequence specimen. Use the complete newsletter example to move between stages.')}`);
    }
    case 'newsletter-save-status': {
      const error=state==='Save error', saving=state==='Saving';
      const label=error?'Changes not saved':saving?'Saving changes…':'Synced';
      return wrap(`<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;border-bottom:1px solid var(--bh-border);padding:12px 0">${badge('Draft')}<span role="status" style="font-size:13px;color:${error?'var(--bh-error)':'var(--bh-muted)'}"><span aria-hidden="true" style="display:inline-block;width:7px;height:7px;border-radius:50%;margin-right:6px;background:${error?'var(--bh-error)':saving?'var(--bh-warning)':'var(--bh-success)'}"></span>${e(label)}</span><span aria-hidden="true" style="height:18px;border-left:1px solid var(--bh-border)"></span><span class="bh-help">174 words</span></div>${compact?'':note(error?'Proposed recovery message: Keep this page open and try saving again.':saving?'Proposed in-progress state. No save operation runs in this specimen.':'Observed status pattern with fictional document data.')}`);
    }
    case 'newsletter-channels':
      return wrap(`<fieldset style="border:1px solid var(--bh-border);border-radius:8px;margin:0;padding:16px;min-width:0"><legend style="font-size:14px;padding:0 5px">Publish your post to</legend><div style="display:flex;flex-wrap:wrap;gap:10px">${['Email and web','Email only','Web only'].map((name,i)=>`<label class="bh-check newsletter-channel-specimen" style="padding:10px;border:1px solid var(--bh-border);border-radius:7px;font-size:13px"><input type="radio" name="${prefix}-destination" value="${i}" ${name===(state==='Default'?'Email and web':state)?'checked':''} style="accent-color:var(--bh-violet)">${e(name)}</label>`).join('')}</div></fieldset>${compact?'':note('Selection example only. No content is sent or published.')}`);
    case 'newsletter-recipients': {
      const empty=state==='Empty audience';
      return wrap(`<div style="padding:18px;background:var(--bh-bg);border:1px solid var(--bh-border);border-radius:9px"><h3 style="font-size:16px;margin-bottom:15px">Email audience</h3><fieldset style="border:1px solid var(--bh-border);border-radius:7px;padding:16px;margin:0;background:white;min-width:0"><legend style="padding:0 5px;font-size:13px">Subscriber groups</legend><div style="display:grid;gap:14px">${[['All free subscribers',empty?0:5],['All paid subscribers',0]].map(([name,count],i)=>`<label class="bh-check" style="font-size:13px;flex-wrap:wrap"><input type="checkbox" name="${prefix}-group-${i}" ${i===0?'checked':''} style="accent-color:var(--bh-violet)"><span>${e(name)} <span class="muted">(${count} subscribers)</span></span></label>`).join('')}</div></fieldset>${empty?note('This example has no eligible email recipients. Review the audience before continuing.'):compact?'':note('Fictional group sizes. Selection does not calculate a send total in this specimen.')}</div>`);
    }
    case 'newsletter-style-inspector': {
      const content=state==='Spacing'?`${field(prefix+'-before','Space before (px)','16','number','min="0" step="4"')}${field(prefix+'-after','Space after (px)','16','number','min="0" step="4"')}`:`<div class="bh-field"><label for="${prefix}-font">Font family</label><select id="${prefix}-font" class="bh-select"><option>Instrument Sans</option><option>Arial</option><option>Georgia</option></select></div><div class="bh-field"><label for="${prefix}-weight">Weight</label><select id="${prefix}-weight" class="bh-select"><option>Bold</option><option>Regular</option></select></div>${field(prefix+'-size','Font size (px)','20','number','min="8" max="96"')}${field(prefix+'-height','Line height','1.4','number','min="1" max="3" step="0.1"')}`;
      return wrap(card(`<div style="display:flex;justify-content:space-between;gap:10px;margin-bottom:16px"><strong style="font-size:14px">Heading 2</strong>${badge(state==='Spacing'?'Spacing':'Typography')}</div><div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px">${content}</div>${compact?'':note(state==='Spacing'?'Illustrative spacing values for the selected content element.':'One observed publication heading, not the application font. Alternative menu choices are library examples.')}`));
    }
    case 'newsletter-search-preview':
      return wrap(card(`<p class="bh-help" style="margin-bottom:8px;overflow-wrap:anywhere">example.beehiiv.com › notes-from-the-studio</p><p style="font-size:${compact?'17':'20'}px;line-height:1.3;color:var(--bh-violet);margin-bottom:8px">Notes from the studio</p><p style="font-size:14px;margin:0;color:var(--bh-muted)">${state==='Missing description'?'No description has been added to this example.':'Practical lessons from this week’s work, plus a few ideas to try next.'}</p>${compact?'':note('Illustrative search appearance. Actual results may use different text.')}`));
    case 'newsletter-review-cards': {
      const rows=[['Publish to','Email and website. The final audience will be checked before sending.'],['Post Title','Notes from the studio'],['Subject line','Notes from the studio · Preview: A few things worth sharing this week.'],['Template Style','Use this post’s current style. No default template changes in this example.']];
      return wrap(`<div style="display:grid;gap:10px">${rows.map(([label,value],i)=>`<details class="newsletter-disclosure-specimen" style="border:1px solid var(--bh-border);border-radius:8px;background:white;overflow:hidden" ${state==='Expanded'?'open':''}><summary style="padding:${compact?'10':'16'}px;font-size:14px;cursor:pointer;font-weight:550">${e(label)}</summary><div style="padding:0 16px 16px;font-size:13px;color:var(--bh-muted);overflow-wrap:anywhere">${e(value)}</div></details>`).join('')}</div>${compact?'':note('Open a card to inspect its summary. Values are fictional; no publication action is available here.')}`);
    }
    case 'newsletter-slug':
      return wrap(`<div class="bh-field"><label for="${prefix}-slug">Post URL</label><div class="newsletter-address-specimen" style="display:flex;flex-wrap:wrap;border:1px solid var(--bh-input-border);border-radius:7px;overflow:hidden"><span style="padding:10px 12px;background:var(--bh-bg);font-size:13px;overflow-wrap:anywhere">example.beehiiv.com/p/</span><input class="bh-input" id="${prefix}-slug" type="text" value="${state==='Custom'?'weekly-notes':'notes-from-the-studio'}" aria-describedby="${prefix}-help" style="flex:1 1 150px;min-width:0;border:0;border-radius:0" spellcheck="false" autocapitalize="none"></div><p class="bh-help" id="${prefix}-help" style="margin-top:8px">Use hyphens between words. This changes only the example field.</p></div>`);
    default:return '';
  }
}
