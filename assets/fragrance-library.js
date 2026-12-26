/* Fragrance preferences are advisory; no price or inventory logic. */
(() => {
  'use strict';
  const key = 'perfumery.fragrance-notes.v1';
  const draftKey = 'perfumery.fragrance-consultation-draft.v1';
  const labels = {woody:'우디',green:'그린',floral:'플로럴',musk:'머스크',amber:'앰버',powdery:'파우더리',citrus:'시트러스',fruity:'프루티',aquatic:'아쿠아틱',gourmand:'구르망',incense:'인센스',tea:'티'};
  const valid = ids => Array.isArray(ids) ? [...new Set(ids.filter(id => Object.prototype.hasOwnProperty.call(labels,id)))].slice(0,3) : [];
  const read = () => {try{return valid(JSON.parse(localStorage.getItem(key)||'[]'));}catch{return [];}};
  let selected = read();
  const same = ids => ids.length===selected.length && ids.every(id=>selected.includes(id));
  const messagePrefix = () => selected.length ? '선호 향조: '+selected.map(id=>labels[id]).join(' · ')+' / ' : '';
  const render = (status) => {
    document.querySelectorAll('[data-fl-note]').forEach(btn => {
      const active=selected.includes(btn.dataset.flNote);
      btn.setAttribute('aria-pressed',String(active));
      btn.querySelector('.fl-mark').textContent=active?'✓':'+';
    });
    document.querySelectorAll('[data-fl-combo]').forEach(btn=>{
      const active=same(valid(btn.dataset.flCombo.split(',')));
      btn.setAttribute('aria-pressed',String(active));
      btn.querySelector('.fl-combo-action').textContent=active?'선택됨 ✓':'이 조합 선택 +';
    });
    document.querySelectorAll('[data-fl-count]').forEach(el=>el.textContent=selected.length+' / 3');
    document.querySelectorAll('[data-fl-selected]').forEach(el=>{
      const focused = el.contains(document.activeElement) ? document.activeElement.dataset.flRemove : null;
      el.replaceChildren(...selected.map(id=>{
        const b=document.createElement('button');b.type='button';b.className='fl-chip';b.dataset.flRemove=id;
        b.setAttribute('aria-label',labels[id]+' 선택 해제');b.textContent=labels[id]+' ×';return b;
      }));
      if(focused){const next=el.querySelector('button');if(next)next.focus();else el.closest('[data-fl-panel], .fl-form')?.querySelector('[data-fl-clear],a')?.focus();}
    });
    document.querySelectorAll('[data-fl-clear]').forEach(btn=>btn.disabled=!selected.length);
    document.querySelectorAll('[data-fl-status]').forEach(el=>el.textContent=status||(selected.length?'선택한 향조가 상담에 자동 반영됩니다.':'원하는 향조를 최대 3개까지 선택하세요.'));
    document.querySelectorAll('[data-fl-form-empty]').forEach(el=>el.hidden=selected.length>0);
    document.querySelectorAll('[data-fl-form-selected]').forEach(el=>el.hidden=!selected.length);
    document.querySelectorAll('[data-fl-continue]').forEach(el=>el.textContent=selected.length?'이 향조로 제작 상담하기 →':'향조 선택 없이 제작 상담하기 →');
    document.dispatchEvent(new Event('perfumery:fragrance-change'));
  };
  function set(ids,status){selected=valid(ids);try{localStorage.setItem(key,JSON.stringify(selected));}catch{}render(status);}
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-fl-note],[data-fl-combo],[data-fl-remove],[data-fl-clear],[data-fl-skip]');
    if(!b)return;
    if(b.hasAttribute('data-fl-note')){
      const id=b.dataset.flNote;
      if(selected.includes(id))set(selected.filter(x=>x!==id));
      else if(selected.length===3)render('최대 3가지까지 선택할 수 있습니다. 먼저 선택한 향조를 해제해 주세요.');
      else set([...selected,id]);
    }else if(b.hasAttribute('data-fl-combo'))set(b.dataset.flCombo.split(','),'추천 조합을 선택했습니다. 카드에서 한 가지를 더 선택할 수 있습니다.');
    else if(b.hasAttribute('data-fl-remove'))set(selected.filter(id=>id!==b.dataset.flRemove));
    else set([]);
  });
  window.addEventListener('storage',e=>{if(e.key===key){selected=read();render();}});
  window.addEventListener('pageshow',()=>{try{localStorage.getItem(key);selected=read();}catch{}render();});
  // Preserve a draft only when navigating from the form to the library.
  const form=document.getElementById('leadForm');
  const attribution=new URLSearchParams(location.search);
  document.querySelectorAll('a[data-fl-edit],a[href^="/?from=library"]').forEach(a=>{
    const dest=new URL(a.href,location.href);
    ['utm_source','utm_medium','utm_campaign','utm_content','utm_term'].forEach(k=>{if(attribution.has(k))dest.searchParams.set(k,attribution.get(k));});
    a.href=dest.pathname+dest.search+dest.hash;
  });
  const draftFields=['name','phone','qty','volume','message','inquiryType','utm_source','utm_medium','utm_campaign','utm_content','utm_term','referrer'];
  if(form){
    document.querySelectorAll('a[data-fl-edit]').forEach(a=>a.addEventListener('click',()=>{
      try{
        const fields=Object.fromEntries(draftFields.map(id=>[id,document.getElementById(id)?.value||'']));
        sessionStorage.setItem(draftKey,JSON.stringify({at:Date.now(),fields,production:window.selectedProductionOption||''}));
      }catch{}
    }));
    try{
      const draft=JSON.parse(sessionStorage.getItem(draftKey)||'null');
      sessionStorage.removeItem(draftKey);
      const params=new URLSearchParams(location.search);
      if(draft&&Date.now()-draft.at<30*60*1000&&(params.get('from')==='library'||performance.getEntriesByType('navigation')[0]?.type==='back_forward')){
        draftFields.forEach(id=>{const el=document.getElementById(id);if(el&&typeof draft.fields[id]==='string')el.value=draft.fields[id];});
        document.getElementById('inquiryType').dispatchEvent(new Event('change'));
        window.selectedProductionOption=draft.production||'';
        document.getElementById('message').dispatchEvent(new Event('input'));
      }
    }catch{}
  }
  window.PerfumeryFragrance={prefix:messagePrefix,clearAfterSubmit:()=>{set([]);try{sessionStorage.removeItem(draftKey);}catch{}}};
  render();
})();
