/* Approved-only static content renderer. Never connect browser to private Google Sheets. */
(function(){
  'use strict';
  var ROOT='';
  var SOURCE='/assets/approved-projects.json';
  var fallback={version:1,updated_at:null,cases:[]};
  var safeText=function(v){return String(v==null?'':v)};
  function node(tag,cls,text){var el=document.createElement(tag);if(cls)el.className=cls;if(text!==undefined)el.textContent=safeText(text);return el}
  function trustedImage(url){
    if(typeof url!=='string')return null;
    // Only website-hosted absolute paths. No data/JS or remote content.
    return /^\/assets\/projects\/[a-zA-Z0-9._/-]+\.(webp|jpg|jpeg|png)$/i.test(url)&&!url.includes('..')?url:null;
  }
  function sanitized(list){return (Array.isArray(list)?list:[]).filter(function(c){return c&&c.status==='published'&&typeof c.title==='string'&&/^CASE-\d{4}-\d+$/.test(c.id||'')}).map(function(c){return {id:c.id,title:c.title,type:safeText(c.type),format:safeText(c.format),spec:safeText(c.spec),summary:safeText(c.summary),result:safeText(c.result),image:trustedImage(c.image)};})}
  function card(c){
    var a=node('a','pa-card');a.href='/projects/?case='+encodeURIComponent(c.id);a.setAttribute('aria-label',c.title+' 사례 자세히 보기');
    var v=node('div','pa-visual');if(c.image){var img=node('img');img.src=c.image;img.alt=c.title+' 프로젝트 실제 공개 승인 이미지';img.loading='lazy';v.appendChild(img)}else{v.classList.add('pa-placeholder');v.textContent='ILLVII'}a.appendChild(v);
    var d=node('div','pa-info');d.appendChild(node('p','pa-label',c.type||'Project archive'));d.appendChild(node('h3','pa-name',c.title));d.appendChild(node('p','pa-desc',c.summary));d.appendChild(node('div','pa-spec',c.spec));a.appendChild(d);return a;
  }
  function empty(grid){var e=node('div','pa-empty');var d=node('div');d.appendChild(node('strong','', '제작 기록을 하나씩 쌓아갑니다.'));d.appendChild(node('p','', '실제 수행 내용을 검토하고, 공개가 허용된 사례부터 순차적으로 소개합니다.'));e.appendChild(d);var a=node('a','pa-cta','제작 조건 상담하기');a.href='/#contact';e.appendChild(a);grid.appendChild(e)}
  function renderCards(grid,list,limit){grid.replaceChildren();if(!list.length){empty(grid);return}list.slice(0,limit||list.length).forEach(function(c){grid.appendChild(card(c))})}
  function renderDetail(root,one){root.replaceChildren();if(!one){root.appendChild(node('p','','공개 승인된 사례를 찾을 수 없습니다.'));return}var b=node('div','pa-detail');b.appendChild(node('p','pa-eyebrow','ILLVII PROJECT ARCHIVE / '+one.id));b.appendChild(node('h1','',one.title));b.appendChild(node('p','pa-copy',one.summary));if(one.image){var im=node('img');im.src=one.image;im.alt=one.title;im.loading='lazy';b.appendChild(im)}var dl=node('dl');[['제작 유형',one.type],['제품 형태',one.format],['공개 사양',one.spec],['실제 수행 결과',one.result]].forEach(function(entry){dl.appendChild(node('dt','',entry[0]));dl.appendChild(node('dd','',entry[1]))});b.appendChild(dl);var a=node('a','pa-cta','비슷한 조건으로 문의하기');a.href='/#contact';b.appendChild(a);root.appendChild(b)}
  function init(data){var list=sanitized(data.cases);document.querySelectorAll('[data-pa-home]').forEach(function(g){renderCards(g,list,3)});var all=document.querySelector('[data-pa-list]');if(all){var filters=document.querySelectorAll('[data-pa-filter]');function update(type){renderCards(all,type==='all'?list:list.filter(function(c){return c.type===type}));filters.forEach(function(f){f.setAttribute('aria-pressed',String(f.dataset.paFilter===type))})}filters.forEach(function(f){f.addEventListener('click',function(){update(f.dataset.paFilter)})});update('all')}
    var detail=document.querySelector('[data-pa-detail]');if(detail){var id=new URLSearchParams(location.search).get('case');if(id){detail.hidden=false;var filterbar=document.querySelector('.pa-filterbar');if(filterbar)filterbar.hidden=true;if(all)all.hidden=true;renderDetail(detail,list.find(function(c){return c.id===id}));var back=node('a','pa-back','← 전체 프로젝트 보기');back.href='/projects/';detail.prepend(back)}}
  }
  document.addEventListener('DOMContentLoaded',function(){fetch(SOURCE,{credentials:'same-origin',cache:'no-store'}).then(function(r){if(!r.ok)throw Error('Unavailable');return r.json()}).then(init).catch(function(){init(fallback)})});
})();
