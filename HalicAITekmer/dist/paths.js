// Ayrı zaman çizgileri ve destek kalemlerinin aynı koşullarda kıyaslanması.
let otherPaths=[];
function archiveWrite(a){
 try{localStorage.setItem('gm_v2_paths',JSON.stringify(a));otherPaths=a;return true}
 catch{storage=false;otherPaths=a;alertUser('Tarayıcı kayıt alanı dolu. Yeni yol bu oturumda saklanıyor.');return false}
}
function recordEnd(){
 records=records.filter(r=>r.seed!==g.seed||r.score>score(g));
 if(!records.some(r=>r.seed===g.seed))records.push({name:g.cfg.name,ind:g.cfg.ind,month:g.log.length,score:score(g),seed:g.seed});
 records.sort((a,b)=>b.score-a.score);records=records.slice(0,5);write('records',records);unlock();beep('win')
}
const isRelative=(a,b)=>a&&b&&a.seed===b.seed&&JSON.stringify(a.cfg)===JSON.stringify(b.cfg);
function saveAside(game){
 if(!game||!game.log.length)return true;
 if(otherPaths.length>=4){pathsMenu('Dört kayıt da dolu. Yeni bir yol açmak için kayıtlarından birini kaldır.');return false}
 archiveWrite([clone(game),...otherPaths]);return true
}
function forkAsk(i){
 if(!g.log[i])return;
 if(otherPaths.length>=4){pathsMenu('Dört kayıt da dolu. Yeni bir yol açmak için kayıtlarından birini kaldır.');return}
 modal('Yeni bir yol aç',`<p>${names[i]} ayının başına dön. İlk yolun <strong>Yollarım</strong> bölümünde saklanacak. Kuruluş koşulları, piyasa ve şans değerleri aynı kalacak.</p>
 <div class="note">${esc(g.cfg.name)} · ${g.log.length} ay · ${money(g.a.c)}<br>Önceki kararın · ${g.log[i].label}</div>
 <div class="navrow">${btn('close','Vazgeç','quiet')}${btn('fork:'+i,'Yeni yolu oyna','primary','spark')}</div>`)
}
function fork(i){
 if(!g.log[i]||!saveAside(g))return;
 rewind(g,i);
 g.branch=names[i]+' dönüşü';g.branchMonth=i+1;
 dlg.close();save();renderGame()
}
function pathsMenu(warn=''){
 modal('Yollarım',`${warn?`<p class="gold">${warn}</p>`:''}
 <p>Geçmiş bir ayı yeniden oyna. Eski yolun burada korunur. Kayıtlar arasında geçiş yaptığında açık yolun da saklanır.</p>
 ${g?`<div class="note"><div class="line"><strong>${esc(g.cfg.name)} · Şu an</strong><span>${g.log.length} ay · ${money(g.a.c)}</span></div>
 ${g.log.length?`<p>Hangi aydan başlamak istersin?</p><div class="monthpick">${g.log.map(l=>btn('rewind:'+(l.m-1),names[l.m-1],'mini')).join('')}</div>`:'<p>Bir ayı tamamladığında geri dönebilirsin.</p>'}</div>`:''}
 <h3 class="spacer">Saklanan yollar · ${otherPaths.length}/4</h3>
 ${otherPaths.map((r,i)=>`<div class="saved">
 <div><b>${esc(r.cfg.name)} · ${r.log.length} ay</b><small>${r.branch||'İlk yol'} · ${money(r.a.c)} · %${r.a.v} pay</small><small>${r.log.at(-1)?.label||sectors[r.cfg.ind].name}</small></div>
 <div class="row">${isRelative(r,g)&&g.log.length&&r.log.length?btn('versus:'+i,'Kıyasla','mini','trend'):''}${btn('swap:'+i,'Bu yola geç','mini','play')}${iconbtn('forgetAsk:'+i,'close','Bu kaydı kaldır')}</div></div>`).join('')||'<p class="muted">Henüz ayrılan yol yok.</p>'}
 <div class="navrow">${g?btn('compare','TEKMER etkisi','mini','trend'):''}${btn('close','Kapat','quiet')}</div>`,true)
}
function changeRoad(i){
 const target=otherPaths[i];if(!target)return;
 const saved=otherPaths.slice();
 if(g)saved[i]=clone(g);else saved.splice(i,1);
 archiveWrite(saved);g=clone(target);save();dlg.close();renderGame()
}
function pathCompare(i){
 const r=otherPaths[i];if(!isRelative(g,r))return;
 let count=Math.min(r.log.length,g.log.length);
 let a=g.log[count-1].a.state,b=r.log[count-1].a.state;
 let different=g.log.slice(0,count).findIndex((l,i)=>roadKey(l)!==roadKey(r.log[i]));
 modal('Kararlarının farkı',`<p>${esc(g.cfg.name)} · İki yolun da tamamladığı ilk ${count} ayı karşılaştırıyorsun. ${different<0?'Bu dönemde kararlar aynı.':'İlk farklı karar '+names[different]+' ayında.'}</p>
 <div class="comparegrid"><b>${names[count-1]}</b><b class="green">Şimdiki</b><b class="lilac">Kayıtlı</b>
 ${[['Kasa',money(a.c),money(b.c)],['Toplam satış',money(a.total),money(b.total)],['Müşteri',fmt(a.qty),fmt(b.qty)],['Kurucu payı','%'+a.v,'%'+b.v],['Teslim',a.clientWins,b.clientWins],['Enerji',a.e,b.e]].map(row=>row.map(v=>'<span>'+v+'</span>').join('')).join('')}</div>
 <div class="line note">Kasa farkı ${delta(round(a.c-b.c))}</div>
 ${g.log.slice(0,count).map((l,j)=>`<details ${j===different?'open':''}><summary>${names[j]} · ${delta(round(l.a.state.c-r.log[j].a.state.c))}</summary>
 <div class="splitpaths">${[l,r.log[j]].map((z,n)=>`<div><b class="${n?'lilac':'green'}">${n?'Kayıtlı':'Şimdiki'}</b><p>${z.label}</p><small>${logFactors(z)}</small><b>${money(z.a.state.c)}</b></div>`).join('')}</div></details>`).join('')}
 <div class="navrow">${btn('paths','Tüm yollar','quiet')}${btn('swap:'+i,'Kayıtlı yola geç','primary','play')}</div>`,true)
}
function roadKey(l){return JSON.stringify([l.id,l.label,l.focus,l.mentor,l.program,l.audit,l.rescue,l.teamCmd,l.a.state.due,l.played])}
function logFactors(z){
 return [focusList[z.focus][0],z.mentor!==null&&experts[z.mentor][0],z.audit&&'Saha testi',z.rescue&&'Ek yatırım',z.played&&'Atölye',z.program!==null&&programs[Math.floor((z.m-1)/3)][z.program][0],z.teamCmd&&cmdText(z.teamCmd),z.a.state.due&&contractTypes[z.a.state.due.kind][0]].filter(Boolean).join(' · ')
}
function stopAt(){return Math.min(g.b.gap||13,g.b.tired||13)}
function stopNote(){const n=stopAt();return n<=12?names[n-1]+' ayında '+(g.b.tired===n?'enerji':'nakit')+' tükendi. Sonraki değerler varsayımsal.':''}
function waterfall(){
 let v=decompose(g);
 return `<div class="breakdown"><h3>Kasa farkı nereden geldi?</h3>
 ${[['Ortak ofis',v.desk],['Satışlar ve hizmet maliyeti',v.margin],['Diğer sabit giderler',v.running],['Kararlar ve tek seferlik işlemler',v.choices]].map(([l,n])=>`<div class="line item"><span>${l}</span> ${delta(n)}</div>`).join('')}
 <div class="line"><b>Toplam</b>${delta(round(g.a.c-g.b.c))}</div></div>`
}
function cmdText(cmd){return cmd.type==='bonus'?'Ekip primi':hires[cmd.id][0]+(cmd.type==='hire'?' işe alınıyor':' · Maaş artışı')}
function queuedActions(){
 let c=g.teamCmd;
 if(!c&&!g.audit&&!g.a.deals.length)return '';
 return `<div class="actives">${c?btn('crew',cmdText(c)+' · '+(c.type==='hire'?'12 bin ₺ + maaş':c.type==='raise'?'+2 bin ₺/ay':'12 bin ₺'),'mini on'):''} ${g.audit?btn('kpi','Saha testi · −10 bin ₺ −4 enerji','mini on'):''} ${g.a.deals.some(d=>d.rights===1)?'<small>Rapor yükü · −'+g.a.deals.filter(d=>d.rights===1).length*2+' enerji</small>':''}</div>`
}
function recapOps(l){
 const t=tracks[g.cfg.ind],v=l.a.impact,a=l.a.state;
 return `<div class="metricsum"><div class="line"><b>${t.kpi}</b><b class="${v.kpi>=t.threshold?'green':'gold'}">%${v.kpi}</b></div>
 <small>${v.service?v.memo+' · '+money(v.service)+' hizmet maliyetine dahil.':v.sales!==1?'Yeni müşteri potansiyeli ×'+fmt(v.sales)+'.':v.lost?'Müşteri kaybı '+(v.lost>0?'arttı.':'azaldı.'):'Ek kalite gideri yok.'} ${a.due?names[a.due.month-1]+' teslimi · '+proofNames[a.due.kind]+(validProof(a,a.due)?' hazır.':' bekleniyor.'):''}</small>
 ${a.docs.filter(d=>d.m===l.m).map(d=>`<small>${icon('book',13)} ${d.origin} · ${d.origin==='Karar'?proofNames[d.kind]:d.label}</small>`).join('')}</div>`
}
function dealHistory(game){
 if(!game.a.deals.length)return '';
 return `<h3 class="spacer">Yatırım şartların</h3>${game.a.deals.map(z=>`<p>${names[z.m-1]} · ${money(z.ask)} · ${z.share} puan pay<br>${rightsList[z.rights][0]} · ${rightsList[z.rights][1]}</p>`).join('')}`
}
function negotiation(){
 if(!canTrade(g))return;
 const v=offerEdit,q=quote(g,g.a,v),remaining=g.a.v-(g.rescue?12:0)-v.share,limit=g.a.v-(g.rescue?12:0)-10;
 const num=(title,key,step,min,max,format)=>`<div class="numedit"><b>${title}</b><div><button class="btn mini" data-act="amount:${key}:${-step}" aria-label="${title} azalt" ${v[key]<=min?'disabled':''}>−</button><strong>${format}</strong><button class="btn mini" data-act="amount:${key}:${step}" aria-label="${title} artır" ${v[key]>=max?'disabled':''}>+</button></div></div>`;
 modal('Yatırım masası',`<div class="dialogue">${pixPortrait(3,54)}<div><b class="gold">Levent · Yatırımcı</b><p>“${q.ok?'Şartlar uygun. Bu teklifi imzaya açabilirim.':q.min>limit?'Bu tutarda sana yeterince pay kalmıyor. Tutarı düşürelim veya şartları değiştirelim.':'Bu tutara en az '+q.min+' puan pay istiyorum. Farklı bir ortaklık da konuşabiliriz.'}”</p></div></div>
 ${num('Yatırım','ask',25,50,400,short(v.ask))}${num('Devredilen pay','share',1,1,Math.min(50,limit),v.share+' puan')}
 <h3 class="spacer">Ortaklık şartı</h3><div class="picks goals">${rightsList.map(([name,desc],i)=>`<button class="pick ${v.rights===i?'on':''}" data-act="rights:${i}">${name}<small>${desc}</small></button>`).join('')}</div>
 <div class="note"><div class="line">Yatırım sonrası değerleme <b>${money(q.implied)}</b></div><div class="line">Sana kalacak pay <b>%${remaining}</b></div></div>
 <p class="muted">Değerleme, yatırımı verdiğin pay oranına bölerek bulunur. Yatırımcı oyun içi ürün, talep, güven, gelir ve belgelerine bakar. Teklifi seçersen bu ayın kararı olur.</p>
 <div class="navrow">${btn('close','Vazgeç','quiet')}${q.ok?btn('sign','Teklifi seç','primary','check'):q.min<=limit?btn('counter',q.min+' puana getir','primary'):btn('smaller','Tutarı düşür','mini')}</div>`)
}
function studioAction(k,x,y){
 let i=Number(x);
 switch(k){
 case 'quick':runQuick('',i);break;
 case 'qa':dlg.close();runQuick(x);break;
 case 'endings':quickEnds();break;
 case 'grow':setup(true);draft.ind=i;draft.stage=1;draft.name=sectors[i].sample;draft.evidence=0;step=1;setup();break;
 case 'room':room();break;
 case 'cat':{const cat=dlg.querySelector('.cat');cat.classList.add('purr');cat.innerHTML=icon('heart',20);beep('win');break}
 case 'desk':mobileTools();break;
 case 'crew':roster();break;
 case 'work':g.teamCmd=x==='clear'?null:{type:x,id:y?Number(y):null};g.choice=null;dlg.close();commitSelection();break;
 case 'rival':competitor();break;
 case 'kpi':testDesk();break;
 case 'test':g.audit=!g.audit;dlg.close();commitSelection();break;
 case 'board':board();break;
 case 'promise':g.promise=i;dlg.close();commitSelection();break;
 case 'trade':offerEdit=clone(g.draftDeal||{ask:175,share:9,rights:0});negotiation();break;
 case 'amount':offerEdit[x]=x==='ask'?clamp(offerEdit[x]+Number(y),50,400):clamp(offerEdit[x]+Number(y),1,Math.min(50,g.a.v-(g.rescue?12:0)-10));negotiation();break;
 case 'smaller':offerEdit.ask=50;offerEdit.rights=2;negotiation();break;
 case 'counter':offerEdit.share=quote(g,g.a,offerEdit).min;negotiation();break;
 case 'rights':offerEdit.rights=i;negotiation();break;
 case 'sign':if(quote(g,g.a,offerEdit).ok){g.draftDeal=clone(offerEdit);g.choice=card(g).options.length-1;dlg.close();commitSelection()}break;
 case 'paths':pathsMenu();break;
 case 'fork':fork(i);break;
 case 'swap':changeRoad(i);break;
 case 'versus':pathCompare(i);break;
 case 'forgetAsk':modal('Bu yolu kaldır',`<p>${esc(otherPaths[i].cfg.name)} · ${otherPaths[i].log.length} aylık kayıt kaldırılacak. Bu işlem geri alınamaz.</p><div class="navrow">${btn('paths','Vazgeç','quiet')}${btn('forget:'+i,'Kaydı kaldır','primary')}</div>`);break;
 case 'forget':archiveWrite(otherPaths.filter((v,j)=>j!==i));pathsMenu();break;
 case 'juryPick':answerJury(i);break;
 case 'juryNext':advanceJury();break;
 case 'juryNotes':juryNotes();break;
 case 'copyNote':copyNote();break;
 case 'giveNote':saveNote();break;
 default:return false
 }
 return true
}


function mobileTools(){
 const m=g.log.length+1;
 modal('Ofis ve destekler','<div class="fullroom">'+studioPic(g.a,true)+'</div><div class="row">'+btn('mentors','Uzmanlar · '+g.tokens+'/5','mini','people')+([2,5,8,11].includes(m)?btn('puzzle','Atölye','mini','grid'):'')+btn('details','Şirket','mini','coin')+btn('paths','Yollarım','mini','spark')+'</div><div class="extrasheet">'+programTag()+'</div>')
}
