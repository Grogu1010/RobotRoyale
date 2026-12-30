'use strict';
const specs={Walker:{cost:5,hp:362,damage:80,interval:1.5,range:1,speed:.5},Ranger:{cost:3,hp:135,damage:120,wallMultiplier:.33,interval:2.5,range:7,speed:0},Blocker:{cost:2,hp:475,damage:0,interval:Infinity,range:0,speed:0},Marker:{cost:3,hp:295,damage:0,speed:0,range:0,interval:.01},'Mini Walker':{cost:3,hp:100,damage:30,interval:.75,range:1,speed:.85},'Tele-zoom':{cost:7,hp:80,damage:0,interval:Infinity,range:0,speed:1.25},
 'Hacking Viper':{cost:8,hp:420,damage:100,interval:1.5,range:1.5,speed:.25},
 Healer:{cost:3,hp:1,damage:0,interval:2,range:1,speed:0}};
const $=id=>document.getElementById(id);
function art(type,team,up=false){const b=team===0,c=b?'#2563eb':'#dc2626',l=b?'#60a5fa':'#f87171',p=b?'#93c5fd':'#fca5a5',d=b?'#1e3a8a':'#7f1d1d';let s='';
if(type==='Walker')s='<rect x="31" y="68" width="14" height="23" rx="4" fill="#64748b"/><rect x="55" y="68" width="14" height="23" rx="4" fill="#64748b"/><rect x="26" y="37" width="48" height="35" rx="7" fill="'+c+'"/><rect x="17" y="40" width="10" height="29" rx="4" fill="#94a3b8"/><rect x="74" y="40" width="10" height="29" rx="4" fill="#94a3b8"/><rect x="30" y="12" width="40" height="27" rx="7" fill="'+l+'"/><rect x="35" y="18" width="30" height="12" rx="4" fill="#0f172a"/><circle cx="43" cy="24" r="3" fill="white"/><circle cx="57" cy="24" r="3" fill="white"/><circle cx="50" cy="53" r="7" fill="'+p+'"/>';
if(type==='Mini Walker'){const full=art('Walker',team);s='<g transform="translate(15 20) scale(.7)">'+full.split('<g >')[1].split('</g>')[0]+'</g>';}
if(type==='Tele-zoom')s=`<g transform="translate(-8 19) scale(.37)"><path d="M43 28Q81 80 124 66C162 54 181 32 224 32C263 32 285 51 285 80C285 109 263 128 224 128C181 128 162 106 124 94Q81 80 43 132Q68 80 43 28Z" fill="${c}" stroke="${d}" stroke-width="4" stroke-linejoin="round"/><path d="M153 80L179 55Q183 51 191 51H222C253 51 270 62 270 80C270 98 253 109 222 109H191Q183 109 179 105Z" fill="#67e8f9" stroke="#172554" stroke-width="3.5" stroke-linejoin="round"/><rect x="218" y="60" width="19" height="40" rx="9.5" fill="#172554"/></g>`;
if(type==='Ranger')s='<rect x="15" y="73" width="60" height="17" rx="7" fill="#475569"/><rect x="27" y="43" width="36" height="34" rx="5" fill="'+c+'"/><rect x="23" y="18" width="39" height="29" rx="7" fill="'+l+'"/><rect x="29" y="25" width="27" height="11" rx="3" fill="#0f172a"/><circle cx="47" cy="30" r="4" fill="'+p+'"/><rect x="51" y="50" width="31" height="13" rx="3" fill="#94a3b8"/><rect x="72" y="47" width="9" height="19" rx="2" fill="#64748b"/><rect x="37" y="10" width="3" height="10" fill="#94a3b8"/>';
if(type==='Blocker')s='<rect x="22" y="76" width="56" height="14" rx="5" fill="#64748b"/><rect x="26" y="23" width="48" height="57" rx="9" fill="'+c+'"/><rect x="32" y="16" width="36" height="23" rx="5" fill="'+l+'"/><rect x="37" y="21" width="26" height="10" rx="3" fill="#0f172a"/><circle cx="44" cy="26" r="2" fill="white"/><circle cx="56" cy="26" r="2" fill="white"/><path d="M50 40 L76 48 V62 Q76 78 50 88 Q24 78 24 62 V48 Z" fill="'+c+'" stroke="'+p+'" stroke-width="3"/><path d="M50 51 V73 M39 62 H61" stroke="'+d+'" stroke-width="5"/>';
if(type==='Marker')s=`<path fill="${l}" d="M36 6H64L58 33H42ZM36 94H64L58 67H42Z"/><rect x="15" y="22" width="70" height="56" rx="16" fill="${c}" stroke="${p}" stroke-width="4"/><circle cx="50" cy="50" r="23" fill="#081427"/><circle cx="50" cy="50" r="14" fill="${p}"/><circle cx="50" cy="50" r="7" fill="white"/>`;
if(type==='Hacking Viper')s=`<path d="M8 62Q10 83 42 78T54 40" fill="none" stroke="${c}" stroke-width="20" stroke-linecap="round"/><path d="M20 74l5-11m8 15l2-12m11 9l-3-11" stroke="${p}" stroke-width="4"/><path d="M28 29L47 9H70L94 32L87 51H43Z" fill="${c}" stroke="${p}" stroke-width="4"/><path fill="#061628" d="M42 21L83 31L78 42H53Z"/><path fill="#84ffbc" d="M54 28L75 33L61 38Z"/><path fill="white" d="M65 51h8l-4 14zm13 0h8l-4 14z"/>`;
if(type==='Healer')s=`<path fill="${l}" d="M4 38L30 47V70L10 60ZM96 38L70 47V70L90 60Z"/><rect x="23" y="18" width="54" height="61" rx="17" fill="${c}" stroke="${p}" stroke-width="4"/><rect x="31" y="27" width="38" height="12" rx="6" fill="#081429"/><path stroke="#8dffdc" stroke-width="7" d="M50 45V69M38 57H62"/><ellipse cx="50" cy="88" rx="17" ry="3" fill="#76ffda"/>`;
if(up&&type==='Blocker')s+='<path fill="#d9baff" stroke="#7338bb" stroke-width="3" d="M69 39L96 43L74 52L99 60L73 66L93 81L63 76Z"/><path fill="#9333ea" d="M50 46L64 61L50 80L36 61Z"/>';
if(up&&type==='Walker')s+='<g class="gun"><path stroke="#dfcbff" stroke-width="5" d="M64 34H96M64 42H96"/><rect x="49" y="26" width="30" height="24" rx="6" fill="#7229cd" stroke="#e6d5ff" stroke-width="3"/><path stroke="#301545" stroke-width="6" d="M90 27V49"/></g>';
return '<svg viewBox="0 0 100 100" aria-hidden="true"><g '+(team===1&&(up||type==='Hacking Viper'||type==='Ranger'||type==='Tele-zoom')?'transform="translate(100 0) scale(-1 1)"':'')+'>'+s+'</g></svg>';}
let units,screws,walls,elapsed,regen,aiClock,winner,selected='Walker',last;
const cycles={Blocker:2,Walker:3};
let choices,counts;
function ready(team,type){
 return choices[team]===type && counts[team]===cycles[type]-1;
}
function reset(){
 choices=[null,Math.random()<.5?'Walker':'Blocker'];counts=[0,0];
 selected='Ranger';
 $('selector').hidden=false;
 $('battle').hidden=true;
 pending=0;units=[];screws=[4,4];walls=[500,500];elapsed=regen=0;aiClock=1;winner=null;last=performance.now();$('units').replaceChildren();$('status').textContent='Select a robot, then choose a blue tile.';render();}
function deploy(team,type,row,col){if(!choices[0]||winner!==null||!specs[type]||row<0||row>=5||col<team*6||col>=team*6+6||screws[team]<specs[type].cost)return false;const x=col+.5;if(units.some(u=>u.hp>0&&u.team===team&&u.row===row&&Math.abs(u.x-x)<.65))return false;screws[team]-=specs[type].cost;const el=document.createElement('div');el.className='unit '+type.replace(' ','-');
if(type==='Marker'){
 const beam=document.createElement('div');
 beam.className='beam';
 beam.style.cssText='left:'+x/12*100+'%;--gap:'+row*20+'%;--light:'+(team?'#ff637a':'#54e6ff');
 $('units').prepend(beam);
 el.beam=beam;
}
const up=ready(team,type);
if(type===choices[team])counts[team]=(counts[team]+1)%cycles[type];
el.classList.toggle('enhanced',up);
el.innerHTML=art(type,team,up)+'<div class="hp"><i></i></div>';$('units').append(el);units.push({up,heat:0,cooling:false,team,type,row,x,hp:specs[type].hp,cool:0,firing:0,flash:0,ageTicks:0,el});return true;}
for(const type of Object.keys(cycles)){
 const b=$(type);
 b.insertAdjacentHTML('afterbegin',art(type,0,true));
 b.onclick=()=>{
  choices[0]=type;
  $('selector').hidden=true;
  $('battle').hidden=false;
  last=performance.now();
  render();
 };
}
for(let r=0;r<5;r++)for(let c=0;c<12;c++){const b=document.createElement('button');b.className='tile'+(c>=6?' enemy':'');b.setAttribute('aria-label','Row '+(r+1)+' column '+(c+1));b.disabled=c>=6;b.onclick=()=>{if(winner!==null)return;if(!deploy(0,selected,r,c))$('status').textContent='Cannot deploy here: check screws and occupied tiles.';else $('status').textContent=selected+' deployed.';render();};$('tiles').append(b);}
for(const [type,s] of Object.entries(specs)){const b=document.createElement('button');b.className='card';b.dataset.type=type;b.innerHTML=art(type,0)+'<span><strong>'+type+'</strong>🔩 '+s.cost+' · '+s.hp+' HP<small>'+ (type==='Healer'?'Adjacent +20 HP / 2s':type==='Hacking Viper'?'100 bite · hacks at 40% HP':type==='Marker'?'78 DPS · 12s lifespan':type==='Tele-zoom'?'450 direct wall damage · teleport':s.damage?s.damage+' damage / '+s.interval+'s'+(type==='Ranger'?' · 0.33× wall damage':''):'Defensive')+'</small><em></em></span>';b.onclick=()=>{selected=type;render();};$('cards').append(b);}
document.addEventListener('keydown',e=>{const t=Object.keys(specs)[Number(e.key)-1];if(t&&choices[0]){selected=t;render();}});$('restart').onclick=reset;
// Resolve a Walker on a tile boundary toward the wall it is attacking.
function column(u){
 return u.team===0?Math.min(11,Math.floor(u.x+1e-8)):Math.max(0,Math.ceil(u.x-1e-8)-1);
}
function ai(){
 if(screws[1]<2)return;
 const enemies=units.filter(u=>u.team===0&&u.hp>0),friends=units.filter(u=>u.team===1&&u.hp>0);
 let best=null,urgent=null;
 for(let row=0;row<5;row++){
 const foes=enemies.filter(u=>u.row===row),allies=friends.filter(u=>u.row===row);
 const mobile=foes.filter(u=>specs[u.type].speed),tele=foes.filter(u=>u.type==='Tele-zoom');
 const threat=mobile.reduce((n,u)=>n+Math.max(0,u.x-5)*1.4+u.hp/150,0);
 const support=allies.filter(u=>u.type==='Ranger').length;
 const front=allies.filter(u=>u.type==='Walker'||u.type==='Blocker');
 for(const [type,s] of Object.entries(specs))for(let col=6;col<12;col++){
 const x=col+.5;
 if(friends.some(u=>u.row===row&&Math.abs(u.x-x)<.65))continue;
 const reachable=foes.filter(u=>u.x<=x&&x-u.x<=7);
 const count=friends.filter(u=>u.type===type).length,local=allies.filter(u=>u.type===type).length;
 let score=-Infinity,defence=false;
 if(type==='Healer'){
 const wounded=friends.filter(v=>Math.abs(column(v)-col)+Math.abs(v.row-row)===1&&v.hp<specs[v.type].hp);
 if(!wounded.length&&!(col===11&&walls[1]>0&&walls[1]<500))continue;
 score=9+wounded.length*5+(col===11&&walls[1]<500?5:0)-count*6-foes.length*3;
 }else if(type==='Hacking Viper'){
 score=7+reachable.filter(v=>v.hp<=200).length*6+front.length*3-(col-6)*2-local*8;
 }else if(type==='Marker'){
 const victims=enemies.filter(u=>u.row!==row&&column(u)===col);
 const incoming=enemies.filter(u=>u.type==='Tele-zoom'&&u.ageTicks<350&&u.row!==row&&col===10);
 if(!victims.length&&!incoming.length)continue;
 if(friends.some(u=>u.type==='Marker'&&column(u)===col))continue;
 score=8*victims.length+8*incoming.length+victims.reduce((n,u)=>n+Math.max(0,u.x-7),0)-foes.length*2;
 defence=col>=9||incoming.length>0;
 }else if(type==='Blocker'){
 const ahead=mobile.filter(u=>u.x<=x);
 const intercept=tele.some(u=>u.ageTicks<350&&col>=10||u.ageTicks>=350&&u.x<=x&&col>=10);
 const protects=allies.some(u=>(u.type==='Ranger'||u.type==='Marker')&&u.x>x);
 if(!ahead.length&&!intercept&&!protects)continue;
 score=2+ahead.reduce((n,u)=>n+Math.max(0,u.x-5)*1.5,0)+(protects?7:0)+(intercept?15:0)-local*9;
 if(ahead.length)score-=Math.max(0,x-Math.max(...ahead.map(u=>u.x))-1)*1.3;
 defence=intercept||ahead.some(u=>u.x>=8);
 }else if(type==='Ranger'){
 score=5+reachable.length*3+threat*.6+front.filter(u=>u.x<x).length*5-local*7;
 if(!reachable.length)score+=col===6&&walls[0]>0?5:-6;
 score-=(col-6)*.45;
 defence=reachable.some(u=>u.x>=8);
 }else if(type==='Walker'){
 score=12+support*5-foes.length*2-local*5-(col-6)*1.2+(walls[0]===0?8:0);
 if(front.some(u=>u.type==='Blocker'&&u.x<x))score+=3;
 }else if(type==='Mini Walker'){
 score=7+support*2+(foes.length===0?5:0)+(walls[0]===0?15:0)-foes.length*3-local*6-(col-6)*1.3;
 }else if(type==='Tele-zoom'){
 const guarded=foes.some(u=>u.x<=2.5)||enemies.some(u=>u.type==='Marker'&&u.row!==row&&column(u)<=1);
 score=(guarded?-8:15)+(walls[0]<=450?7:0)+(walls[0]===0?12:0)-local*8+(col-6)*.2;
 }
 if(ready(1,type))score+=4;
 score-=count*(type==='Mini Walker'?4:2);
 score+=Math.random()*.25;
 const choice={type,row,col,score};
 if(!best||score>best.score)best=choice;
 if(defence&&s.cost<=screws[1]&&score>=12&&(!urgent||score>urgent.score))urgent=choice;
 }
 }
 const choice=urgent||best;
 if(choice&&choice.score>=3&&screws[1]>=specs[choice.type].cost)deploy(1,choice.type,choice.row,choice.col);
}
// One tick is 10 ms. Heat counts firing ticks, including gaps between rounds.
function minigun(u,alive,hit,wallDamage){
 if(u.cooling){
  if(--u.heat===0)u.cooling=false;
  return;
 }
 const enemy=1-u.team;
 let distance=walls[enemy]>0?Math.abs((enemy?12:0)-u.x):Infinity;
 let target=null;
 for(const v of alive){
  const d=Math.abs(v.x-u.x);
  if(v.team===enemy&&v.row===u.row&&d<distance){target=v;distance=d;}
 }
 if(distance>4+1e-8){
  if(u.heat)u.cooling=--u.heat>0;
  return;
 }
 u.el.classList.toggle('reverse',!!target&&(target.x-u.x)*(enemy?1:-1)<0);
 if(u.heat%10===0){
  if(target)hit(target,7,.045);
  else wallDamage[enemy]+=7;
  u.firing=.05;
 }
 if(++u.heat===700)u.cooling=true;
}
function convert(v,team){
 v.team=team;
 v.hp=Math.ceil(specs[v.type].hp*.4);
 v.el.querySelector('svg').outerHTML=art(v.type,team,v.up);
 if(v.el.beam)v.el.beam.style.setProperty('--light',team?'#ff637a':'#54e6ff');
 v.el.classList.add('hacked');
 setTimeout(()=>v.el.classList.remove('hacked'),500);
}
function tick(dt){
 if(!choices[0])return;
 const bites=new Map(),spent=new Set(),repairs=[0,0],heals=new Map();
 elapsed+=dt;regen+=dt;while(regen>=3-1e-9){regen-=3;screws=screws.map(n=>Math.min(10,n+1));}
 aiClock-=dt;if(aiClock<=0){ai();aiClock=.55+Math.random()*.25;}
 const alive=units.filter(u=>u.hp>0),damage=new Map(),wallDamage=[0,0],moves=new Map();
 const hit=(v,n,flash)=>{damage.set(v,(damage.get(v)||0)+n);v.flash=Math.max(v.flash,flash);};
 for(const u of alive){u.moving=false;u.firing=Math.max(0,u.firing-dt);u.flash=Math.max(0,u.flash-dt);u.cool=u.cool<=dt+1e-9?0:u.cool-dt;}
 for(const u of alive){
 const s=specs[u.type],dir=u.team===0?1:-1,enemy=1-u.team;
 if(u.type==='Healer'){
  if(++u.ageTicks%200===0){
   for(const v of alive)if(v.team===u.team&&Math.abs(column(v)-column(u))+Math.abs(v.row-u.row)===1)
    heals.set(v,(heals.get(v)||0)+20);
   if(column(u)===(u.team?11:0)&&walls[u.team]>0)repairs[u.team]+=20;
   u.firing=.35;
  }
  continue;
 }
 if(u.up&&u.type==='Walker')minigun(u,alive,hit,wallDamage);
 if(u.up&&u.type==='Blocker'){
  if(!u.cool){
   for(const v of alive){
    const ahead=(v.x-u.x)*dir;
    if(v.team===enemy&&v.row===u.row&&ahead>=0&&ahead<=1.000001){
     hit(v,185,.15);u.cool=1;u.firing=.2;
    }
   }
  }
  continue;
 }
 if(u.type==='Marker'){
 for(const v of alive)if(v.team!==u.team&&v.row!==u.row&&column(v)===column(u))hit(v,.78,.04);
 const age=++u.ageTicks;
 if(age>=1200)spent.add(u);
 const decay=Math.floor(age*295/1200)-Math.floor((age-1)*295/1200);
 if(decay)damage.set(u,(damage.get(u)||0)+decay);
 continue;
 }
 if(u.type==='Tele-zoom'){
 const age=++u.ageTicks;if(age<350)continue;
 const x=age===350?(u.team===0?10.5:1.5):u.x;
 const next=x+dir*s.speed*dt,edge=u.team===0?12:0;
 const collision=alive.filter(v=>v.team!==u.team&&v.row===u.row&&v.x>=Math.min(x,next)-.5&&v.x<=Math.max(x,next)+.5).sort((a,b)=>Math.abs(a.x-x)-Math.abs(b.x-x))[0];
 const wallContact=walls[enemy]>0&&Math.abs(edge-next)<=.5;
 if(collision||wallContact){
 const center=collision?collision.x:next;
 const col=column({...u,x:center});
 for(const v of alive)if(v.team!==u.team&&Math.abs(v.row-u.row)<=1&&Math.abs(column(v)-col)<=1)hit(v,100,.2);
 if(wallContact&&!collision)wallDamage[enemy]+=450;
 else if(Math.abs(edge-center)<=1.5)wallDamage[enemy]+=100;
 spent.add(u);
 const fx=document.createElement('div');fx.className='tele-burst';fx.style.left=(center/12*100)+'%';fx.style.top=((u.row+.5)/5*100)+'%';$('units').append(fx);setTimeout(()=>fx.remove(),250);
 }else{u.moving=true;moves.set(u,next);}
 continue;
 }
 const target=alive.filter(v=>v.team!==u.team&&v.row===u.row&&(v.x-u.x)*dir>=-0.001).sort((a,b)=>Math.abs(a.x-u.x)-Math.abs(b.x-u.x))[0];
 const dist=target?Math.abs(target.x-u.x):Infinity,edge=u.team===0?12:0,wallDist=Math.abs(edge-u.x);
 const wallReach=s.speed?.5:s.range;
 if(s.damage&&((target&&dist<=s.range+1e-8)||(!target&&walls[enemy]>0&&wallDist<=wallReach+1e-8))){
 if(u.cool===0){if(target){
 hit(target,s.damage,.15);
 if(u.type==='Hacking Viper')bites.set(target,u.team);
 }else wallDamage[enemy]+=s.damage*(s.wallMultiplier??1);u.firing=.18;u.cool=s.interval;}continue;
 }
 if(s.speed){const stop=target?Math.max(0,dist-s.range):walls[enemy]>0?Math.max(0,wallDist-wallReach):Infinity;
 // Opposing moving robots share the closing distance rather than moving through one another.
 const step=target&&specs[target.type].speed&&dist>s.range?Math.min(s.speed*dt,stop*s.speed/(s.speed+specs[target.type].speed)):Math.min(s.speed*dt,stop);
 u.moving=step>0;moves.set(u,u.x+dir*step);}
 }
 for(const [u,n] of heals){
  u.hp=Math.min(specs[u.type].hp,u.hp+n);
  u.el.classList.add('healed');
  setTimeout(()=>u.el.classList.remove('healed'),360);
 }
 for(const [u,n] of damage){
  u.hp-=n;
  if(u.hp<=0&&bites.has(u)&&!spent.has(u)&&u.hp+100>0){
   moves.delete(u);
   convert(u,bites.get(u));
  }
 }
 for(const u of spent)u.hp=0;
 walls=walls.map((hp,i)=>Math.max(0,Math.min(500,hp+repairs[i])-wallDamage[i]));
 for(const [u,x] of moves)if(u.hp>0)u.x=x;
 const crossed=new Set(alive.filter(u=>u.hp>0&&specs[u.type].speed>0&&walls[1-u.team]===0&&(u.team===0?u.x>=12:u.x<=0)).map(u=>u.team));
 if(crossed.size){winner=crossed.size===2?2:[...crossed][0];$('status').textContent=winner===2?'DRAW! Both teams crossed.':winner===0?'VICTORY! Your robot crossed the wall.':'DEFEAT! The AI crossed your wall.';}
 units=units.filter(u=>{if(u.hp>0)return true;u.el.beam?.remove();u.el.remove();return false;});
}
function render(){
 $('arena').style.setProperty('--charge',(screws[0]===10?100:regen/3*100)+'%');
 const score='<span class="blueText">YOU · 🔩 '+screws[0]+'/10 · WALL '+Math.ceil(walls[0])+'/500</span><span class="redText">AI · 🔩 '+screws[1]+'/10 · WALL '+Math.ceil(walls[1])+'/500</span>';if($('score').innerHTML!==score)$('score').innerHTML=score;
 for(const i of [0,1])document.querySelector(i?'.wall.red':'.wall.blue').style.setProperty('--life',walls[i]/5+'%');
 document.querySelector('.wall.blue').classList.toggle('broken',walls[0]===0);document.querySelector('.wall.red').classList.toggle('broken',walls[1]===0);for(const u of units){u.el.style.left=(u.x/12*100)+'%';u.el.style.top=((u.row+.5)/5*100)+'%';u.el.querySelector('i').style.width=(Math.max(0,u.hp)/specs[u.type].hp*100)+'%';u.el.classList.toggle('walking',u.moving===true);
 u.el.classList.toggle('firing',u.firing>0);
 u.el.classList.toggle('cooling',u.cooling);
 u.el.classList.toggle('hit',u.flash>0);}for(const b of $('cards').children){const t=b.dataset.type,active=t===choices[0],next=ready(0,t);
 b.classList.toggle('ready',next);
 const label=active?(next?'◆ UPGRADE READY':'◆ Cycle '+(counts[0]+1)+' / '+cycles[t]):'';
 const tag=b.querySelector('em');
 if(tag.textContent!==label)tag.textContent=label;
 if(next!==!!b.up){b.up=next;b.querySelector('svg').outerHTML=art(t,0,next);}
 b.classList.toggle('selected',b.dataset.type===selected);b.classList.toggle('unaffordable',screws[0]<specs[b.dataset.type].cost);}}
let pending=0;
function frame(now){const dt=Math.min(.1,Math.max(0,(now-last)/1000));last=now;if(choices[0]&&winner===null){pending+=dt;
 while(pending>=.01-1e-9&&winner===null){tick(.01);pending-=.01;}
 render();}requestAnimationFrame(frame);}reset();requestAnimationFrame(frame);