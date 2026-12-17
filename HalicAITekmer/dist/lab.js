function programTag(){
 const z=planFor(g),m=g.log.length;
 if(!z&&m%3)return '';
 return `<button class="program" data-act="projects">${icon('star',21)}<span><strong>${z?z.data[0]:'TEKMER programını seç'}</strong><small>${z?progressText(z,g.a)+' · '+names[z.q*3+2]:'3 aylık iki proje · İsteğe bağlı'}</small></span><span class="chiptext">${z?'Detay':'Yeni'}</span></button>`
}
function projects(){
 const z=planFor(g),q=Math.floor(g.log.length/3),can=g.log.length%3===0;
 modal('TEKMER programı',`<div class="tag">${names[q*3].toLocaleUpperCase('tr')} – ${names[q*3+2].toLocaleUpperCase('tr')}</div>
 <p>${can?'Üç aylık bir proje seçebilirsin. Başlangıç maliyeti bu ay ödenir.':'Programın devam ediyor.'} ${names[q*3+2]} sonunda hedefine ulaşırsan proje ödülünü kazanırsın.</p>
 ${programs[q].map((data,idx)=>{
 if(!can&&idx!==z?.idx)return '';
 let [title,area,mentor,k,v,cost,gain,brief]=data;
 return `<article class="construct"><div class="line"><div><h3>${title}</h3><small>${area} · ${experts[mentor][0]}</small></div>${pixPortrait(mentor,44)}</div><p>${brief}</p>
 <b class="gold">${progressText({data},g.a)}</b>
 <div class="line"><span>Başlangıç</span><span>${chips(cost)}</span></div><div class="line"><span>Ödül</span><span>${chips(gain)}</span></div>
 ${can&&g.a.e+(fx(cost).e||0)<28?'<div class="pending red">Başlangıç yükü enerjini zorlayabilir. Mola planla veya bu dönemi atla.</div>':''}
 ${can?btn('project:'+idx,z?.idx===idx?'Seçildi':'Programa katıl',z?.idx===idx?'mini on':'mini',z?.idx===idx?'check':'spark'):''}</article>`
 }).join('')}
 <div class="navrow">${can?btn('skipProject','Bu dönemi atla','quiet'):''}${btn('close','Kapat','primary')}</div>`)
}
function projectNews(l){
 const p=l.a.project;
 if(!p)return '';
 return `<div class="news"><strong>${icon(p.won?'trophy':'star',17)} ${p.title} · ${p.detail}</strong><p>${p.story}</p><div class="effects">${chips(p.effects)}</div></div>`
}
function road(){
 const [a,b,c,d]=playbooks[g.cfg.ind];
 return `<article class="road"><div class="tag">OYUNDAN SONRA</div><h3>İlk 30 günde neyi denersin?</h3>
 ${[a,b,c].map((t,i)=>`<div class="actionline"><strong>${['1–7. gün','8–20. gün','21–30. gün'][i]}</strong><p>${t}</p></div>`).join('')}
 <div class="note"><b>TEKMER görüşmene götür</b><br>${d}.</div>
 <p>Görüşmede sorabileceğin soru</p><strong>“${[ 'Birim maliyetimi ve fiyat varsayımımı hangi deneyle sınayabilirim?', 'İlk pilot için hangi müşteri grubuna nasıl ulaşabilirim?', 'Ürünün tekrar kullanıldığını hangi ölçümle gösterebilirim?'][g.cfg.goal]}”</strong></article>`
}
function programHistory(){
 const all=g.log.filter(l=>l.a.project);
 if(!all.length)return '';
 return `<details><summary>TEKMER projelerin · ${all.filter(l=>l.a.project.won).length} / ${all.length} başarılı</summary>${all.map(l=>projectNews(l)).join('')}</details>`
}
function founderCard(){
 const sec=sectors[g.cfg.ind],report=g.log.map(l=>`<tr><td>${names[l.m-1]}</td><td>${l.title}</td><td>${l.label}</td><td>${money(l.a.state.c)}</td></tr>`).join('');
 const html=`<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Kurucu raporu · ${esc(g.cfg.name)}</title><style>body{font:16px/1.5 system-ui,sans-serif;background:#eeeafa;color:#201936;margin:0}main{max-width:805px;background:white;margin:24px auto;padding:5%}header{display:flex;align-items:center;justify-content:space-between;background:#271c48;color:white;padding:24px 20px;border-radius:12px}header b{color:#ffdb75;font-size:1.21rem}h1{margin:18px 0 0;overflow-wrap:anywhere}h2{font-size:1.4rem}h3{font-size:1.2rem}p{margin:6px 0 12px}button{padding:11px 17px;background:#ffdb75;font:inherit;font-weight:700;border:0;border-radius:8px;cursor:pointer}table{border-collapse:collapse;width:100%;text-align:left;font-size:.84rem}td,th,.comparegrid>*{border-bottom:1px solid #d3cde0;padding:7px}td:last-child{text-align:right;white-space:nowrap}.comparegrid{display:grid;grid-template-columns:auto auto auto}.comparegrid>*:not(:nth-child(3n+1)){text-align:right}.muted{font-size:.86rem;color:#625977}.tag{font-weight:700;color:#6951ad;font-size:.8em;letter-spacing:.12em;margin-top:20px}.actionline{display:grid;grid-template-columns:110px 1fr}.actionline p{margin:0 0 12px}.note{background:#f2edfa;padding:12px;border-radius:6px}.mobile{overflow:auto}@media(max-width:560px){main{margin:0 auto}header{display:block}header button{display:block;margin-top:10px}.comparegrid{font-size:.82em}}@media print{body,main{background:white;margin:0;padding:0}header{color:#1f1932;padding:0}header b{color:inherit}button{display:none}section{break-before:page}tr,.road{break-inside:avoid}}</style><main><header><div>HALİÇ AI TEKMER<br><b>Girişim Macerası · Kurucu raporu</b></div><button onclick="window.print()">Yazdır / PDF</button></header>
 <h1>${esc(g.cfg.name)} · ${score(g)}/100</h1><p>${sec.name} · ${sec.product} · ${g.log.length} ay · %${g.a.v} kurucu payı</p>
 <p><b>${goals[g.cfg.goal][0]}</b> · ${g.log.length===12&&g.a.e>0&&g.a.c>0&&mission(g)?'Hedef gerçekleşti':'Hedef tamamlanmadı'}<br>${goals[g.cfg.goal][1]}</p>
 <h2>Aynı kararlar, iki yol</h2>${table()}<p>Ofis gideri avantajı ${money(decompose(g).desk)} · ${g.used.length} uzman görüşmesi · ${g.log.filter(l=>l.a.project?.won).length} başarılı proje</p>${waterfall()}${modelNote()}${jurySummary()}${dealHistory(g)}
 <section><h2>Karar günlüğü</h2><div class="mobile"><table><thead><tr><th>Ay</th><th>Olay</th><th>Karar</th><th>Kasa</th></tr></thead><tbody>${report}</tbody></table></div>${road()}${realBridge(false)}</section></main></html>`;
 const file=new Blob([html],{type:'text/html;charset=utf-8'}),a=document.createElement('a');a.href=URL.createObjectURL(file);a.download='Kurucu-Raporu.html';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
