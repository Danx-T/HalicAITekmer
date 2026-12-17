// Simülasyon değerleri bin TL cinsinden. İki akış aynı dış koşulları kullanır.
const stats={p:'Ürün',d:'Talep',t:'Güven',e:'Enerji',c:'Kasa',r:'Birim fiyat',b:'Aylık gider',v:'Kurucu payı',n:'Ekip'};
const focusList=[
 ['Ürün','chip','p7 c-7 e-2','Geliştirme'],
 ['Satış','trend','d8 c-9 e-2','Müşteri arama'],
 ['Destek','heart','t7 e-2','Kullanıcı desteği'],
 ['Mola','cup','e16 d-2','Ekip molası'],
 ['Ek iş','coin','c30 e-9 p-3','Danışmanlık']
];
const goals=[['Kârlılık','Son ay en az 25 bin ₺ faaliyet kârı ve %75 kurucu payı.'],['Büyüme','Aylık 160 bin ₺ satış ve en az 75 talep puanı.'],['Sadakat','En az 85 güven, 80 ürün ve 50 enerji puanı.']];
const stages=['Fikir','Prototip','İlk satışlar'];
const budgets=[220,360,520];
const names=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
const seasons=[['Sakin piyasa',1],['Talep dalgası',1.23],['Bütçe kesintileri',.78],['Yeni bağlantılar',1.12],['Yavaş satışlar',.89]];
const round=x=>{const z=Math.round(x*10)/10;return z===0?0:z},clamp=(v,min=0,max=100)=>Math.max(min,Math.min(max,v));
const clone=x=>JSON.parse(JSON.stringify(x));
function rng(seed,i){let a=(seed+Math.imul(i+1,0x9e3779b9))|0;a=Math.imul(a^a>>>16,0x21f0aaad);a=Math.imul(a^a>>>15,0x735a2d97);return ((a^a>>>15)>>>0)/4294967296}
function climate(g,m=g.log.length+1){return seasons[m===1?0:Math.floor(rng(g.seed,200+m)*seasons.length)]}
function fx(str){const out={};for(const tok of (str||'').split(' ').filter(Boolean))out[tok[0]]=(out[tok[0]]||0)+Number(tok.slice(1));return out}
function apply(s,str){
 for(const [k,v] of Object.entries(fx(str))){
 s[k]=round(s[k]+v);
 if('ptdev'.includes(k))s[k]=clamp(s[k]);
 if(k==='b')s.b=Math.max(-18,s.b);
 if(k==='r')s.r=clamp(s.r,40,220);
 }
}
function fixed(s,cfg,support){
 return Math.max(10,16+salary(s)+sectors[cfg.ind].extra+s.b-(support?6:0))
}
function fresh(cfg,seed){
 cfg={market:1,audience:1,cofound:0,...cfg};
 let {ind,stage,team,fund}=cfg,sec=sectors[ind],qty=Math.round([0,0,17000][stage]/sec.price);
 let a={c:budgets[fund],p:[18,38,52][stage],t:[28,32,41][stage],d:[15,21,32][stage],e:84,v:100,n:team,r:100,b:0,qty,rev:round(qty*sec.price/1000),pending:[],gap:0,total:0,profit:0};
 initOps(a,cfg);
 a.r=Math.round(100*customers[cfg.audience][3]);
 a.rev=round(qty*sec.price*a.r/100000);
 return {dynamic:true,topic:null,cfg:clone(cfg),seed:seed??Math.floor(Math.random()*10000000),a,b:clone(a),log:[],tokens:5,used:[],phase:'turn',program:null,puzzles:{},focus:0,expert:null,choice:null,rescue:false,jury:[],teamCmd:null,promise:null,audit:false,draftDeal:null}
}
function chance(s,k,bonus){return Math.round(clamp(27+.64*s[k]+(bonus?8:0),25,95))}
function stateAtChoice(g,s,support){
 const a=clone(s);
 if(support&&g.log.length%3===0&&planFor(g))apply(a,planFor(g).data[5]);
 if(support&&g.expert!==null)apply(a,experts[g.expert][3]);
 if(support&&g.puzzles[g.log.length+1]?.won)apply(a,'d6 t4');
 if(g.rescue)apply(a,'c100 v-12');
 apply(a,focusList[g.focus][2]);
 if(g.audit&&canAudit(g)){
  apply(a,'c-10 e-4');a.audit+=5;
  record(a,0,tracks[g.cfg.ind].proof,g.log.length+1,'Saha testi')
 }
 if(support&&g.expert!==null)record(a,mentorProof[g.expert],mentorship[g.expert],g.log.length+1,'Uzman');
 for(const z of a.deals)if(z.rights===1)apply(a,'e-2');
 return a
}
function canAudit(g){return !g.log.slice(Math.floor(g.log.length/3)*3).some(l=>l.audit)}
function preview(g,sel){
 const a=stateAtChoice(g,g.a,true);
 teamAct(g,a,[],g.log.length+1);
 apply(a,sel.now);a.c-=fixed(a,g.cfg,true)+(sel.wage??(fx(sel.now).n?16:0));
 a.e-=Math.max(1,6-2*(a.n-1));
 return a
}
function calc(g,s,support,ev,opt){
 const sec=sectors[g.cfg.ind], m=g.log.length+1, a=stateAtChoice(g,s,support);
 const match=support&&g.expert===ev.person;
 const prob=opt.risk?chance(a,opt.risk,match):100;
 const events=[];
 teamAct(g,a,events,m);
 if(opt.follow&&a.due&&!validProof(a,a.due))apply(a,'e-3 t-2 p5');
 else apply(a,opt.now);
 if(opt.morale){
  for(const u of a.team)u.mood=clamp(u.mood+opt.morale);
  newsAdd(events,'Nöbet planı değişti','Ekip üyelerinin morali '+opt.morale+' puana kadar yükseldi.')
 }
 if(opt.pilot)a.pending.push({...opt.pilot,origin:m,title:ev.title,pilot:true});
 if(opt.deal)a.deals.push({...opt.deal,m});
 if(a.n>a.team.length+1){
  if(a.team.length<4){
   const id=opt.hireId!=null&&!a.team.some(u=>u.id===opt.hireId)?opt.hireId:availableHire(a,fx(opt.now).d>0?1:0);
   a.team.push({id,salary:hires[id][3],mood:76});
   newsAdd(events,hires[id][0]+' aramıza katıldı',hires[id][1]+' · Aylık maaş '+hires[id][3]+' bin ₺. Yeteneği gelecek ay devreye girer.')
  }
  a.n=1+a.team.length
 }
 if(!opt.follow)record(a,proofOf(opt),opt.label,m,'Karar');
 if(g.audit&&canAudit(g))newsAdd(events,tracks[g.cfg.ind].proof,'Dönemin saha testi tamamlandı. Kalite göstergen yıl boyunca 5 puan daha yüksek.','c-10 e-4');
 let passed=opt.risk?rng(g.seed,400+m)*100<prob:null;
 if(opt.story)a.pending.push({origin:m,title:ev.title,month:Math.min(12,m+2),effects:passed===false?opt.bad:opt.later,story:passed===false?opt.fail:opt.story,passed,prob});
 const due=a.pending.filter(i=>i.month===m);
 const news=due.filter(i=>!i.pilot);
 a.pending=a.pending.filter(i=>i.month>m);
 news.forEach(i=>apply(a,i.effects));
 const stolen=rivalAt(g,a,m,events);
 // Ürün hazır oldukça talep satışa dönüşür. Güven kaybı ve yüksek fiyat müşteri kaybını hızlandırır.
 const staff=a.n-1;
 a.e=clamp(a.e-Math.max(1,6-2*staff));
 a.p=clamp(a.p+Math.min(3,staff)-1+(a.e<25?-3:0));
 a.d=clamp(a.d-4+(a.t>=70?2:0));
 const effort=(.64+a.e*.0045)*(1+staff*.115);
 const market=climate(g,m)[1]*(.91+.18*rng(g.seed,500+m));
 const impact=sectorEffect(a,g.cfg.ind);
 // Pilot aynı ayın satışlarında kullanılan gerçek kalite ölçümüne göre ödenir.
 for(const deal of due.filter(i=>i.pilot)){
  const result=settlePilot(deal,impact.kpi);
  apply(a,result.effects);news.push(result)
 }
 const base=customers[g.cfg.audience][4];
 const audience=g.cfg.audience===2?(m<=3?.61:distinct(a)>=2?1.15:base):base;
 let flow=impact.sales*audience*(1+a.d*.32)*markets[g.cfg.market][1]*(.24+a.p/100)*(.61+a.t*.006)*effort*market*Math.pow(100/a.r,.55);
 if(a.p<30)flow*=.34;
 const newQty=Math.floor(flow*1000/sec.price+rng(g.seed,600+m));
 const rate=clamp(impact.lost+.21-.00125*a.t-.00065*a.p+Math.max(a.r-110,0)*.0016+(a.e<24?.04:0),.02,.35);
 const lost=Math.min(a.qty,stolen+Math.floor((a.qty-stolen)*rate+rng(g.seed,700+m)));
 a.qty+=newQty-lost;
 a.rev=round(a.qty*sec.price*a.r/100000);
 const project=support?processPlan(g,a,m):null;
 const cost=fixed(a,g.cfg,support),variable=round(a.rev*(1-sec.margin)+impact.service);
 handleClient(g,a,m,events,opt);
 const office=support?fixed(a,g.cfg,false)-cost:0;
 a.profit=round(a.rev-cost-variable);
 let other=round(a.c-s.c);
 a.c=round(a.c+a.profit);
 if(a.c<=0&&!a.gap)a.gap=m;
 if(a.e<=0&&!a.tired)a.tired=m;
 news.push(...events);
 a.total=round(a.total+a.rev);
 return {state:a,office,impact,stolen,project,news,newQty,lost,cost,variable,other,prob}
}
function resolve(g){
 const ev=card(g),opt=ev.options[g.choice];if(!opt||g.phase!=='turn')return;
 const a=calc(g,g.a,true,ev,opt),b=calc(g,g.b,false,ev,opt);
 const log={dynamic:!!g.dynamic,topic:ev.topics?ev.id:null,reason:ev.reason||null,teamCmd:g.teamCmd,promise:g.promise,audit:g.audit,deal:opt.deal||null,program:g.program??null,m:g.log.length+1,id:ev.id,scene:ev.scene,title:ev.title,label:opt.label,now:opt.now,risk:opt.risk,focus:g.focus,mentor:g.expert,rescue:g.rescue,played:!!g.puzzles[g.log.length+1]?.won,choice:g.choice,before:clone(g.a),baseline:clone(g.b),a,b};
 if(g.expert!==null){g.tokens--;g.used.push(g.expert)}
 g.a=a.state;g.b=b.state;g.log.push(log);
 g.phase='receipt';
}
function next(g){
 g.dynamic=true;g.topic=null;
 g.phase=over(g)?(g.a.e>0&&g.a.c>0?'jury':'end'):'turn';
 g.teamCmd=null;g.promise=null;g.audit=false;g.draftDeal=null;
 g.choice=null;g.expert=null;g.program=null;g.rescue=false;g.focus=g.a.e<32?3:g.a.c<fixed(g.a,g.cfg,true)*1.3?4:0
}
function over(g){return g.a.c<=0||g.a.e<=0||g.log.length>=12}
function rewind(g,idx){
 const entry=g.log[idx];
 if(!entry)return;
 g.dynamic=!!entry.dynamic;g.topic=entry.topic??null;
 g.a=clone(entry.before);g.b=clone(entry.baseline);g.log=g.log.slice(0,idx);
 g.used=g.log.map(x=>x.mentor).filter(x=>x!==null);g.tokens=5-g.used.length;
 g.teamCmd=null;g.promise=entry.promise;g.audit=false;g.draftDeal=null;g.jury=[];g.juryAt=0;
 g.focus=entry.focus;g.program=entry.program??null;g.expert=null;g.choice=null;g.phase='turn';g.rescue=false;
 for(let key of Object.keys(g.puzzles))if(+key>idx+1)delete g.puzzles[key]
}
function mission(g,s=g.a){return [s.profit>=25&&s.v>=75,s.rev>=160&&s.d>=75,s.t>=85&&s.p>=80&&s.e>=50][g.cfg.goal]}
function score(g,s=g.a){
 return Math.round(clamp(s.p*.17+s.d*.14+s.t*.15+s.e*.12+s.v*.08+clamp(s.rev/1.8)*.12+clamp(s.profit+50)*.08+(mission(g,s)?10:0)+g.log.length/3+(s===g.a?g.jury.filter(v=>v.ok).length*2:0)-(s.gap||s.e===0?24:0)))
}
const badges=[
 ['İlk imza','Bir ayı tamamla.','pen',g=>g.log.length>0],
 ['Siftah','İlk aylık satışını yap.','coin',g=>g.a.rev>0],
 ['Kendi yağında','Aylık faaliyet kârına geç.','trend',g=>g.a.profit>0],
 ['Atölye ustası','Bir bağlantı bulmacası çöz.','chip',g=>g.log.some(l=>l.played)],
 ['Sıkı bağlar','Güveni 90’a çıkar.','heart',g=>g.a.t>=90],
 ['Kusursuz sürüm','Ürünü 100 puana çıkar.','bot',g=>g.a.p===100],
 ['Tam kadro','Dört kişilik ekiple çalış.','people',g=>g.a.n>=4],
 ['Beş çay','Beş uzman görüşmesi yap.','cup',g=>g.tokens===0],
 ['Geri dönüş','Eksi faaliyet sonucundan sonra kâra geç.','spark',g=>g.a.profit>0&&g.log.some(x=>x.a.state.profit<0)],
 ['Sahne senin','Demo Günü’nü tamamla.','star',g=>g.log.length===12&&g.a.c>0&&g.a.e>0],
 ['Bağımsız','Kurucu payını koruyarak yılı kapat.','crown',g=>g.log.length===12&&g.a.v===100&&g.a.c>0&&g.a.e>0],
 ['Hedefte','Seçtiğin hedefle yılı bitir.','target',g=>g.log.length===12&&mission(g)&&g.a.c>0&&g.a.e>0],
 ['Milyonluk fikir','Toplam bir milyon lira satış yap.','coin',g=>g.a.total>=1000],
 ['Takım ruhu','Enerji 80 veya üstündeyken yılı kapat.','people',g=>g.log.length===12&&g.a.e>=80&&g.a.c>0],
 ['Ağ kurucu','Dört atölyeyi aynı yıl çöz.','grid',g=>g.log.filter(l=>l.played).length===4],
 ['Haliç yıldızı','Yıl sonunda 90 puana ulaş.','trophy',g=>g.log.length===12&&score(g)>=90],
 ['Sözünün eri','Dört müşteri taahhüdünü de tamamla.','check',g=>g.a.clientWins===4],
 ['Müzakereci','Kendi yatırım şartlarını kabul ettir.','coin',g=>g.a.deals.length>0],
 ['Tam isabet','Üç jüri sorusunu da doğru yanıtla.','crown',g=>g.jury.filter(v=>v.ok).length===3],
 ['Saha uzmanı','Dört çeyrekte de saha testi yap.','target',g=>g.a.audit===20]
];

