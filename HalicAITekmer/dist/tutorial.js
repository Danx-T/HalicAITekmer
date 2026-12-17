// Prova daima ayrı bir ocak ayıyla başlar. Kayıt, başarımlar ve gerçek seçimler değişmez.
let practice;
function startTutorial(){
 practice=fresh(g?.cfg??freshDraft(),42);
 showLesson(0);
}

function lessonBudget(){
 const {a,cfg}=practice;
 return `<div class="dialogue">${pixPortrait(1,52)}<p>12 ay boyunca girişimini ayakta tut ve yıl sonunda jüriye çık. <strong class="gold">Ay sonunda paran ya da enerjin tükenirse oyun biter.</strong></p></div>
 <div class="lessonBox">
 <div class="line gold"><strong>${icon('coin',18)} Kasa</strong><b>${money(a.c)}</b></div>
 <p>Harcanabilir paran. Başlangıçta aylık ${money(fixed(a,cfg,true))} sabit giderin var. Para azalırsa <b>Ek iş</b> alabilirsin.</p>
 ${bar(a,'e')}
 <p>Ekibinin çalışma gücü. Çalıştıkça azalır. 25’in altına inince ürün geliştirmek zorlaşır. <b>Mola</b> enerjiyi yeniler.</p>
 </div>
 <p><b>Müşteri</b> sana ödeme yapanların sayısını, <b>aylık satış</b> ise giderler düşülmeden önceki gelirini gösterir.</p>`;
}

function lessonFocus(){
 const {a,focus}=practice, after=clone(a);
 apply(after,focusList[focus][2]);
 return `<p>Puanlar 100 üzerinden. Aşağıdan bir odak seç ve hangi puanların değiştiğini gör. Bu deneme kaydını etkilemez.</p>
 <div class="lessonBox">
 ${bar(after,'p')}<p>Ürünün ne kadar hazır olduğunu gösterir. 30 puanın altında satış zorlaşır.</p>
 ${bar(after,'d')}<p>Ürününe duyulan ilgi. Talep arttıkça daha çok müşteri kazanırsın.</p>
 ${bar(after,'t')}<p>Müşterilerinin sana duyduğu güven. Yükseldikçe daha az müşteri kaybedersin.</p>
 </div>
 <div class="actions">${focusList.map(([label,ic],i)=>`<button data-act="tryFocus:${i}" class="${i===focus?'on':''}" aria-pressed="${i===focus}">${icon(ic,19)}${label}</button>`).join('')}</div>
 <div class="effects" role="status">${chips(focusList[focus][2])}</div>`;
}

function lessonChoice(){
 const ev=card(practice);
 return `<div class="line"><strong class="gold">${ev.title}</strong></div><p>${ev.body}</p>
 <div class="options">${ev.options.slice(0,2).map((opt,i)=>{
 const selected=practice.choice===i;
 return `<button class="choice ${selected?'on':''}" data-act="tryChoice:${i}" aria-pressed="${selected}"><span class="letter">${'AB'[i]}</span><span><strong>${opt.label}</strong><span class="effects">${chips(opt.now)}</span></span>${selected?icon('check',18):''}</button>`
 }).join('')}</div>
 <p><b class="gold">${focusList[practice.focus][0]}</b> odağını seçtin. Bir kart seçip <b>Ayı tamamla</b> düğmesine bas. Bu seçim oyuna aktarılmaz.</p>`;
}

function lessonReceipt(){
 const demo=clone(practice);
 resolve(demo);
 const l=demo.log[0],s=demo.a;
 return `<p><strong>${focusList[l.focus][0]} · ${l.label}</strong></p>
 <div class="lessonBox">
 <div class="line"><span>Ay başı kasası</span><b>${money(l.before.c)}</b></div>
 <div class="line"><span>Satış geliri</span>${delta(s.rev)}</div>
 <div class="line"><span>Sabit giderler ve hizmet maliyeti</span>${delta(-l.a.cost-l.a.variable)}</div>
 <div class="line"><span>Diğer işlemler</span>${delta(l.a.other)}</div>
 <div class="line gold"><strong>Ay sonu kasası</strong><b>${money(s.c)}</b></div>
 <div class="effects">${statsDelta(l)}</div></div>
 <p>Şubattan itibaren iki gündem çıktığında birini seç. Konu değiştirsen de önceki teslim sözlerin geçerli.</p>
 <small>Prova bitti. Oyundaki paran, enerjin ve seçimlerin değişmedi.</small>`;
}

function showLesson(page,keepFocus){
 const step=Math.min(page+1,3), back=page?btn('lesson:'+(page-1),'Geri','quiet'):'';
 const title=['Kasanı ve enerjini koru','Ayın odağını seç','İlk kararını dene','Prova sonucu'][page];
 const next=page<2?btn('lesson:'+(page+1),'Devam et','primary'):
 page===2?`<button data-act="tryMonth" class="btn primary" ${practice.choice===null?'disabled':''}>Ayı tamamla</button>`:
 btn('close',view==='play'?'Oyuna geç':'Ana menü','primary','play');
 const scroll=keepFocus?dlg.scrollTop:0;
 dlg.className='tutorial';
 dlg.innerHTML=`<div class="dialogTitle"><div><div class="tag">İLK AY PROVASI · ${step}/3</div><h2 tabindex="-1" id="modalTitle">${title}</h2></div>${btn('close',page===3?'Kapat':'Atla','quiet')}</div>
 <div class="inside">${[lessonBudget,lessonFocus,lessonChoice,lessonReceipt][page]()}</div>
 <div class="navrow">${back}<div class="lessonSteps" aria-hidden="true">${[1,2,3].map(n=>`<i class="${n<=step?'lit':''}"></i>`).join('')}</div>${next}</div>`;
 if(!dlg.open)dlg.showModal();
 dlg.querySelector(keepFocus?`[data-act="${keepFocus}"]`:'#modalTitle')?.focus({preventScroll:true});
 dlg.scrollTop=scroll;
}
