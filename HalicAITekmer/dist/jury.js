// Sorular ve seçenekler, yalnızca bitmiş ayların değişmeyen kayıtlarından oluşturulur.
function juryCases(game){
 const t=tracks[game.cfg.ind],a=game.a,log=game.log;
 const focus=log.filter(l=>l.audit).at(-1);
 const seed=game.seed,month=log[[0,2,4,7,9][Math.floor(rng(seed,870)*5)]];
 const file=focus||month;
 const proof=focus?names[file.m-1]+' · '+t.proof:'Bu deneyi henüz yapmadık. Önce '+t.task.toLocaleLowerCase('tr')+' adımını uygulayacağız.';
 const fileQuestion={face:t.avatar,name:t.client,role:t.role,title:t.question,context:names[month.m-1]+' kararını hatırlıyorum. “'+month.label+'” demiştin. Elindeki kayıtla bugün hangi iddiayı savunabilirsin?',choices:[
 [proof,focus?'Deney panoda kayıtlı. Hangi koşullarda tekrar edilebildiğini de anlat.':'Belge eksiğini kabul ettin ve onu kapatacak deneyini tanımladın.'],
 ['Toplam satışımız '+money(a.total)+'. Sonuç kendini kanıtlıyor.','Satış, birinin ödeme yaptığını gösterir. Teknik sorunun çözüldüğünü ispatlamaz.'],
 ['Ürün puanımız '+a.p+'. Başka bir ölçüm gerekmiyor.','Ürün puanı tek başına müşteri itirazını yanıtlamıyor. Test koşullarını ve kanıtı ara.']]};
 const z=[...log].sort((l,r)=>Math.abs(r.a.other)-Math.abs(l.a.other))[0],n=names[z.m-1];
 const change=round(z.a.state.c-z.before.c),p=z.a.state.profit;
 const wrong=[change,z.a.state.rev,z.a.state.c,round(p+z.a.cost),round(p-z.a.cost),round(p+12)].filter((v,i,arr)=>v!==p&&arr.indexOf(v)===i);
 const cashQuestion={face:10,name:'Orhan',role:'Finans',title:n+' ayında işin kendisi ne kadar kazandırdı?',context:'“'+z.label+'” kararından sonra kasan '+money(z.a.state.c)+' oldu. Tek seferlik ödemeleri ayır. O ayın faaliyet sonucunu söyle.',choices:[p,...wrong.slice(0,2)].map((v,i)=>[money(v),(i?'Kasadaki parayı ve aylık satışları faaliyet sonucundan ayır. ':'Doğru. ')+money(z.a.state.rev)+' satıştan '+money(z.a.variable)+' hizmet maliyeti ve '+money(z.a.cost)+' sabit gider çıktı. Sonuç '+money(p)+'.'])};
 const qlog=log.filter(l=>l.m%3===0),target=qlog.find(l=>l.before.clientWins===l.a.state.clientWins)||qlog[Math.floor(rng(seed,991)*4)],w=target.before.due;
 const def=contractTypes[w.kind];
 const trustQuestion={face:11,name:'Ece',role:'Strateji',title:names[w.origin-1]+' ayında ne söz vermiştin?',context:names[target.m-1]+' sonunda “'+target.label+'” kararını verdin. O çeyrekte '+t.client+' hangi iki şeyi birlikte görmek istedi?',choices:[0,1,2].map(j=>{
 let k=(j+w.kind)%3;return [contractTypes[k][1]+' ≥ '+clientGoal(log[w.origin-1].before,k,w.origin)+' ve '+proofNames[k],(j?'Bu başka bir teslim planı. ':'Doğru hatırladın. ')+def[1]+' hedefin '+w.goal+' idi. Belge olarak '+proofNames[w.kind].toLocaleLowerCase('tr')+' gerekiyordu. '+(target.a.state.clientWins>target.before.clientWins?'Sözünü tuttun.':'İki koşulu birlikte karşılayamadın.')]
 })};
 return [fileQuestion,cashQuestion,trustQuestion].map((q,j)=>{
  let cards=q.choices.map(([label,feedback],i)=>({label,feedback,ok:i===0,order:rng(seed,1900+j*7+i)}));
  return {...q,choices:cards.sort((a,b)=>a.order-b.order)}
 })
}
function juryPage(){
 screen('jury');
 const j=g.juryAt??0,q=juryCases(g)[j],a=g.jury[j];
 main.innerHTML=`<div class="panel micro hearing">
 <div class="banner">${panorama(5)}<div class="brandline"><div><div class="tag">DEMO GÜNÜ · ${j+1} / 3</div><h2>Jüri karşısındasın</h2></div></div></div>
 <div class="microbody"><div class="dialogue">${pixPortrait(q.face,64)}<div><b class="gold">${q.name} · ${q.role}</b><h3>${q.title}</h3></div></div>
 <p class="story">${q.context}</p>
 <div class="options">${q.choices.map((o,i)=>`<button class="choice ${a&&o.ok?'rightanswer':a?.pick===i?'wronganswer':''}" data-act="juryPick:${i}" ${a?'disabled':''}><span class="letter">${'ABC'[i]}</span><strong>${o.label}</strong>${a&&o.ok?icon('check',20):''}</button>`).join('')}</div>
 ${a?`<div class="note"><b class="${a.ok?'green':'gold'}">${a.ok?'İkna ettin · +2 puan':'Jüri notu'}</b> ${q.choices[a.pick].feedback}</div>`:''}
 <div class="navrow">${btn('juryNotes','Notlarıma bak','mini','book')}${a?btn('juryNext',j===2?'Raporu aç':'Sıradaki soru','primary','play'):'<small>Her doğru yanıt +2 puan</small>'}</div></div></div>`
}
function answerJury(i){
 const j=g.juryAt??0;
 if(g.phase!=='jury'||g.jury[j])return;
 const q=juryCases(g)[j],v=q.choices[i];if(!v)return;
 g.jury.push({pick:i,ok:v.ok});save();beep(v.ok?'win':'fail');juryPage()
}
function advanceJury(){
 let j=g.juryAt??0;
 if(g.phase!=='jury'||!g.jury[j])return;
 if(j<2){g.juryAt=j+1;save();juryPage();return}
 g.phase='end';recordEnd();save();renderGame()
}
function juryNotes(){
 modal('Sahne notlarım',`<h3>Deneyler</h3><p>${g.a.docs.filter(d=>d.origin==='Saha testi').map(d=>names[d.m-1]+' · '+d.label).join('<br>')||'Saha testi yapmadın.'}</p>
 <h3>Verdiğim sözler</h3>${g.log.filter(l=>l.m%3===1).map(l=>{const w=l.a.state.due;return `<div class="line item"><b>${names[l.m-1]}</b><span>${contractTypes[w.kind][1]} ≥ ${w.goal} · ${proofNames[w.kind]}</span></div>`}).join('')}
 <h3 class="spacer">Faaliyet sonuçları</h3>${g.log.map(l=>`<div class="line item">${names[l.m-1]} ${delta(l.a.state.profit)}</div>`).join('')}
 <div class="row right">${btn('close','Jüriye dön','primary')}</div>`)
}
function jurySummary(){
 if(!g.jury.length)return '';
 const cards=juryCases(g);
 return `<div class="juryreport"><h3>Jüri · ${g.jury.filter(z=>z.ok).length} / 3</h3>
 ${g.jury.map((z,j)=>`<p><b>${cards[j].name} · ${z.ok?'İkna oldu':'Tekrar çalış'}</b><br>${cards[j].choices[z.pick].feedback}</p>`).join('')}</div>`
}
function realBridge(edit){
 const t=tracks[g.cfg.ind],a=g.a;
 const start=a.audit===0?t.task+'.':a.clientWins<2?'Son saha testini bir müşteriyle tekrarla ve kabul koşulunu birlikte yaz.':'Bir müşterinin yenileme kararını hangi ölçüme bağladığını öğren.';
 const gap=a.e<40?'ekip iş bölümünü':a.profit<0?'birim maliyeti':a.d<70?'ilk müşteri görüşmelerini':a.t<70?'kullanıcı güvenini':'tekrarlı satış sürecini';
 const link=(name,path)=>`<a href="https://halicaitekmer.com/${path}/" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">${name} ↗</a>`;
 return `<div class="nextstep"><h3>${esc(g.cfg.name)} için deneme notu</h3>
 <p>${t.kpi} · %${currentMetric(a,g.cfg.ind)} &nbsp; · &nbsp; ${a.clientWins} söz tutuldu &nbsp; · &nbsp; ${a.docs.length} belge</p>
 <p><b>Önerilen deney</b> &nbsp; ${start}</p><p><b>Görüşme önerisi</b> &nbsp; Bir mentorla ${gap} nasıl iyileştirebileceğini konuş.</p>
 ${edit?`<div class="noteform"><label>İlk hafta neyi test edeceğim?<textarea maxlength="480" id="pitchPlan" placeholder="Göstereceğim kanıt ve başarı ölçütüm…">${esc(g.pitchPlan||'')}</textarea></label>
 <label>Mentordan ne isteyeceğim?<textarea id="mentorAsk" maxlength="480" placeholder="Görüşmede sormak istediğim tek soru…">${esc(g.mentorAsk||'')}</textarea></label></div>
 <small>Yazdıkların yalnızca bu tarayıcıdaki kayda ve indirdiğin rapora eklenir.</small>`:`<p><b>İlk deneyim</b> &nbsp; ${esc(g.pitchPlan||start)}</p><p><b>Mentora sorum</b> &nbsp; ${esc(g.mentorAsk||'İlk deneyin başarı ölçütünü nasıl sınayabilirim?')}</p>`}
 <div class="extlinks">${edit?btn('giveNote','Görüşme notunu hazırla','mini','pen'):''}${link('Girişimci rehberi','girisimci-rehberi')} ${link('Mentor ağı','mentor-agimiz')}</div></div>`
}
function saveNote(){
 const t=tracks[g.cfg.ind];
 const content=[g.cfg.name+' · Görüşme notu',sectors[g.cfg.ind].name+' / '+stages[g.cfg.stage]+' / '+customers[g.cfg.audience][0],'','İlk deneyim',g.pitchPlan||t.task+'.','','Görüşmede sormak istiyorum',g.mentorAsk||'İlk pilotta '+t.kpi.toLocaleLowerCase('tr')+' ölçümünü nasıl doğrulayabilirim?','','Oyun içinde denediğim yaklaşım',g.log[0].label,'','Bu not kurgusal bir startup simülasyonundan yola çıkarak hazırlandı.'].join('\n');
 modal('Görüşme notum',`<p>Bu metni kendi görüşmene hazırlık için kullanabilirsin. Hiçbir yere gönderilmedi.</p><textarea id="noteText" class="copytext" readonly>${esc(content)}</textarea><div class="navrow">${btn('close','Kapat','quiet')}${btn('copyNote','Kopyala','primary','book')}</div>`)
}
async function copyNote(){
 const field=$('#noteText');field.focus();field.select();
 try{await navigator.clipboard.writeText(field.value);dlg.close();alertUser('Görüşme notun kopyalandı.')}
 catch{const b=dlg.querySelector('[data-act="copyNote"]');if(b)b.textContent='Metni seçip kopyala'}
}

