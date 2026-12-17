// Gerçek dağıtım paketinin JavaScript'ini örnek bir DOM ve tarayıcı kaydı ile sınar.
const bundle=require('./build.cjs'),assert=require('node:assert/strict');
const page=bundle(),scripts=[...page.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
const dummy=()=>({innerHTML:'',value:'',dataset:{},open:false,showModal(){this.open=true},close(){this.open=false},classList:{add(){},remove(){}},addEventListener(){},click(){},querySelector(){return null}});
const elements={},doc={querySelector:s=>elements[s]??=dummy(),body:dummy(),addEventListener(){},createElement:dummy},mem=new Map(),files=[];
const st={getItem:k=>mem.get(k)??null,setItem:(k,v)=>mem.set(k,v)};
const urls={createObjectURL(b){files.push(b);return 'blob:local'},revokeObjectURL(){}};
const run=async function(){
 const all=[...Object.values(common),...Object.values(situations),...sectors.flatMap(s=>s.deck)];
 for(const text of all){
  const c=parseCard(text,'test');assert.equal(c.options.length,4);assert(experts[c.person]);assert(c.scene>=0&&c.scene<6);
  for(let o of c.options){for(let a of [o.now,o.later,o.bad].filter(Boolean))for(let t of a.split(' '))assert.match(t,/^[ptdevcrbn]-?\d+$/);if(o.risk)assert(o.fail&&o.bad&&o.story&&o.later)}
 }
 console.log(all.length,'ana kart + 16 özel açılış + 8 pilot,',4*(all.length+16+pilots.length),'temel seçenek');
 function frame(...list){for(let item of list){let h=item.innerHTML??item;assert(!/undefined|NaN|\[object Object\]|null\.png/.test(h),'Görüntü hatası '+h.slice(Math.max(0,h.search(/undefined|NaN|\[object Object\]/)-110),h.search(/undefined|NaN|\[object Object\]/)+110))}}
 action('help');action('tutorial');assert(dlg.open);assert.equal(g,null);action('close');
 for(let ind=0;ind<8;ind++)for(let stage=0;stage<3;stage++){
  g=fresh({...freshDraft(),ind,stage,fund:stage,team:stage+1},122);
  g.choice=3;g.focus=4;save();
  const before=clone(g),saved=read('game',null),badgesBefore=clone(awards);
  action('tutorial');frame(dlg);assert(dlg.innerHTML.includes(money(g.a.c)));
  action('lesson:1');frame(dlg);
  for(let f=0;f<focusList.length;f++){
   action('tryFocus:'+f);assert(dlg.innerHTML.includes(chips(focusList[f][2])));
   action('lesson:2');frame(dlg);
   if(!f)assert(dlg.innerHTML.includes('data-act="tryMonth" class="btn primary" disabled'));
   for(let ch=0;ch<2;ch++){
    action('tryChoice:'+ch);assert(dlg.innerHTML.includes(card(g).options[ch].label));
    action('tryMonth');frame(dlg);assert(dlg.innerHTML.includes('Prova sonucu'));
    const expected=fresh(g.cfg,42);expected.focus=f;expected.choice=ch;resolve(expected);
    assert(dlg.innerHTML.includes(money(expected.a.c)));
    assert.equal(practice.log.length,0);action('lesson:2');
   }
   action('lesson:1');
  }
  action('close');assert.deepEqual(g,before);assert.deepEqual(read('game',null),saved);assert.deepEqual(awards,badgesBefore);
 }
 g=null;home();console.log('8 sektör, 3 aşama, 5 odak ve 2 karar için 240 prova ve kayıt kontrolü geçti.');
 for(let kind of [sprint,quickAI]){
  let typ=kind===sprint?5:0;assert.equal(Object.keys(kind.finals).length,12);
  for(let p of Object.keys(kind.finals)){action('quick:'+typ);frame(main);for(let c of p){assert(main.innerHTML.includes('data-act="qa:'+quickPath+c+'"'));action('qa:'+quickPath+c);frame(main)}assert.equal(quickPath,p);assert(main.innerHTML.includes(kind.finals[p][0]));action('endings');frame(dlg);action('close')}
  assert.equal(read('sprint'+typ,[]).length,12);
 }
 action('setup');frame(main);action('pick:ind:5');action('step');frame(main);action('pick:team:3');action('step');frame(main);action('pick:cofound:2');frame(main);action('start');assert.equal(g.a.team[1].id,3);
 assert(dlg.open&&dlg.innerHTML.includes('İLK AY PROVASI'));action('close');assert(!dlg.open);
 action('home');action('resume');assert(!dlg.open);assert.equal(g.log.length,0);
 for(let k of ['help','room','crew','rival','kpi','board','projects','details','mentors','expert:3','journal','compare','paths']){action(k);frame(dlg);action('close')}
 action('work:hire:0');action('promise:1');action('test');action('use:0');action('choice:0');action('resolve');assert.equal(g.phase,'receipt');frame(main);assert.equal(g.a.team.length,3);assert.equal(g.a.due.kind,1);assert.equal(g.a.audit,5);assert.equal(g.tokens,4);assert.equal(g.a.docs.filter(d=>d.m===1).length,3);assert.equal(g.b.docs.filter(d=>d.m===1).length,2);
 let orig=clone(g);action('fork:0');assert.equal(otherPaths.length,1);assert.equal(g.log.length,0);assert.equal(g.tokens,5);assert.equal(g.a.audit,0);action('choice:1');action('resolve');action('versus:0');frame(dlg);action('swap:0');assert.deepEqual(g,orig);assert.equal(otherPaths.length,1);assert.notEqual(g.log[0].choice,otherPaths[0].log[0].choice);action('forget:0');action('close');
 assert.equal(otherPaths.length,0);
 for(let i=0;i<8;i++){
  g=fresh({name:'Tohum & Haliç <Test>',ind:i,stage:2,fund:2,team:3,goal:i%3,market:2,audience:1},7035+i);
  while(g.phase==='turn'){
   const j=g.log.length;
   action('focus:'+(g.a.e<55?3:j%2));
   if(j%3===0){action('project:'+(i%2));action('promise:'+j%3)}
   if(canAudit(g)&&j%3===1)action('test');
   if(j%3===1){action('puzzle');let attempts=0;while(!g.puzzles[j+1].won&&attempts++<20)action('hint');assert(g.puzzles[j+1].won);action('close')}
   if(g.tokens&&!g.used.includes(card(g).person))action('use:'+card(g).person);
   if(canTrade(g)){action('trade');frame(dlg);action('amount:ask:25');action('rights:1');action('counter');action('sign');assert(card(g).options[g.choice].deal)}
   else action('choice:'+(j%3));
   frame(main);action('resolve');frame(main);assert.equal(g.phase,'receipt');action('next')
  }
  assert.equal(g.log.length,12);assert.equal(g.phase,'jury');assert.equal(g.a.deals.length,2);assert.equal(g.a.audit,20);
  let q=juryCases(g);
  for(let j=0;j<3;j++){frame(main);action('juryNotes');frame(dlg);action('close');action('juryPick:'+q[j].choices.findIndex(v=>v.ok));frame(main);action('juryNext')}
  assert.equal(g.phase,'end');assert.equal(g.jury.filter(z=>z.ok).length,3);frame(main);
  g.pitchPlan='Deney <b>notu</b>';founderCard();download();
  const html=await files.at(-2).text(),csv=await files.at(-1).text();frame(html,csv);
  assert(html.includes('Yazdır / PDF')&&html.includes('Tohum &amp; Haliç &lt;Test&gt;')&&html.includes('&lt;b&gt;notu'));
  assert(html.includes(playbooks[i][0])&&html.includes('TEKMER ile')&&html.includes('Bağımsız'));
  assert.equal((html.match(/<tr>/g)||[]).length,13);assert(csv.includes('Kasa (₺)')&&csv.includes('Ocak')&&csv.includes('Aralık'));
  let back=clone(g);rewind(back,10);assert.equal(back.juryAt,0);assert.equal(back.jury.length,0);
 }
 console.log('24 hızlı son, 8 tam tur, jüri, 16 rapor, 32 atölye, alternatif kayıt ve ofis ekranları doğrulandı.');
 // Gündem değişimi, eski kayıt, bağımsız ödeme ve geçmiş bir aya dönüş.
 for(const ind of sectors.keys()){
  g=fresh({...freshDraft(),ind,stage:1,fund:2},981);
  action('choice:0');action('resolve');action('next');frame(main);
  let anchor=clone(g);delete anchor.dynamic;delete anchor.topic;anchor.choice=1;
  assert.equal(card(anchor).id,baseCard(anchor).id);resolve(anchor);next(anchor);
  assert.equal(anchor.dynamic,true);assert(card(anchor).topics);
  const old=card(g).id,first=clone(g.a);
  action('focus:2');action('choice:0');action('topic:pilot-'+ind);
  assert.equal(card(g).id,'pilot-'+ind);assert.equal(g.choice,null);assert.equal(g.focus,2);assert.deepEqual(g.a,first);
  assert.deepEqual(card(read('game',null)),card(g));
  action('choice:0');frame(main);assert(main.innerHTML.includes('Ay sonundaki ölçüm'));
  action('topic:'+old);assert.equal(card(g).id,old);
  action('topic:pilot-'+ind);action('choice:1');
  const deal=card(g).options[1].pilot;
  for(const [diff,status,cash] of [[0,'accepted',deal.pay],[-1,'partial',deal.partial],[-3,'partial',deal.partial],[-4,'missed',0]]){
   const paid=settlePilot(deal,deal.target+diff);assert.equal(paid.outcome,status);assert.equal(fx(paid.effects).c||0,cash)
  }
  action('resolve');frame(main);assert(g.a.pending.some(n=>n.pilot&&n.month===3));
  action('journal');frame(dlg);action('close');action('next');frame(main);
  for(const [s,k] of [[g.a,100],[g.b,0]])Object.assign(s,{p:k,t:k,e:k||28,d:10,audit:k?20:0});
  action('choice:0');action('resolve');frame(main);
  let last=g.log.at(-1);
  for(let q of [last.a,last.b]){
   assert(!q.state.pending.some(n=>n.pilot));
   const paid=q.news.filter(n=>n.pilot);assert.equal(paid.length,1);
   assert.equal(paid[0].outcome,settlePilot(deal,q.impact.kpi).outcome)
  }
  assert.equal(last.a.news.find(n=>n.pilot).outcome,'accepted');
  assert.notEqual(last.b.news.find(n=>n.pilot).outcome,'accepted');
  action('next');assert(card(g).topics.some(t=>t.id==='repeatOrder'));
  rewind(g,1);assert.equal(card(g).id,'pilot-'+ind);assert(!g.a.pending.some(n=>n.pilot));
  g.choice=2;resolve(g);assert(!g.a.pending.some(n=>n.pilot));
 }
 console.log('Gündem, eski kayıt, geri dönüş ve iki yolda bağımsız pilot sonuçları doğrulandı.');
 let outcomes={accepted:0,partial:0,missed:0},touched=new Set(),totals=[],turns=0,shots=0,press=0,quit=0,docs=0,projections=0;
 for(let ind=0;ind<8;ind++){
  let stat={sektor:sectors[ind].name,deneme:0,final:0,hedef:0,nakit:0,enerji:0};
  for(let i=0;i<864;i++){
   let opts={name:'Test',ind,team:i%3+1,stage:Math.floor(i/3)%3,fund:Math.floor(i/9)%3,goal:Math.floor(i/27)%3,market:Math.floor(i/81)%3,audience:Math.floor(i/243)%3,cofound:Math.floor(i/7)%3,evidence:i%4-1};
   const game=fresh(opts,90023+i);
   while(game.phase==='turn'){
    const j=game.log.length,n=j+1,rand=k=>rng(31302+i,100*j+k);
    if(j%3===0){game.promise=Math.floor(3*rand(7));if(rand(0)<.55)game.program=+(rand(1)>.5)}
    game.focus=Math.floor(rand(3)*5);game.audit=canAudit(game)&&rand(4)<.19;
    if(game.a.n<5&&rand(11)<.055)game.teamCmd={type:'hire',id:availableHire(game.a)};
    if(game.a.team.length&&rand(12)<.056)game.teamCmd={type:'raise',id:game.a.team[0].id};
    if(game.a.c<fixed(game.a,opts,true)*2&&game.a.v>=22&&rand(8)>.48)game.rescue=true;
    if(canTrade(game)&&rand(5)<.24){
     let v={ask:50+25*Math.floor(12*rand(6)),share:10,rights:i%3};v.share=quote(game,game.a,v).min;if(quote(game,game.a,v).ok)game.draftDeal=v
    }
    let ev=card(game);
    if(ev.topics){
     assert.equal(ev.topics.length,2,JSON.stringify({ind,j,history:game.log.map(l=>l.id),topics:ev.topics}));
     assert.notEqual(ev.topics[0].id,ev.topics[1].id);
     if(rand(67)<.45){game.topic=ev.topics[1].id;ev=card(game)}
     assert(!game.log.some(l=>l.id===ev.id));
    }
    touched.add(ev.id);
    assert(ev.options.length>0&&ev.options.length<=7);
    game.choice=game.draftDeal?ev.options.length-1:Math.floor(rand(2)*ev.options.length);
    if(game.tokens&&!game.used.includes(ev.person)&&rand(9)<.46)game.expert=ev.person;
    if(i<5){const v=preview(game,ev.options[game.choice]);const v2=preview({...game,seed:21},ev.options[game.choice]);assert.deepEqual(v,v2)}
    const before=i<4?clone(game):null;
    resolve(game);assert.equal(game.phase,'receipt');turns++;
    const l=game.log.at(-1);assert.equal(l.m,n);
    for(const news of l.a.news)if(news.pilot)outcomes[news.outcome]++;
    for(const [q,start] of [[l.a,l.before],[l.b,l.baseline]]){
     let a=q.state;
     assert.equal(round(start.c+q.other+a.profit),a.c);assert.equal(round(a.rev-q.variable-q.cost),a.profit);
     assert.equal(start.qty+q.newQty-q.lost,a.qty);assert(a.qty>=0&&q.lost>=0&&q.newQty>=0);
     for(let key of ['c','e','p','d','t','total','rev','r','profit','qty','v','b','audit','pressure'])assert(Number.isFinite(a[key]),key);
     assert(a.v>=10&&a.v<=100);assert(a.n<=5&&a.n===a.team.length+1);assert.equal(new Set(a.team.map(h=>h.id)).size,a.team.length);
     assert(a.audit<=20);assert(a.clientWins<=4);
     assert.equal(a.docs.length,new Set(a.docs.map(d=>d.m+':'+d.origin)).size);
     assert.equal(a.gap,start.gap||(a.c<=0?n:0));assert.equal(a.tired,start.tired||(a.e<=0?n:0));
    }
    assert.equal(round(Object.values(decompose(game)).reduce((p,n)=>p+n,0)),round(game.a.c-game.b.c));
    if(before){let rew=clone(game);rewind(rew,j);for(let attr of ['choice','expert','rescue','teamCmd','promise','audit','draftDeal'])rew[attr]=before[attr];resolve(rew);assert.deepEqual(rew.a,game.a);assert.deepEqual(rew.b,game.b)}
    next(game)
   }
   if(game.phase==='jury'){
    stat.final++;stat.hedef+=+mission(game);
    for(let c of juryCases(game)){assert.equal(c.choices.filter(o=>o.ok).length,1);assert.equal(new Set(c.choices.map(v=>v.label)).size,3)}
   }
   stat.deneme++;stat.nakit+=+(game.a.c<=0);stat.enerji+=+(game.a.e<=0);shots+=game.a.deals.length;press+=game.a.competitorHits;quit+=game.a.lostStaff.length;docs+=game.a.clientWins;projections+=+(game.b.tired>0||game.b.gap>0);
   assert(score(game)>=0&&score(game)<=100)
  }
  totals.push(stat)
 }
 console.table(totals);console.log({outcomes});assert(Object.values(outcomes).every(n=>n>0));
 console.log({oyun:totals.reduce((n,t)=>n+t.deneme,0),turns,coverage:touched.size,shots,press,quit,docs,projections});
 const expected=[...Object.keys(common),...Object.keys(situations),...sectors.flatMap((s,i)=>['pilot-'+i,'stage'+i+'-1','stage'+i+'-2',...s.deck.map((x,j)=>'s'+i+'-'+j)])];
 assert.deepEqual(expected.filter(id=>!touched.has(id)),[]);assert.equal(touched.size,expected.length);assert(quit>0&&press>0&&shots>0&&docs>0&&projections>0);
 for(let i=0;i<180;i++){const p=network(3+i%2,i);p.tiles=p.solution;assert.equal(connected(p).size,p.tiles.length)}
 console.log('Tüm kontroller geçti')
};
const start=new Function('document','window','URL','localStorage','assert','files','setTimeout',scripts.join('\n')+';return ('+run.toString()+')()');
start(doc,{scrollTo(){}},urls,st,assert,files,()=>{}).catch(e=>{console.error(e);process.exitCode=1});

