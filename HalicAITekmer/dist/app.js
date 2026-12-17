const $=s=>document.querySelector(s), main=$('#main'),dlg=$('#dialog');
const esc=s=>String(s).replace(/[&<>"']/g,a=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[a]));
const fmt=n=>Number(n).toLocaleString('tr-TR',{maximumFractionDigits:1});
const money=n=>fmt(Math.round(n*1000))+' ₺';
const short=n=>fmt(round(n))+' bin ₺';
const sign=n=>n>0?'+':'';
const tone=n=>n<0?'red':n>0?'green':'';
const delta=n=>`<b class="${tone(n)}">${sign(n)}${money(n)}</b>`;
let storage=true;
function read(k,alt){try{return JSON.parse(localStorage.getItem('gm_v2_'+k))??alt}catch{storage=false;return alt}}
function write(k,v){try{localStorage.setItem('gm_v2_'+k,JSON.stringify(v))}catch{storage=false}}
let g=read('game',null),awards=read('badges',[]),sound=read('sound',false),records=read('records',[]),view='home',draft,step=0,tabKey='cash',ctx,timeout;
const save=()=>write('game',g);
const freshDraft=()=>({ind:0,name:'',stage:0,fund:1,team:2,goal:0,market:1,audience:1,cofound:0,evidence:-1});
function beep(type='click'){
 if(!sound)return;
 try{
 ctx??=new (window.AudioContext||window.webkitAudioContext)();if(ctx.state==='suspended')ctx.resume();
 const notes={click:[440,659],win:[523,659,784,1047],start:[330,392,523,784],fail:[392,330,261],rotate:[587]}[type];
 notes.forEach((f,j)=>{let o=ctx.createOscillator(),a=ctx.createGain(),t=ctx.currentTime+j*(type==='click'?.05:.105);o.type='triangle';o.frequency.value=f;a.gain.setValueAtTime(.0001,t);a.gain.exponentialRampToValueAtTime(.125,t+.01);a.gain.exponentialRampToValueAtTime(.0001,t+.17);o.connect(a);a.connect(ctx.destination);o.start(t);o.stop(t+.19)})
 }catch{}
}
function alertUser(t){let box=$('#notice');box.innerHTML=t;box.classList.add('show');clearTimeout(timeout);timeout=setTimeout(()=>box.classList.remove('show'),3100)}
function iconbtn(act,id,title){return `<button class="square" data-act="${act}" title="${title}" aria-label="${title}">${icon(id,19)}</button>`}
function btn(act,label,kind='',ic=''){return `<button class="btn ${kind}" data-act="${act}">${ic?icon(ic,18):''}${label}</button>`}
function topbar(){
 $('#nav').innerHTML=`<button class="brand" data-act="home" aria-label="Haliç AI TEKMER, ana menü">${logo}<span>Haliç AI <b>TEKMER</b></span></button>
 ${view==='play'?`<div class="calendar"><b>${names[Math.min(11,g.log.length-(g.phase==='turn'?0:1))]}</b><span>${Array.from({length:12},(_,i)=>'<i class="'+(i<g.log.length?'done':i===g.log.length&&g.phase==='turn'?'current':'')+'"></i>').join('')}</span><strong>${Math.min(12,g.log.length+(g.phase==='turn'?1:0))} / 12</strong></div>`:''}
 <div class="tools">${view!=='home'?iconbtn('home','home','Ana menü'):''}${view==='play'?iconbtn('help','book','Nasıl oynanır?'):''}${iconbtn('sound',sound?'sound':'mute',sound?'Ses efektlerini kapat':'Ses efektlerini aç')}${document.fullscreenEnabled?iconbtn('full',document.fullscreenElement?'shrink':'full','Tam ekran'):''}</div>`
}
function screen(v){view=v;document.body.dataset.page=v;topbar();window.scrollTo(0,0)}
function home(){
 screen('home');
 $('#stars').innerHTML=Array.from({length:38},(_,i)=>`<i style="left:${rng(90,i)*75}%;top:${rng(40,i)*32}%;animation-delay:-${rng(115,i)*5}s"></i>`).join('');
 main.innerHTML=`<div class="intro">
 <div class="eyebrow"><span></span>${icon('spark',15)} KURUCU SİMÜLASYONU ${icon('spark',15)}<span></span></div>
 <h1 aria-label="Girişim Macerası">${word('Girişim',0)}${word('Macerası',1)}</h1>
 <p>Girişimin Haliç AI TEKMER’de ilk yılını nasıl geçirirdi? <br>Ekibini kur, ilk müşterini kazan ve jüriye çık.</p>
 <div class="row playrow">${g?btn('resume',g.phase==='end'?'Son rapor':'Devam et','primary','play'):btn('setup','Yeni oyun','primary','play')}${btn('quick:5','Hızlı oyun · 90 sn','','energy')}</div>
 ${g?`<div class="continue">${esc(g.cfg.name)} · ${g.log.length} ay <button data-act="setup">+ Yeni oyun</button></div>`:''}
 </div><footer><div class="row"><button class="footbtn" data-act="badges">${icon('trophy',21)} Başarımlar <b>${awards.length}/${badges.length}</b></button><button class="footbtn" data-act="help">${icon('book',18)} Rehber</button>${otherPaths.length?btn('paths','Yollarım','mini','spark'):''}</div><span class="place">${icon('pin',16)} Haliç, İstanbul</span></footer>`
}
function modal(title,html,wide=false){
 dlg.className=wide?'wide':'';
 dlg.innerHTML=`<div class="dialogTitle"><h2 id="modalTitle">${title}</h2>${iconbtn('close','close','Kapat')}</div><div class="inside">${html}</div>`;
 if(!dlg.open)dlg.showModal();
 dlg.scrollTop=0;
}
function help(){
 modal('Nasıl oynanır?',`<div class="guide">
 ${btn('tutorial','İlk ayı dene · 3 adım','mini','play')}
 <p>Haliç AI TEKMER’de bir girişimin kurucususun. <strong>12 ay boyunca kasanı ve ekip enerjini sıfırın üstünde tut.</strong> Son ayda sahneye çık ve kendi hedefini tuttur.</p>
 ${[['book','Gündemini seç','Şubat ile ekim arasında, haziran hariç, iki konudan birine zaman ayırabilirsin. Konu değiştirince yalnızca kart seçimin sıfırlanır. Müşteri sözleri ve önceki anlaşmalar devam eder.'],['chip','Pilotun koşullarını incele','Küçük bir deneme ya da geniş kurulum seç. Gelecek ayın sonunda sektör göstergen ödeme tutarını belirler. Hedefe ulaşmak için ürününü geliştir veya saha testi yap.'],['target','Ayın odağını seç','Ürüne, satışa, desteğe, dinlenmeye veya ek işe zaman ayır. Zayıf kalan göstergeni güçlendirmeye çalış.'],['people','TEKMER’i kullan','Yıl boyunca 5 görüşmen var. Her uzmandan bir kez destek alabilirsin. Konuyla eşleşen uzman riskli kararın başarı şansına 8 puan ekler. Her üç ayın başında hedefli bir programa katılabilirsin. İkinci ayında atölye açılır.'],['chip','Müşteriye bir söz ver','Her çeyreğin başında müşteri kutusuna dokun. Teslim için gerekli belgeyi ve puanı seç. Ofisteki kalite göstergene basarak saha testi planlayabilirsin.'],['heart','Ekibi koru','Ofiste ekibe dokunarak işe alım, prim veya zam planla. Morali düşük ekip üyeleri çeyrek sonunda rakibe geçebilir. Rakip sekmesi riskleri açıklar.'],['coin','Pazarlık yap','Haziran ve kasımda yatırım miktarı, hisse ve ortaklık şartlarını değiştirebilirsin. Seçtiğin teklif ay sonunda işlenir.'],['book','Karar ver','Seçeneklerin getirilerini incele. Birini işaretleyip ayı tamamla. Bazı sonuçlar iki ay sonra gelir. Son turdaki sonuçları hemen görürsün.'],['trend','Nakit akışını izle','Satışlardan hizmet maliyetini ve sabit gideri çıkarınca faaliyet kârı kalır. Yatırım ve tek seferlik ödemeler ayrıca kasaya işlenir.'],['spark','Diğer yolu dene','Günlükte geçmiş bir ayı seç. Mevcut yolunu saklayarak yeni bir karar dene. Yollarım üzerinden iki yolu karşılaştır. Demo Günü’nde jüri, o yılın kayıtlarını soracak.']].map(([ic,h,p])=>`<div class="guideitem">${icon(ic,23)}<div><strong>${h}</strong><p>${p}</p></div></div>`).join('')}
 <div class="note">Bu bir kurgu oyunudur. Tutarlar, uzmanlar, destekler ve sonuçlar oyun varsayımlarıdır. Haliç AI TEKMER’in gerçek hizmetleri veya yatırım sonuçları hakkında taahhüt içermez. Oyun bu tarayıcıda otomatik kaydedilir.</div></div><div class="row right">${btn('close','Anladım','primary','check')}</div>`)
}
function showAwards(){
 modal('Başarımlar · '+awards.length+' / '+badges.length,`<div class="awards">${badges.map(([title,desc,ic],i)=>`<div class="award ${awards.includes(i)?'won':''}">${icon(ic,26)}<div><strong>${title}</strong><small>${desc}</small></div>${awards.includes(i)?icon('check',16):''}</div>`).join('')}</div>${records.length?`<h3>En iyi yolculuklar</h3>${records.map(r=>`<div class="line"><span>${esc(r.name)} · ${sectors[r.ind].name} · ${r.month} ay</span><b>${r.score} / 100</b></div>`).join('')}`:''}`,true)
}
function unlock(){
 let won=[];
 badges.forEach(([title,d,ic,test],i)=>{if(!awards.includes(i)&&test(g)){awards.push(i);won.push(title)}});
 write('badges',awards);
 if(won.length)alertUser(icon('trophy',22)+' '+won.join(' · '))
}
function pick(key,i,content){return `<button data-act="pick:${key}:${i}" aria-pressed="${draft[key]===i}" class="pick ${draft[key]===i?'on':''}">${content}</button>`}
function setup(init=false){
 if(init){screen('setup');draft=freshDraft();step=0}
 const s=sectors[draft.ind];
 main.innerHTML=`<section class="panel setup">
 <div class="tag">YENİ OYUN &nbsp; / &nbsp; ${step+1} · 3</div>
 <h2>${step===2?'İlk müşterinle tanış':step?'Nasıl başlayacaksın?':'Girişimini kur'}</h2>
 ${step===2?setupLast():step?`<p class="muted">${esc(draft.name||s.sample)} · ${s.name} · ${s.product}</p>
 <div class="plan">${[['stage','Aşama',stages,['Sıfırdan','Ürün hazır','Gelir var']],['team','Ekip',['Tek başıma','2 kişi','3 kişi'],['Düşük gider','Dengeli','Hızlı üretim']],['fund','Başlangıç sermayesi',budgets.map(short),['Sınırlı bütçe','Dengeli bütçe','Geniş bütçe']]].map(([key,h,opts,info])=>`<div><h3>${h}</h3><div class="picks">${opts.map((t,i)=>pick(key,i+(key==='team'?1:0),t+'<small>'+info[i]+'</small>')).join('')}</div></div>`).join('')}</div>
 <h3>Yıl sonu hedefin</h3>
 <div class="goals picks">${goals.map(([t,info],i)=>pick('goal',i,t+'<small>'+info+'</small>')).join('')}</div>
 <div class="note">${icon('coin',19)} Başlangıçta aylık sabit giderin <strong>${money(fixed({n:draft.team,b:0},draft,true))}</strong>. Ortak ofis indirimi dahil.</div>`:
 `<label for="brand">Girişiminin adı</label><div class="inputwrap"><input id="brand" maxlength="25" autocomplete="off" placeholder="${s.sample}" value="${esc(draft.name)}"><button data-act="random" aria-label="İsim öner" title="İsim öner">${icon('spark',20)} İsim öner</button></div>
 <h3>Sektörünü seç</h3><div class="industries picks">${sectors.map((a,i)=>pick('ind',i,`${icon(a.icon,27)}<strong>${a.name}</strong><small>${a.product}</small>`)).join('')}</div>
 <div class="note">${icon('book',18)} Her sektörün kendine özgü olayları, müşterileri ve maliyetleri var.</div>`}
 <div class="navrow">${btn(step?'back1':'home',step?'Geri':'Ana menü','quiet')}${btn(step===2?'start':'step',step===2?'Yolculuğa başla':'Devam et','primary','play')}</div>
 </section>`;
}
function startSame(retry=false){
 if(!retry)draft.name=draft.name.trim()||sectors[draft.ind].sample;
 g=retry?fresh(g.cfg,g.seed):fresh(draft);
 save();beep('start');renderGame();
 if(!retry)startTutorial();
 if(!storage)alertUser('Kayıt alanı kapalı. Bu sekmeyi açık tut.')
}

function chips(str){
 return (str||'').split(' ').filter(Boolean).map(tok=>{
 let k=tok[0],v=Number(tok.slice(1)),up=k==='b'?-v:v;
 return `<span class="change ${tone(up)}">${sign(v)}${fmt(v)}${'cb'.includes(k)?' bin ₺'+(k==='b'?'/ay gider':''):'rv'.includes(k)?' '+(k==='r'?'fiyat':'pay')+' puanı':' '+stats[k].toLocaleLowerCase('tr')}</span>`
 }).join('')
}
function bar(s,k){
 return `<div class="bar b${k}"><div>${icon(({p:'chip',d:'trend',t:'heart',e:'energy'})[k],16)}${stats[k]}<b>${s[k]}</b></div><div class="track"><i style="width:${s[k]}%"></i></div></div>`
}
function ledger(s){
 return `<div class="numbers"><div><span>Kasa</span><b class="${s.c<fixed(s,g.cfg,true)?'red':'gold'}">${money(s.c)}</b></div><div><span>Aylık satış</span><b>${money(s.rev)}</b></div><div><span>Müşteri</span><b>${fmt(s.qty)}</b></div></div><div class="meters">${['p','d','t','e'].map(k=>bar(s,k)).join('')}</div>`
}
function quickNav(){
 return `<div class="quick">${btn('journal','Günlük'+(g.a.pending.length?' ('+g.a.pending.length+')':''),'mini','book')}${btn('paths','Yollarım','mini','spark')}${btn('compare','Kıyasla','mini','trend')}${btn('details','Şirket','mini','grid')}</div>`
}
function office(scene,showActions=true){
 const s=g.a,m=g.log.length+1,sec=sectors[g.cfg.ind],active=!!g.puzzles[m]?.won;
 return `<aside>
 <div class="panel office">
 <div class="banner roomhead">${studioPic(s)}<div class="brandline"><span>${icon(sec.icon,24)}</span><div><h3>${esc(g.cfg.name)}</h3><small>${sec.name} · ${s.n} kişi · %${s.v} pay</small></div></div></div>
 ${dock()}${ledger(s)}
 ${showActions?`<div class="focus">
 <div class="line"><strong>Ayın odağı</strong><button data-act="desk" class="desk">${icon("people",14)} Ofis ve destekler ›</button><small>${money(fixed(s,g.cfg,true))} sabit gider</small></div>
 <div class="actions">${focusList.map(([l,ic],i)=>`<button data-act="focus:${i}" aria-pressed="${g.focus===i}" class="${g.focus===i?'on':''}">${icon(ic,20)}${l}</button>`).join('')}</div>
 <div class="effects">${chips(focusList[g.focus][2])}</div></div>`:''}
 </div>
 ${showActions?`<div class="extras"><button class="extra" data-act="mentors">${pixPortrait(g.expert??card(g).person,42)}<span>${g.expert!==null?experts[g.expert][0]+' seçildi':'Uzmana danış'}<small>${g.tokens} / 5 görüşme</small></span></button>
 ${[2,5,8,11].includes(m)?`<button class="extra teal" data-act="puzzle">${icon(active?'check':'grid',25)}<span>Atölye<small>${active?'Bağlantı kuruldu':'Bulmacayı çöz'}</small></span></button>`:`<button class="extra" data-act="goal">${icon('target',27)}<span>Hedefim<small>${goals[g.cfg.goal][0]}</small></span></button>`}</div>`:''}
 ${showActions?programTag():''}${quickNav()}</aside>`
}
function decision(ev){
 const s=g.a,m=g.log.length+1,sel=ev.options[g.choice],a=stateAtChoice(g,s,true);
 const person=experts[ev.person];
 let budgetRisk=sel&&preview(g,sel);
 const due=s.pending.filter(i=>i.month===m);
 return `<section class="panel decision">
 <div class="line"><div class="tag">${m===12?'DEMO GÜNÜ':ev.topics?'GÜNDEMİNİ SEÇ':ev.id.includes('-')?'SEKTÖR KARARI':'KURUCU KARARI'}</div><span class="market">${icon('trend',14)} ${climate(g)[0]}</span></div>
 ${ev.topics?agendaView(ev):'<h2>'+ev.title+'</h2>'}<p class="story">${ev.body}</p>
 ${promiseBar(ev)}
 ${canTrade(g)?`<button class="rescue negotiate" data-act="trade">${icon('coin',18)} ${g.draftDeal?'Yatırım şartlarını düzenle':'Yatırımcıyla pazarlık yap'} <b>›</b></button>`:''}
 ${queuedActions()}
 ${due.map(d=>`<div class="pending">${icon('book',14)} ${d.pilot?pilotStatus(d,s):'Bu ay sonuçlanıyor · '+d.title}</div>`).join('')}
 ${g.expert!==null?`<div class="tip">${pixPortrait(g.expert,40)}<div><strong>${experts[g.expert][0]} · ${experts[g.expert][1]}</strong><div class="effects">${chips(experts[g.expert][3])}${g.expert===ev.person&&ev.options.some(o=>o.risk)?'<span class="green">+8 şans</span>':''}</div></div><button data-act="deselect" aria-label="Uzmanı kaldır">${icon('close',15)}</button></div>`:''}
 <div class="options">${ev.options.map((o,i)=>{
 let prob=o.risk?chance(a,o.risk,g.expert===ev.person):0;
 return `<button class="choice ${i===g.choice?'on':''}" data-act="choice:${i}" aria-pressed="${i===g.choice}"><span class="letter">${'ABCDEFG'[i]}</span><div><strong>${o.label}</strong><div class="effects">${chips(o.now)}${o.wage?'<span class="red">+'+o.wage+' bin ₺/ay maaş</span>':''}${o.morale?'<span class="green">+'+o.morale+' moral</span>':''}${o.pilot?'<span class="gold">%'+o.pilot.target+' hedef · '+money(o.pilot.pay)+'</span>':''}${!o.follow?`<span class="proofkind ${proofOf(o)===dueNow()?.kind?'needed':''}">${icon('book',13)} ${proofNames[proofOf(o)]}</span>`:''}${o.risk?`<span class="gold">%‎${prob} şans · ${stats[o.risk]}</span>`:o.story?'<span class="lilac">Takip olayı</span>':''}</div></div>${i===g.choice?icon('check',18):''}</button>`
 }).join('')}</div>
 ${sel?.pilot?pilotTerms(sel.pilot):''}
 ${sel?.follow&&g.dynamic?'<div class="future">Teslim ödülü için hedef puanı ve belgeyi birlikte tamamla. Eksik kalırsa 3 enerji daha harcayıp kapsamı daraltırsın. Teslim ödülü ve 9 puanlık güven cezası uygulanmaz.</div>':''}
 ${sel?.story?`<div class="future"><b>${m<12?names[Math.min(11,m+1)]+' ayında':'Sahnede'}${sel.risk?' başarılı olursan':''}</b> ${chips(sel.later)} ${sel.risk?'<br><b>Aksi halde</b> '+chips(sel.bad):''}</div>`:''}
 ${(s.c<fixed(s,g.cfg,true)*2||g.rescue||budgetRisk?.c<=0)&&s.v>=22?`<button class="rescue ${g.rescue?'on':''}" data-act="rescue">${icon(g.rescue?'check':'coin',17)} ${g.rescue?'Ek yatırım seçili · Vazgeç':'100 bin ₺ ek yatırım al · 12 puan pay ver'}</button>`:''}
 ${budgetRisk&&(budgetRisk.c<=0||budgetRisk.e<=0)?'<div class="pending red">Satış ve bekleyen sonuçlar hariç, kasa ya da enerji tükenebilir.</div>':''}
 <div class="navrow"><span class="muted">${sel?'Kararını değiştirebilirsin.':'Bir seçenek işaretle.'}</span><button class="btn primary" data-act="resolve" ${!sel?'disabled':''}>${icon('check',18)} ${m===12?'Sahneye çık':'Ayı tamamla'}</button></div></section>`
}
function statsDelta(l){let s=l.a.state;return ['p','d','t','e','n','v','r','b'].filter(k=>s[k]!==l.before[k]).map(k=>chips(k+round(s[k]-l.before[k]))).join(' ')}
function ledgerDetail(l){
 const a=l.a,s=a.state;
 return `<div class="account">
 <div class="line"><span>Ücretli müşteri</span><b>${fmt(l.before.qty)} <span class="green">+${fmt(a.newQty)}</span> <span class="red">−${fmt(a.lost)}</span> = ${fmt(s.qty)}</b></div>
 <div class="line"><span>Satış geliri</span>${delta(s.rev)}</div><div class="line"><span>Hizmet maliyeti</span>${delta(-a.variable)}</div><div class="line"><span>Sabit giderler</span>${delta(-a.cost)}</div><div class="line"><strong>Faaliyet sonucu</strong>${delta(s.profit)}</div>
 <div class="line"><span>Kararlar, destek ve diğer işlemler</span>${delta(a.other)}</div>
 <div class="line total"><strong>Kasadaki değişim</strong>${delta(round(s.c-l.before.c))}</div></div>`
}
function newsText(l){
 return l.a.news.map(n=>`<div class="news"><strong>${icon('spark',16)} ${n.title} · ${n.outcome?({missed:'Kabul edilmedi',partial:'Kısmi ödeme',accepted:'Tam ödeme'})[n.outcome]:n.passed===false?'Aksilik':n.passed?'Başarılı':'Sonuç'}</strong><p>${n.story}</p><div class="effects">${chips(n.effects)}</div></div>`).join('')
}
function receipt(){
 const l=g.log.at(-1),s=g.a;
 return `<section class="panel receipt decision"><div class="tag">${names[l.m-1].toLocaleUpperCase('tr')} · AY SONU</div>
 <h2>${s.c<=0?'Kasa boşaldı':s.e<=0?'Ekibin yoruldu':l.m===12?'Alkışlar ekibine!':s.profit>0&&l.before.profit<=0?'Kâra geçtin!':l.before.qty===0&&s.qty>0?'İlk satış geldi!':l.title}</h2>
 <p class="story">${l.label} · ${focusList[l.focus][3]}${l.mentor!==null?' · '+experts[l.mentor][0]+' ile görüştün':''}${l.played?' · Atölyeyi tamamladın':''}${l.rescue?' · Ek yatırım aldın':''}</p>
 <div class="effects">${statsDelta(l)}</div>
 ${projectNews(l)}${newsText(l)}${recapOps(l)}<p class="recap">${recap(l)}</p>
 ${s.pending.filter(n=>n.origin===l.m).map(n=>`<div class="pending">${n.pilot?pilotStatus(n,s):'Bu kararın devamı '+names[n.month-1]+' ayında gelecek.'}</div>`).join('')}
 ${ledgerDetail(l)}
 <div class="note">Ortak ofis bu ay sabit giderini ${money(l.a.office)} azalttı. İki senaryo arasındaki toplam kasa farkı ${delta(round(s.c-g.b.c))}.</div>
 <div class="navrow">${btn('rewind:'+(l.m-1),'Kararı değiştir','quiet')}${btn('next',over(g)?(s.e>0&&s.c>0?'Jüriye çık':'Raporu gör'):names[l.m]+' ayına geç','primary','play')}</div></section>`
}
function renderGame(keep=false){
 if(g.phase==='jury'){juryPage();return}
 if(g.phase==='end'){finish();return}
 if(!keep)screen('play');else topbar();
 const ev=g.phase==='turn'?card(g):null;
 main.innerHTML=`<div class="game ${ev?'playing':'settled'}">${office(ev?ev.scene:g.log.at(-1).scene,!!ev)}${ev?decision(ev):receipt()}</div>`;
 if(!keep)window.scrollTo(0,0)
}
function mentors(){
 let ev=card(g);
 let list=[ev.person,...experts.map((_,i)=>i).filter(i=>i!==ev.person)];
 modal('TEKMER uzmanları',`<p>Bu ay bir uzman seçebilirsin. Her uzman yılda bir kez destek verir. Ayı tamamladığında bir görüşme kullanırsın.</p><div class="line"><span class="gold">${g.tokens} görüşme kaldı</span>${g.expert!==null?btn('deselect','Seçimi kaldır','mini'):''}</div><div class="advisors">${list.map(i=>{
 const [name,role,advice,buff]=experts[i],used=g.used.includes(i);
 return `<button data-act="expert:${i}" class="advisor ${i===g.expert?'on':''}" ${used||!g.tokens?'disabled':''}>${pixPortrait(i,52)}<div><strong>${name}</strong> <small>${role}</small><div class="effects">${used?'Görüşüldü':chips(buff)}</div><small class="block">${mentorship[i]} · ${proofNames[mentorProof[i]]}</small>${i===ev.person?'<small class="gold">Bu ayın uzmanı'+(ev.options.some(o=>o.risk)?' · +8 şans':'')+'</small>':''}</div></button>`}).join('')}</div><p class="muted">Uzmanlar kurgusal oyun karakterleridir. Tüm öneriler oyun kurallarıyla oluşturulur.</p>`,true)
}
function mentorDetail(i){
 const [name,role,advice,buff]=experts[i],ev=card(g),a=g.a;
 const context=a.e<32?'Ekibin yorulmuş, mola vererek başla.':a.c<fixed(a,g.cfg,true)*1.5?'Kasan daralıyor. Bu ay ek iş almayı düşün.':a.p<30?'Ürün puanını 30’a taşırsan satışa dönüşüm belirgin biçimde artar.':a.d<40?'Talep geride kalmış. Satışa zaman ayırırsan yeni müşteri kazanabilirsin.':a.t<50?'Güven puanın düşük. Destek, müşteri kaybını yavaşlatabilir.':'Hedefini unutma. '+goals[g.cfg.goal][1];
 modal(name+' · '+role,`<div class="consult">${pixPortrait(i,100)}<p>“${advice}”</p></div><p>${context}</p><p>Görüşme çıktısı · <strong>${mentorship[i]}</strong><br>Panodaki belge · ${proofNames[mentorProof[i]]}</p><div class="note">${chips(buff)} ${i===ev.person&&ev.options.some(o=>o.risk)?'<span class="gold">Başarı şansına +8 puan</span>':''}</div><div class="navrow">${btn('mentors','Tüm uzmanlar','quiet')}${btn('use:'+i,'Bu ay birlikte çalış','primary','check')}</div>`)
}

function details(){
 const s=g.a,sec=sectors[g.cfg.ind],f=fixed(s,g.cfg,true),m=g.log.length+1;
 modal('Şirket defteri',`<h3>${esc(g.cfg.name)} · ${sec.name}</h3><p>${sec.product}</p>
 ${[['Başlangıç',stages[g.cfg.stage]+' · '+money(budgets[g.cfg.fund])],['İlk müşteri',customers[g.cfg.audience][0]],['Pazar',markets[g.cfg.market][0]],['Maaşlar',money(salary(s))],['Ekip ve kurucu payı',s.n+' kişi · %'+s.v],['Aylık birim satış',fmt(sec.price*s.r/100)+' ₺'],['Brüt kâr marjı','%'+Math.round(sec.margin*100)],['Aylık sabit gider',money(f)],['Satışsız nakit ömrü',fmt(round(s.c/f))+' ay'],['Toplam satış',money(s.total)]].map(([a,b])=>`<div class="line item"><span>${a}</span><b>${b}</b></div>`).join('')}
 <div class="note"><b>${goals[g.cfg.goal][0]} hedefi</b> · ${goals[g.cfg.goal][1]}</div>
 ${dealHistory(g)}
 <details><summary>Oyun ekonomisi nasıl çalışıyor?</summary><p>Talep yeni müşteri getirir. Ürün 30 puanın altında kalırsa satış potansiyelinin %34’ü kullanılır. Güven ve ürün kalitesi müşteri kaybını azaltır. Zam birim geliri artırırken müşteri kazanmayı zorlaştırır. Yüksek enerji üretimi destekler.</p><p>Her ay 16 bin ₺ işletme gideri, ekip için ${short(salary(s))} ve sektör için ${sec.extra} bin ₺ gider var. TEKMER senaryosunda 6 bin ₺ ortak ofis indirimi uygulanır. Diğer düzenli gider değişimleri toplamı ${short(s.b)}. Sabit gider en az 10 bin ₺ olur. Fiyat puanı başlangıç birim fiyatının yüzdesidir.</p><p>Her ek ekip üyesi üretimi ve satış kapasitesini artırır. Aylık enerji kaybı ekip boyutuna göre 1–6 puan, talep kaybı ise 2–4 puandır. Güvenin en az 70 ise talep daha yavaş düşer. Dört temel gösterge 0–100 arasındadır. Ürün her ay 1 puan bakım gerektirir. Kurucunun yanındaki her kişi bunu 1 puan dengeler. Dar, dengeli ve canlı pazarda pazar potansiyeli sırasıyla %71, %86 ve %100 oranında kullanılır.</p></details>
 ${m<=12?'<p class="muted">'+names[m-1]+' · '+climate(g)[0]+' · Satış potansiyeli ×'+fmt(climate(g)[1])+'</p>':''}`)
}
function journal(){
 modal('Karar günlüğü',`${g.a.pending.length?'<h3>Beklenen gelişmeler</h3>'+g.a.pending.map(n=>`<div class="pending">${n.pilot?pilotStatus(n,g.a):names[n.month-1]+' · '+n.title}</div>`).join(''):''}
 ${!g.log.length?'<p>İlk ayını tamamladığında kararların ve sonuçları burada görünecek.</p>':'<p>Farklı bir karar denemek için istediğin aya geri dön. Aynı piyasa koşulları korunur.</p>'}
 ${[...g.log].reverse().map(l=>`<details><summary>${names[l.m-1]} · ${l.title}</summary>${l.reason?'<p>'+esc(l.reason)+'</p>':''}<h3>${l.label}</h3><p>${focusList[l.focus][3]}${l.mentor!==null?' · '+experts[l.mentor][0]:''}${l.played?' · Atölye':''}${l.rescue?' · Ek yatırım':''}</p><div class="effects">${statsDelta(l)}</div>${projectNews(l)}${newsText(l)}${recapOps(l)}${ledgerDetail(l)}${btn('rewind:'+(l.m-1),'Bu aya geri dön','mini','pen')}</details>`).join('')}`)
}
function chart(){
 const key=tabKey==='cash'?'c':tabKey==='rev'?'rev':'qty',cash=key!=='qty';
 const points=[g.log[0]?.before||g.a,...g.log.map(l=>l.a.state)].map(s=>s[key]),other=[points[0],...g.log.map(l=>l.b.state[key])];
 const lo=Math.min(0,...points,...other),hi=Math.max(1,...points,...other),x=i=>40+i*505/Math.max(points.length-1,1),y=v=>137-118*(v-lo)/(hi-lo);
 const line=(series,color,dash)=>`<polyline points="${series.map((v,i)=>x(i)+','+y(v)).join(' ')}" fill="none" stroke="${color}" stroke-width="3" stroke-linejoin="round" stroke-dasharray="${dash}"/>${series.map((v,i)=>`<circle r="3.6" fill="${color}" cx="${x(i)}" cy="${y(v)}"><title>${i?names[i-1]:'Başlangıç'} · ${cash?money(v):fmt(v)}</title></circle>`).join('')}`;
 return `<div class="chart"><div class="charttabs">${[['cash','Kasa'],['rev','Aylık satış'],['qty','Müşteri']].map(([k,t])=>btn('chart:'+k,t,'mini '+(tabKey===k?'on':''))).join('')}</div>
 <svg viewBox="0 0 570 165" role="img" aria-label="İki senaryonun aylık değişimi">
 ${[hi,(lo+hi)/2,lo].map(v=>`<path d="M40 ${y(v)}H551" stroke="#49406c"/><text x="34" y="${y(v)+4}" text-anchor="end">${Math.round(v)}</text>`).join('')}
 <path d="M40 ${y(0)}H551" stroke="#8880ae" stroke-width="1.2"/>${line(other.slice(0,stopAt()+1),'#bf9afa','5 4')}${stopAt()<other.length-1?`<path d="M${x(stopAt())} 14V137" stroke="#fdc477" stroke-dasharray="3 4"/><polyline points="${other.slice(stopAt()).map((v,i)=>x(i+stopAt())+','+y(v)).join(' ')}" fill="none" stroke="#ffce8b" stroke-width="3" stroke-dasharray="2 5"/>`:''}${line(points,'#6eebcb','none')}
 ${points.map((v,i)=>`<text x="${x(i)}" y="158" text-anchor="middle">${i?names[i-1].slice(0,3):'İlk'}</text>`).join('')}</svg>
 <div class="legend"><span class="green">● TEKMER ile</span><span class="lilac">● Bağımsız</span>${stopAt()<other.length-1?'<span class="gold">● Varsayımsal</span>':''}<span>${cash?'Bin ₺':'Kişi / kurum'}</span></div></div>`
}
function table(){
 const s=g.a,b=g.b;
 return `<div class="comparegrid"><b>Gösterge</b><b class="green">TEKMER ile</b><b class="lilac">Bağımsız</b>
 ${[['Kasa',money(s.c),money(b.c)],['Toplam satış',money(s.total),money(b.total)],['Son ay kârı',money(s.profit),money(b.profit)],['Müşteri',fmt(s.qty),fmt(b.qty)],['Ürün / Güven',s.p+' / '+s.t,b.p+' / '+b.t],['Enerjinin ilk tükenişi',s.tired?names[s.tired-1]:'Yok',b.tired?names[b.tired-1]:'Yok'],['İlk nakit açığı',s.gap?names[s.gap-1]:'Yok',b.gap?names[b.gap-1]:'Yok']].map(v=>v.map(w=>'<span>'+w+'</span>').join('')).join('')}</div>`
}
function modelNote(){
 return `<p class="muted">Olayları TEKMER yolundaki durum belirler. Bağımsız ekip aynı kararları, ekip planını ve piyasa koşullarını kullanır. Bağımsız yolda aylık 6.000 ₺ ofis indirimi, uzman etkileri, atölye bonusları ve üç aylık proje maliyetleri ile ödülleri yoktur. Farklı puanlar aynı kararın sonucunu değiştirebilir. Bağımsız ekipte kasa veya enerji tükenirse sonraki dönem yalnızca bir varsayımdır. ${stopNote()}</p><p class="muted">Bu karşılaştırma kurgusal bir oyun modelidir. Gerçek TEKMER hizmeti, finansal tahmin veya destek garantisi içermez.</p>`
}
function compare(){
 const diff=round(g.a.c-g.b.c);
 modal('Aynı kararlar, iki yol',`<div class="line"><span>Kasa farkı</span>${delta(diff)}</div>${chart()}${table()}
 <div class="note">${g.log.length} ay · ${money(decompose(g).desk)} ofis avantajı · ${g.used.length} görüşme · ${g.log.filter(l=>l.played).length} atölye</div>${waterfall()}${modelNote()}`)
}
function finish(){
 screen('end');
 const s=g.a,score1=score(g),ok=s.c>0&&s.e>0&&g.log.length===12,hit=ok&&mission(g);
 const caption=!ok?(s.c<=0?'Nakit tükendi':'Ekip tükendi'):hit?'Hedefe ulaştın!':'Demo Günü tamamlandı';
 const tip=s.c<=0?'Bir önceki ayı yeniden oyna. Ek iş veya yatırım seçeneğini kullanarak sabit giderlerini karşılamayı dene.':s.e<40?'Enerji düştüğünde yeni bir taahhüt vermeden önce mola planla. Küçük bir ekipte tüm işleri aynı anda yürütmek zor.':s.p<70?'Kullanıcının zorlandığı tek adımı seç. Bir sonraki sürümde sadece o adımı iyileştirip yeniden ölç.':s.t<70?'Müşterilerini dinle. Destek talebi açan üç müşteriyi geri ara ve tekrar eden sorunları sırala.':s.profit<25?'Yeni bir işe alımdan önce birim gelirini ve hizmet maliyetini gözden geçir. Farklı paketleri küçük bir grupta sına.':s.d<74?'Mevcut müşterilerinden tanıştırma iste. Hangi kanaldan düzenli satış geldiğini iki hafta boyunca izle.':'En iyi satış kanalını seç. Bütçeyi artırmadan önce yeni müşterilerin ikinci ayda kalıp kalmadığını ölç.';
 const best=g.log.reduce((l,r)=>l.a.state.profit>r.a.state.profit?l:r);
 const maybe=g.log.filter(l=>l.mentor!==null).map(l=>experts[l.mentor][1]);
 main.innerHTML=`<div class="ending"><div class="panel finalone">
 <div class="banner">${panorama(ok?5:4)}<div class="brandline"><div><small>${esc(g.cfg.name)} · ${g.log.length} ay · ${sectors[g.cfg.ind].name}</small><h2>${caption}</h2></div></div></div>
 <div class="finalbody"><div class="score"><b>${score1}<small> / 100</small></b><span>${!ok?'Yeniden dene':score1>=90?'Haliç yıldızı':score1>=75?'Deneyimli kurucu':'Cesur kurucu'}</span></div>
 <div class="note"><strong>${goals[g.cfg.goal][0]} · ${hit?'Başarılı':'Hedef tamamlanmadı'}</strong><p>${goals[g.cfg.goal][1]}</p></div>
 ${ledger(s)}
 <p>En iyi faaliyet sonucun ${names[best.m-1]} ayında ${delta(best.a.state.profit)} oldu. Yolu %${s.v} kurucu payı ve ${s.n} kişilik ekiple bitirdin.</p>
 ${jurySummary()}${dealHistory(g)}<h3>Bir sonraki adımın</h3><p>${tip}</p>
 <details><summary>Puan nasıl hesaplandı?</summary><p>Ürün 17, talep 14, güven 15, enerji 12, kurucu payı 8, aylık satış 12, faaliyet sonucu 8, hedef 10 ve geçen süre 4 puan kazandırabilir. Jüride her doğru cevap 2 puan ekler. Toplam en fazla 100. Kasa veya enerji biterse 24 puan düşülür.</p></details></div></div>
 <section class="panel finaltwo"><div class="tag">TEKMER SİMÜLASYONU</div><h2>Tek başına olsaydın?</h2><div class="line"><span>Kasadaki fark</span>${delta(round(s.c-g.b.c))}</div>
 ${chart()}${table()}<p>${money(decompose(g).desk)} ortak ofis avantajı · ${g.used.length} görüşme · ${g.log.filter(l=>l.played).length} atölye</p>${maybe.length?'<p>Danıştığın alanlar · '+maybe.join(', ')+'</p>':''}
 ${waterfall()}${modelNote()}${programHistory()}</section><details open class="after"><summary>Girişimin için ilk 30 gün</summary>${road()}${realBridge(true)}</details>
 <div class="endbuttons row">${btn('setup','Yeni oyun','primary','play')}${btn('retry','Baştan dene','','spark')}${btn('paths','Yollarım','','trend')}${btn('journal','Günlük','','book')}${btn('founder','Kurucu raporu','','book')}${btn('report','Veriler · CSV','','trend')}${btn('badges','Başarımlar','','trophy')}</div></div>`
}
function download(){
 const out=[['GİRİŞİM MACERASI','Haliç AI TEKMER'],[g.cfg.name,sectors[g.cfg.ind].name,stages[g.cfg.stage],money(budgets[g.cfg.fund])],['Hedef',...goals[g.cfg.goal]],['Puan',score(g)],['Kurucu payı',g.a.v+'%'],['Sektör göstergesi',tracks[g.cfg.ind].kpi],['Tutulan söz',g.a.clientWins],['Jüri',g.jury.filter(a=>a.ok).length],['Göstergeler','Ürün','Talep','Güven','Enerji'],['Son puanlar',g.a.p,g.a.d,g.a.t,g.a.e],[],['Ay','Olay','Karar','Odak','Uzman','Atölye','Ek yatırım','Takip sonucu','Kasa (₺)','Bağımsız kasa (₺)','Satış (₺)','Bağımsız satış (₺)','Faaliyet sonucu (₺)','Müşteri','Bağımsız müşteri','Pay (%)','Enerji','Kalite (%)','Rakip baskısı','Tutulan söz','Ofis (₺)','Satış katkısı farkı (₺)','Sabit gider etkisi (₺)','Diğer fark (₺)'],...g.log.map(l=>[names[l.m-1],l.title,l.label,focusList[l.focus][0],l.mentor===null?'':experts[l.mentor][1],l.played?'Evet':'',l.rescue?'Evet':'',l.a.news.map(n=>n.story).join(' '),...[l.a.state.c,l.b.state.c,l.a.state.rev,l.b.state.rev,l.a.state.profit].map(n=>Math.round(n*1000)),l.a.state.qty,l.b.state.qty,l.a.state.v,l.a.state.e,l.a.impact.kpi,l.a.state.pressure,l.a.state.clientWins,...Object.values(moneyParts(l)).map(n=>Math.round(n*1000))]),[],['Kurgu oyun modelidir. Gerçek destek veya gelir tahmini sunmaz.'],['Bağımsız yol aynı kararları ofis indirimi, proje, uzman ve atölye etkileri olmadan hesaplar.']];
 const file=new Blob(['\uFEFF',out.map(row=>row.map(x=>typeof x==='number'?x:'"'+(/^[\s=+@-]/.test(x)?"'":"")+String(x).replaceAll('"','""')+'"').join(';')).join('\r\n')],{type:'text/csv;charset=utf-8;'});
 const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download='Girisim-Macerasi-Rapor.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}

// Bağlantı atölyesi. Her pano tam bağlı bir ağacın döndürülmüş parçalarından oluşur.
function rotate(v){return (v<<1&15)|(v>>3)}
function network(size,seed){
 let b=Array(size*size).fill(0),pool=[0],seen=new Set([0]),idx=0;
 const r=()=>rng(seed,idx++);
 while(pool.length){
 let k=pool[Math.floor(r()*pool.length)];
 let ds=[k>=size?k-size:-1,k%size!==size-1?k+1:-1,k<b.length-size?k+size:-1,k%size?k-1:-1],ls=ds.map((p,i)=>i).filter(i=>ds[i]>=0&&!seen.has(ds[i]));
 if(!ls.length){pool.splice(pool.indexOf(k),1);continue}
 let i=ls[Math.floor(r()*ls.length)],j=ds[i];b[k]|=1<<i;b[j]|=1<<((i+2)%4);pool.push(j);seen.add(j)
 }
 return {size,solution:b,tiles:b.map(v=>{let n=Math.floor(r()*4);while(n--)v=rotate(v);return v}),moves:0,won:false}
}
function connected(p){
 const {tiles:b,size:n}=p,hits=new Set([0]);
 for(const k of hits)[k-n,k%n<n-1?k+1:-1,k+n,k%n?k-1:-1].forEach((j,i)=>{if((b[k]&(1<<i))&&(b[j]&(1<<((i+2)%4))))hits.add(j)});
 return hits
}
function puzzle(i){
 const m=g.log.length+1;
 if(![2,5,8,11].includes(m)||g.phase!=='turn')return;
 const p=g.puzzles[m]??=network(m<8?3:4,g.seed+m);
 if(!p.won&&i!==undefined){
 if(i==='hint'){let j=p.tiles.findIndex((t,l)=>p.solution[l]!==t);if(j!==-1)p.tiles[j]=p.solution[j]}
 else p.tiles[i]=rotate(p.tiles[i]);
 p.moves++;
 }
 const hits=connected(p);
 if(hits.size===p.tiles.length&&!p.won){p.won=true;beep('win')}
 save();
 modal('Bağlantı atölyesi',`<p>${p.won?'Tüm istasyonlar bağlı. Bu ay 6 talep ve 4 güven puanı kazandın.':'Parçalara dokunarak döndür. Sol üstteki kaynaktan tüm ekibe bağlantı kur. Hamle sınırı yok.'}</p>
 <div class="line"><b class="green">${hits.size} / ${p.tiles.length} bağlı</b><span>${p.moves} hamle</span></div>
 <div class="puzzle" style="--n:${p.size}">${p.tiles.map((t,j)=>`<button data-act="tile:${j}" aria-label="${j+1}. parçayı döndür" ${p.won?'disabled':''} class="${hits.has(j)?'lit':''}"><svg viewBox="0 0 60 60" stroke="currentColor" stroke-width="6">${['V0','H60','V60','H0'].map((d,k)=>t&(1<<k)?'<path d="M30 30'+d+'"/>':'').join('')}<rect x="21" y="21" width="18" height="18" fill="${j===0?'#ffce52':'#201a3d'}" /></svg></button>`).join('')}</div>
 <div class="navrow">${p.won?'<b class="green">Ağ tamamlandı</b>':btn('hint','Bir parçayı düzelt','mini','spark')}${btn('close',p.won?'Bonusu al':'Sonra devam et','primary')}</div>`);
 if(i!==undefined&&i!=='hint')dlg.querySelector('[data-act="tile:'+i+'"]')?.focus({preventScroll:true});
 if(p.won)renderGame(true)
}
function startConfirm(){
 if(g&&g.log.length)modal('Yeni oyun',`<p>${esc(g.cfg.name)} için şu anki yolunu saklayıp yeni bir oyun başlatabilirsin. Başarımların korunur.</p><div class="navrow">${btn('close','Vazgeç','quiet')}${btn('confirm','Kaydı değiştir','mini')}${otherPaths.length<4?btn('keepNew','Sakla ve başla','primary'):'<small>Kayıt alanın dolu.</small>'}</div>`);
 else startSame()
}
function commitSelection(){save();renderGame(true)}
function action(command){
 const [k,x,y]=command.split(':'),i=Number(x);
 if(!['sound','tile','next','start','confirm','resolve'].includes(k))beep();
 if(studioAction(k,x,y))return;
 switch(k){
 case 'close':dlg.close();break;
 case 'sound':sound=!sound;write('sound',sound);beep('start');topbar();alertUser(sound?'Ses efektleri açık':'Ses efektleri kapalı');break;
 case 'full':(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>alertUser('Tarayıcın tam ekrana izin vermiyor.'));break;
 case 'home':home();break;
 case 'setup':setup(true);break;
 case 'help':help();break;
 case 'tutorial':startTutorial();break;
 case 'lesson':showLesson(i);break;
 case 'tryFocus':practice.focus=i;showLesson(1,command);break;
 case 'tryChoice':practice.choice=i;showLesson(2,command);break;
 case 'tryMonth':if(practice.choice!==null)showLesson(3);break;
 case 'badges':showAwards();break;
 case 'pick':draft[x]=+y;setup();break;
 case 'random':{let a=['Kıvılcım','Yelken','Pera','Tohum','Galata','Denge','Kuzey','Yakamoz','Çınar','Rota','Prizma','Ritim','Duru','Mercan','İleri','Liman','İvme'];a=a.filter(n=>n!==draft.name);draft.name=a[Math.floor(Math.random()*a.length)];$('#brand').value=draft.name;break}
 case 'step':step=Math.min(2,step+1);setup();window.scrollTo(0,0);break;
 case 'back1':step=Math.max(0,step-1);setup();window.scrollTo(0,0);break;
 case 'start':startConfirm();break;
 case 'keepNew':if(saveAside(g)){dlg.close();startSame()}break;
 case 'confirm':dlg.close();startSame();break;
 case 'resume':renderGame();break;
 case 'focus':g.focus=i;commitSelection();break;
 case 'topic':{
  if(g.phase!=='turn')return;
  const ev=card(g);
  if(!ev.topics?.some(t=>t.id===x)||ev.id===x)return;
  g.topic=x;g.choice=null;commitSelection();
  main.querySelector('[data-act="topic:'+x+'"]')?.focus({preventScroll:true});break
 }
 case 'choice':g.choice=i;commitSelection();break;
 case 'rescue':g.rescue=!g.rescue;g.choice=null;if(g.draftDeal&&!dealOption(g))g.draftDeal=null;commitSelection();break;
 case 'mentors':mentors();break;
 case 'expert':mentorDetail(i);break;
 case 'use':g.expert=i;dlg.close();commitSelection();break;
 case 'deselect':g.expert=null;dlg.close();commitSelection();break;
 case 'resolve':if(g.choice===null||g.phase!=='turn')return;resolve(g);unlock();save();beep(g.a.c<=0||g.a.e<=0?'fail':'win');renderGame();break;
 case 'next':if(g.phase!=='receipt')return;next(g);if(g.phase==='end'){recordEnd()}else beep();save();renderGame();break;
 case 'details':case 'goal':details();break;
 case 'journal':journal();break;
 case 'rewind':forkAsk(i);break;
 case 'compare':compare();break;
 case 'chart':tabKey=x;$('.chart').outerHTML=chart();break;
 case 'retry':forkAsk(0);break;
 case 'projects':projects();break;
 case 'project':g.program=i;dlg.close();commitSelection();break;
 case 'skipProject':g.program=null;dlg.close();commitSelection();break;
 case 'founder':founderCard();break;
 case 'report':download();break;
 case 'puzzle':puzzle();break;
 case 'tile':beep('rotate');puzzle(i);break;
 case 'hint':puzzle('hint');break;
 }
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-act]');
 if(el&&!el.disabled){action(el.dataset.act);return}
 if(e.target===dlg){let r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close()}
});
document.addEventListener('input',e=>{if(e.target.id==='pitchPlan'){g.pitchPlan=e.target.value;save()}if(e.target.id==='mentorAsk'){g.mentorAsk=e.target.value;save()}if(e.target.id==='brand')draft.name=e.target.value});
document.addEventListener('fullscreenchange',topbar);
document.addEventListener('keydown',e=>{
 if(dlg.open||e.repeat||e.altKey||e.ctrlKey||e.metaKey)return;
 if(e.target.id==='brand'){if(e.key==='Enter')action('step');return}
 if(e.key==='Escape'&&view!=='home')home();
 if(view==='play'&&g.phase==='turn'&&/^[1-7]$/.test(e.key)&&Number(e.key)<=card(g).options.length)action('choice:'+(Number(e.key)-1));
});
otherPaths=read('paths',[]);
home();
