// Kısa oyunlar ana oyun ve kaydedilen alternatifler üzerinde değişiklik yapmaz.
let quickType=5,quickPath='',offerEdit=null;
function runQuick(path='',type=quickType){
 quickType=type;quickPath=path;
 const isPark=type===5,game=isPark?sprint:quickAI,{nodes,finals}=game;
 const end=path.length===3,tag='sprint'+type,seen=read(tag,[]);
 if(end&&!seen.includes(path)){seen.push(path);write(tag,seen);beep('win')}
 const current=end?finals[path]:nodes[path],title=current[end?0:3],cash=current[end?1:0],scene=current[end?6:1],speaker=current[2];
 const siblings=end?Object.keys(finals).filter(k=>k.startsWith(path.slice(0,2))):[];
 const other=end?siblings[(siblings.indexOf(path)+1)%siblings.length]:'';
 const compared=siblings.filter(k=>k!==path&&seen.includes(k));
 const role=isPark?['Defne · Otopark yöneticisi','Kerem · Teknik mentor','','','','Bora · Gece görevlisi'][speaker]:['','Kerem · Teknik mentor','','','Zehra · Test mentoru','','Selin · Destek müdürü'][speaker];
 screen('quick');
 main.innerHTML=`<section class="panel micro">
 <div class="strip"><div class="tag">HIZLI OYUN &nbsp; / &nbsp; ${end?'FİNAL':(path.length+1)+'. GÜN'}</div>
 <div class="row">${[5,0].map(ind=>btn('quick:'+ind,sectors[ind].sample,'mini '+(type===ind?'on':''),sectors[ind].icon)).join('')}</div></div>
 <div class="banner">${panorama(scene)}<div class="brandline"><div><small>${isPark?'PARKIO · AKILLI OTOPARK':'DİYALOG · YAPAY ZEKÂ'}</small><h2>${title}</h2></div><div class="cash"><small>Kasa</small>${fmt(cash)} ₺</div></div></div>
 <div class="microbody">
 ${!end?`<div class="dialogue">${pixPortrait(speaker,62)}<div><b class="gold">${role}</b><p>${current[4]}</p></div></div>
 <div class="evidence">${icon('book',17)} ${current[5]}</div>
 ${!path?'<p class="quickTip">Kasa elindeki parayı gösterir. Her gün bir karar ver. Son gün üç seçenekten birini dene.</p>':''}
 <div class="options">${current[6].map(([l,h],i)=>`<button class="choice" data-act="qa:${path+'ABC'[i]}"><span class="letter">${'ABC'[i]}</span><div><strong>${l}</strong><small>${h}</small></div></button>`).join('')}</div>`:
 `<div class="tag green">${current[2]} &nbsp; · &nbsp; ${path.split('').join(' → ')}</div><p class="quote">${current[3]}</p>
 <div class="evidence">${icon('coin',17)} ${current[4]}</div>
 <div class="note"><strong>İlk işin</strong> &nbsp; ${current[5]}</div>
 ${compared.length?`<div class="note"><strong>Son kararın etkisi</strong>${compared.map(k=>`<p>${k[2]} · ${finals[k][0]} Kasa ${fmt(finals[k][1])} ₺. Şimdiki fark ${delta((cash-finals[k][1])/1000)}.</p>`).join('')}</div>`:''}
 <div class="navrow">${btn('qa:'+other,'Diğer sonu gör','','spark')}${btn('grow:'+type,'12 ay oyna','primary','play')}</div>`}
 <div class="navrow">
 ${btn(path?'qa:'+path.slice(0,-1):'home',path?'Bir adım geri':'Ana menü','quiet')}
 ${end?btn('qa:','Tekrar oyna','mini'):`<div class="pips">${[0,1,2].map(i=>`<span class="${i<=path.length?'filled':''}">${path[i]||i+1}</span>`).join('')}</div>`}
 <button class="counter" data-act="endings">${icon('trophy',17)} ${seen.length}/${Object.keys(finals).length} son</button>
 </div></div></section>`
}
function quickEnds(){
 let seen=read('sprint'+quickType,[]),dict=(quickType===5?sprint:quickAI).finals;
 modal(sectors[quickType].sample+' · '+seen.length+' / '+Object.keys(dict).length+' son',`<p>Farklı sonuçlar için bir kararı değiştir. Açtığın sonları buradan yeniden görebilirsin.</p><div class="options">${Object.entries(dict).sort().map(([k,d])=>seen.includes(k)?btn('qa:'+k,k+' · '+d[0],'mini','star'):`<div class="line item muted">${k} · Keşfedilmedi</div>`).join('')}</div>`)
}
function setupLast(){
 const t=tracks[draft.ind],h=hires[draft.cofound];
 return `<p class="muted">${esc(draft.name||sectors[draft.ind].sample)} · ${stages[draft.stage]} · ${draft.team} kişi · ${money(budgets[draft.fund])}</p>
 <div class="plan"><div><h3>İlk müşterin kim?</h3><div class="picks goals">${customers.map(([label,short,desc],idx)=>pick('audience',idx,label+'<small>'+desc+'</small>')).join('')}</div></div>
 <div><h3>Pazar koşulları</h3><div class="picks">${markets.map(([label,ratio],i)=>pick('market',i,label+'<small>%'+Math.round(ratio*100)+' satış potansiyeli</small>')).join('')}</div></div>
 ${draft.team>1?`<div><h3>Yanında kim olsun?</h3><div class="picks">${hires.slice(0,3).map(([name,role,p],i)=>pick('cofound',i,`${pixPortrait(p,33)} ${name}<small>${role}</small>`)).join('')}</div><p class="teamhint">${h[5]} ${draft.team===3?'Üçüncü kişi '+(draft.cofound===2?'Aylin · Araştırma':'Deniz · Operasyon')+'.':''}</p></div>`:''}
 <div><h3>Elinde ne var?</h3><div class="picks evidenceopts">${['Henüz yok','Deneme kaydı','Görüşme notu','Satış teklifi'].map((label,i)=>pick('evidence',i-1,label)).join('')}</div></div></div>
 <div class="dialogue introcontact">${pixPortrait(t.avatar,46)}<div><b class="gold">${t.client} · ${t.role}</b><p>“${t.ask}”</p></div></div>`
}
function phaseRoom(s){return s.n>=4||s.clientWins>=3||s.total>=790?2:s.n>=3||s.clientWins>=1||s.docs.length>=5?1:0}
function studioPic(s,full=false){
 const phase=phaseRoom(s),label=['İlk masa','Proje ofisi','Büyüme katı'][phase];
 return `<div class="workspace phase${phase}"><div class="roomart"></div>
 ${full?`<div class="spots">${[['crew','people','Ekip'],['board','book','Pano'],['rival','trend','Rakip'],['kpi','chip','Test']].map(([a,ic,l],i)=>`<button class="hot spot${i}" data-act="${a}">${icon(ic,15)} ${l}</button>`).join('')}<button class="cat" aria-label="Ofis kedisini sev" data-act="cat"></button></div>`:`<button class="zoom" data-act="room" aria-label="Ofisi keşfet, ${label}">${icon('full',14)} ${label}</button>`}
 </div>`
}
function room(){
 let a=g.a,phase=phaseRoom(a);
 modal(esc(g.cfg.name)+' · Ofis',`<div class="fullroom">${studioPic(a,true)}</div><div class="line"><b class="gold">${['İlk masa','Proje ofisi','Büyüme katı'][phase]}</b><small>${a.n} kişi · ${a.docs.length} belge · ${a.clientWins} teslim</small></div><p>${['Üç kişilik ekip kur, ilk sözünü tut veya beş belge topla. Yeni ofisin açılsın.','Dört kişiye ulaş, üç sözünü tut veya 790 bin ₺ toplam satış yap. Bir üst kata geç.','En büyük ofise ulaştın. Müşteri dosyalarını panodan inceleyebilirsin.'][phase]}</p><div class="row">${btn('details','Şirket defteri','mini','coin')}${btn('journal','Günlük','mini','book')}${btn('paths','Yollarım','mini','spark')}</div>`,true)
}
function dock(){
 const a=g.a,t=tracks[g.cfg.ind],v=currentMetric(a,g.cfg.ind);
 return `<div class="dock">
 <button data-act="crew">${icon('people',17)} Ekip <b class="${a.team.some(u=>u.mood<36)?'red':''}">${g.teamCmd?'✓':a.n}</b></button>
 <button data-act="rival">${icon('trend',17)} Rakip <b class="${a.pressure>=55?'red':''}">${a.pressure}</b></button>
 <button data-act="kpi">${icon('chip',17)} ${g.audit?'Test ✓':t.kpi} <b class="${v<t.threshold?'gold':'green'}">%${v}</b></button></div>`
}
function roster(){
 const a=g.a,cmd=g.teamCmd,turn=g.phase==='turn',pending=cmd?.type==='hire'?hires[cmd.id][0]+' katılacak':cmd?.type==='raise'?hires[cmd.id][0]+' zam alacak':cmd?'Ekip primi':'';
 modal('Ekip yönetimi',`<div class="line"><b class="gold">${a.n} / 5 kişi</b><b>${money(salary(a))} / ay</b></div>
 <p class="muted">Kurucunun payına aylık 12 bin ₺ gider düşer. Ayda bir ekip işlemi planlayabilirsin. Moral 24’ün altına inerse kişinin özel katkısı durur. Mola herkesin moralini güçlendirir.</p>
 ${pending?`<div class="line note">${pending} ${btn('work:clear','Vazgeç','mini')}</div>`:''}
 ${a.team.map(u=>{const [name,role,pic,,,info]=hires[u.id];return `<div class="staffline">${pixPortrait(pic,48)}<div><b>${name} · ${role}</b><small>${info}</small><small><b class="${u.mood<36?'red':'green'}">Moral ${u.mood}</b> · ${short(u.salary)} / ay</small></div>${turn?btn('work:raise:'+u.id,'Zam +2','mini '+(cmd?.type==='raise'&&cmd.id===u.id?'on':'')):''}</div>`}).join('')}
 ${turn&&a.team.length?`<p class="muted">Zam, maaşı 2 bin ₺ ve morali 24 puan artırır. Tek seferlik prim, herkese 17 moral ve ekibe 6 enerji verir.</p>${btn('work:bonus','Ekip primi · 12 bin ₺','mini '+(cmd?.type==='bonus'?'on':''),'heart')}`:''}
 ${turn&&a.n<5?`<h3 class="spacer">Adaylar</h3><small>İşe alım bedeli 12 bin ₺. Seçtiğin kişi bu ay çalışmaya başlar.</small><div class="advisors">${hires.map(([name,role,pic,wage,,info],id)=>a.team.some(u=>u.id===id)?'':`<button data-act="work:hire:${id}" class="advisor ${cmd?.type==='hire'&&cmd.id===id?'on':''}">${pixPortrait(pic,46)}<div><b>${name} · ${role}</b><small class="block">${info}</small><strong class="gold">${short(wage)} / ay</strong></div></button>`).join('')}</div>`:''}
 <div class="navrow">${btn('room','Ofis','quiet')}${btn('close',turn?'Plana dön':'Kapat','primary','check')}</div>`,true)
}
function competitor(){
 const a=g.a,name=tracks[g.cfg.ind].rival;
 modal(name+' · Rekabet',`<div class="banner crop">${panorama(3)}</div>
 <div class="line"><strong>Rakip baskısı</strong><b class="${a.pressure>=55?'red':'green'}">${a.pressure} / 100</b></div>
 <div class="track pressure"><i style="width:${a.pressure}%"></i></div>
 <p>${name} her çeyreğin sonunda hamle yapar. Baskı 55’e ulaşırsa morali 36’nın altında kalan bir çalışanına teklif götürür. Kimseyi çekemezse 62 baskıda fiyat kırarak müşteri kazanmaya çalışır.</p>
 <div class="note">Satış odağı baskıyı 8, destek 5, diğer odaklar 1 puan azaltır. Güçlü ürün ve talep de baskıyı düşürür. Piyasa her ay 5–12, çeyrek kapanışında ayrıca 7 puan ekler.</div>
 <p>Geçen müşteriler · ${fmt(g.log.reduce((v,l)=>v+l.a.stolen,0))}<br>Ayrılanlar · ${a.lostStaff.map(id=>hires[id][0]).join(', ')||'Yok'}</p>
 <div class="navrow">${btn('crew','Ekibi incele','mini','people')}${btn('close','Kapat','primary')}</div>`)
}
function testDesk(){
 const a=g.a,t=tracks[g.cfg.ind],impact=sectorEffect(a,g.cfg.ind),v=impact.kpi;
 modal(t.kpi,`<div class="line"><b class="${v<t.threshold?'gold':'green'} big">%${v}</b><b>Hedef ≥ %${t.threshold}</b></div>
 <p>${t.rule}</p><div class="note">${t.ask}<br><b>${t.client}</b> · ${t.role}</div>
 <h3 class="spacer">${t.task}</h3><p>Her çeyrekte bir kez deney yapabilirsin. Deney 10 bin ₺ ve 4 enerji ister. Kaliteye kalıcı 5 puan ekler ve panoya “${t.proof}” belgesini koyar.</p>
 <small>${a.audit/5} deney tamamlandı · Kalıcı etki +${a.audit}</small>
 <div class="navrow">${btn('board','Pano','quiet','book')}${g.phase==='turn'&&canAudit(g)?btn('test',g.audit?'Testten vazgeç':'Testi planla','primary','chip'):btn('close',g.phase==='turn'?'Bu çeyrek tamam':'Kapat','mini')}</div>`)
}
function dueNow(){
 const a=g.a,m=g.log.length+1;
 if(a.due)return a.due;
 if(g.phase!=='turn'||m%3!==1)return null;
 let k=g.promise??(g.log.length===0?[1,0,2][g.cfg.stage]:[0,1,2,0][(m-1)/3]);
 return {kind:k,month:m+2,origin:m,goal:clientGoal(a,k,m)}
}
function promiseBar(ev){
 const t=tracks[g.cfg.ind],w=dueNow(),m=g.log.length+1;
 if(!w)return '';
 const def=contractTypes[w.kind],v=g.a[def[2]],done=validProof(g.a,w);
 return `<button class="brief" data-act="board">${pixPortrait(t.avatar,38)}<div><strong>${t.client} · ${names[w.month-1]} teslimi</strong>
 <small>${def[1]} ${v}/${w.goal} · <span class="${done?'green':'gold'}">${proofNames[w.kind]} ${done?'✓':'○'}</span></small></div>
 <span class="openboard">${m===w.origin?'Söz seç':'Pano'} ›</span></button>
 ${ev.echo?`<p class="memory">${ev.echo}</p>`:ev.history?`<p class="memory">${icon('book',14)} ${ev.history}</p>`:''}`
}
function board(){
 const w=dueNow(),a=g.a,t=tracks[g.cfg.ind],can=g.phase==='turn'&&!a.due,def=w&&contractTypes[w.kind];
 modal('Müşteri panosu',`<div class="dialogue">${pixPortrait(t.avatar,53)}<div><b class="gold">${t.client} · ${t.role}</b><p>“${t.ask}”</p></div></div>
 ${w?`<div class="line"><h3>${names[w.month-1]} teslimi</h3><b class="gold">${a.clientWins} söz tutuldu</b></div>
 ${can?`<p>Bu çeyrekte ne teslim edeceksin? Ayı tamamlayınca seçimin kesinleşir.</p><div class="options">${contractTypes.map(([label,metric,key],id)=>`<button data-act="promise:${id}" class="choice ${w.kind===id?'on':''}">${icon(w.kind===id?'check':'pen',18)}<div><strong>${label}</strong><small>${metric} ≥ ${clientGoal(a,id,w.origin)} · ${proofNames[id]}</small></div></button>`).join('')}</div>`:`<p>${def[0]} · ${def[1]} ${a[def[2]]} / ${w.goal} · ${proofNames[w.kind]} ${validProof(a,w)?'✓':'bekleniyor'}</p>`}
 <div class="note">Teslim ayı sonunda hem hedefi hem de bu çeyreğin belgesini tamamla. Ödül 26 bin ₺ ve 5 güven. Eksik teslimde 9 güven kaybedersin. Teslim kartıyla eksiklerini açıklarsan bu ceza yerine 3 enerji daha harcarsın. Karar, uzman görüşmesi veya saha testi belge üretir. İlk çeyrekte başlangıç belgen de geçerli.</div>`:'<p>Tamamlanan müşteri sözü · '+a.clientWins+'</p>'}
 <h3 class="spacer">Dosyalar · ${a.docs.length}</h3>
 ${a.docs.length?[...a.docs].reverse().map(d=>`<div class="line item"><div>${d.label}<small>${d.m?names[d.m-1]:'Başlangıç'} · ${d.origin}</small></div><small class="gold">${proofNames[d.kind]}</small></div>`).join(''):'<p>İlk kararını verince dosyan burada olacak.</p>'}
 <div class="navrow">${btn('kpi','Saha testi','mini','chip')}${btn('close','Kapat','primary','check')}</div>`)
}

