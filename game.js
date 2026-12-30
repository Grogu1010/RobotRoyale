'use strict';
const specs={Walker:{cost:5,hp:362,damage:80,interval:1.5,range:1,speed:.5},Ranger:{cost:3,hp:160,damage:115,wallMultiplier:.33,interval:2.5,range:7,speed:0},Blocker:{cost:2,hp:495,damage:0,interval:Infinity,range:0,speed:0},Marker:{cost:3,hp:295,damage:0,speed:0,range:0,interval:.01},'Mini Walker':{cost:3,hp:100,damage:30,interval:.75,range:1,speed:.75},'Tele-zoom':{cost:7,hp:80,damage:0,interval:Infinity,range:0,speed:1.25}};
const $=id=>document.getElementById(id);
function art(type,team){const b=team===0,c=b?'#2563eb':'#dc2626',l=b?'#60a5fa':'#f87171',p=b?'#93c5fd':'#fca5a5',d=b?'#1e3a8a':'#7f1d1d';let s='';
if(type==='Walker')s='<rect x="31" y="68" width="14" height="23" rx="4" fill="#64748b"/><rect x="55" y="68" width="14" height="23" rx="4" fill="#64748b"/><rect x="26" y="37" width="48" height="35" rx="7" fill="'+c+'"/><rect x="17" y="40" width="10" height="29" rx="4" fill="#94a3b8"/><rect x="74" y="40" width="10" height="29" rx="4" fill="#94a3b8"/><rect x="30" y="12" width="40" height="27" rx="7" fill="'+l+'"/><rect x="35" y="18" width="30" height="12" rx="4" fill="#0f172a"/><circle cx="43" cy="24" r="3" fill="white"/><circle cx="57" cy="24" r="3" fill="white"/><circle cx="50" cy="53" r="7" fill="'+p+'"/>';
if(type==='Mini Walker'){const full=art('Walker',team);s='<g transform="translate(15 20) scale(.7)">'+full.split('<g >')[1].split('</g>')[0]+'</g>';}
if(type==='Tele-zoom')s=`<g transform="translate(-8 19) scale(.37)"><path d="M43 28Q81 80 124 66C162 54 181 32 224 32C263 32 285 51 285 80C285 109 263 128 224 128C181 128 162 106 124 94Q81 80 43 132Q68 80 43 28Z" fill="${c}" stroke="${d}" stroke-width="4" stroke-linejoin="round"/><path d="M153 80L179 55Q183 51 191 51H222C253 51 270 62 270 80C270 98 253 109 222 109H191Q183 109 179 105Z" fill="#67e8f9" stroke="#172554" stroke-width="3.5" stroke-linejoin="round"/><rect x="218" y="60" width="19" height="40" rx="9.5" fill="#172554"/></g>`;
if(type==='Ranger')s='<rect x="15" y="73" width="60" height="17" rx="7" fill="#475569"/><rect x="27" y="43" width="36" height="34" rx="5" fill="'+c+'"/><rect x="23" y="18" width="39" height="29" rx="7" fill="'+l+'"/><rect x="29" y="25" width="27" height="11" rx="3" fill="#0f172a"/><circle cx="47" cy="30" r="4" fill="'+p+'"/><rect x="51" y="50" width="31" height="13" rx="3" fill="#94a3b8"/><rect x="72" y="47" width="9" height="19" rx="2" fill="#64748b"/><rect x="37" y="10" width="3" height="10" fill="#94a3b8"/>';
if(type==='Blocker')s='<rect x="22" y="76" width="56" height="14" rx="5" fill="#64748b"/><rect x="26" y="23" width="48" height="57" rx="9" fill="'+c+'"/><rect x="32" y="16" width="36" height="23" rx="5" fill="'+l+'"/><rect x="37" y="21" width="26" height="10" rx="3" fill="#0f172a"/><circle cx="44" cy="26" r="2" fill="white"/><circle cx="56" cy="26" r="2" fill="white"/><path d="M50 40 L76 48 V62 Q76 78 50 88 Q24 78 24 62 V48 Z" fill="'+c+'" stroke="'+p+'" stroke-width="3"/><path d="M50 51 V73 M39 62 H61" stroke="'+d+'" stroke-width="5"/>';
if(type==='Marker')s=`<path fill="${l}" d="M36 6H64L58 33H42ZM36 94H64L58 67H42Z"/><rect x="15" y="22" width="70" height="56" rx="16" fill="${c}" stroke="${p}" stroke-width="4"/><circle cx="50" cy="50" r="23" fill="#081427"/><circle cx="50" cy="50" r="14" fill="${p}"/><circle cx="50" cy="50" r="7" fill="white"/>`;
return '<svg viewBox="0 0 100 100" aria-hidden="true"><g '+(team===1&&(type==='Ranger'||type==='Tele-zoom')?'transform="translate(100 0) scale(-1 1)"':'')+'>'+s+'</g></svg>';}
let units,screws,walls,elapsed,regen,aiClock,winner,selected='Walker',last;
function reset(){pending=0;units=[];screws=[4,4];walls=[500,500];elapsed=regen=0;aiClock=1;winner=null;last=performance.now();$('units').replaceChildren();$('status').textContent='Select a robot, then choose a blue tile.';render();}
function deploy(team,type,row,col){if(winner!==null||!specs[type]||row<0||row>=5||col<team*6||col>=team*6+6||screws[team]<specs[type].cost)return false;const x=col+.5;if(units.some(u=>u.hp>0&&u.team===team&&u.row===row&&Math.abs(u.x-x)<.65))return false;screws[team]-=specs[type].cost;const el=document.createElement('div');el.className='unit '+type.replace(' ','-');
if(type==='Marker'){
 const beam=document.createElement('div');
 beam.className='beam';
 beam.style.cssText='left:'+x/12*100+'%;--gap:'+row*20+'%;--light:'+(team?'#ff637a':'#54e6ff');
 $('units').prepend(beam);
 el.beam=beam;
}
el.innerHTML=art(type,team)+'<div class="hp"><i></i></div>';$('units').append(el);units.push({team,type,row,x,hp:specs[type].hp,cool:0,firing:0,flash:0,ageTicks:0,el});return true;}
for(let r=0;r<5;r++)for(let c=0;c<12;c++){const b=document.createElement('button');b.className='tile'+(c>=6?' enemy':'');b.setAttribute('aria-label','Row '+(r+1)+' column '+(c+1));b.disabled=c>=6;b.onclick=()=>{if(winner!==null)return;if(!deploy(0,selected,r,c))$('status').textContent='Cannot deploy here: check screws and occupied tiles.';else $('status').textContent=selected+' deployed.';render();};$('tiles').append(b);}
for(const [type,s] of Object.entries(specs)){const b=document.createElement('button');b.className='card';b.dataset.type=type;b.innerHTML=art(type,0)+'<span><strong>'+type+'</strong>🔩 '+s.cost+' · '+s.hp+' HP<small>'+ (type==='Marker'?'78 DPS · 12s lifespan':type==='Tele-zoom'?'450 direct wall damage · teleport':s.damage?s.damage+' damage / '+s.interval+'s'+(type==='Ranger'?' · 0.33× wall damage':''):'Defensive')+'</small></span>';b.onclick=()=>{selected=type;render();};$('cards').append(b);}
document.addEventListener('keydown',e=>{const t=Object.keys(specs)[Number(e.key)-1];if(t){selected=t;render();}});$('restart').onclick=reset;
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
 if(type==='Marker'){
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
function tick(dt){
 elapsed+=dt;regen+=dt;while(regen>=3-1e-9){regen-=3;screws=screws.map(n=>Math.min(10,n+1));}
 aiClock-=dt;if(aiClock<=0){ai();aiClock=.55+Math.random()*.25;}
 const alive=units.filter(u=>u.hp>0),damage=new Map(),wallDamage=[0,0],moves=new Map();
 const hit=(v,n,flash)=>{damage.set(v,(damage.get(v)||0)+n);v.flash=Math.max(v.flash,flash);};
 for(const u of alive){u.moving=false;u.firing=Math.max(0,u.firing-dt);u.flash=Math.max(0,u.flash-dt);u.cool=u.cool<=dt+1e-9?0:u.cool-dt;}
 for(const u of alive){
 const s=specs[u.type],dir=u.team===0?1:-1,enemy=1-u.team;
 if(u.type==='Marker'){
 for(const v of alive)if(v.team!==u.team&&v.row!==u.row&&column(v)===column(u))hit(v,.78,.04);
 const age=++u.ageTicks;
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
 hit(u,u.hp,.2);
 const fx=document.createElement('div');fx.className='tele-burst';fx.style.left=(center/12*100)+'%';fx.style.top=((u.row+.5)/5*100)+'%';$('units').append(fx);setTimeout(()=>fx.remove(),250);
 }else{u.moving=true;moves.set(u,next);}
 continue;
 }
 const target=alive.filter(v=>v.team!==u.team&&v.row===u.row&&(v.x-u.x)*dir>=-0.001).sort((a,b)=>Math.abs(a.x-u.x)-Math.abs(b.x-u.x))[0];
 const dist=target?Math.abs(target.x-u.x):Infinity,edge=u.team===0?12:0,wallDist=Math.abs(edge-u.x);
 const wallReach=s.speed?.5:s.range;
 if(s.damage&&((target&&dist<=s.range+1e-8)||(!target&&walls[enemy]>0&&wallDist<=wallReach+1e-8))){
 if(u.cool===0){if(target)hit(target,s.damage,.15);else wallDamage[enemy]+=s.damage*(s.wallMultiplier??1);u.firing=.18;u.cool=s.interval;}continue;
 }
 if(s.speed){const stop=target?Math.max(0,dist-s.range):walls[enemy]>0?Math.max(0,wallDist-wallReach):Infinity;
 // Opposing moving robots share the closing distance rather than moving through one another.
 const step=target&&specs[target.type].speed&&dist>s.range?Math.min(s.speed*dt,stop*s.speed/(s.speed+specs[target.type].speed)):Math.min(s.speed*dt,stop);
 u.moving=step>0;moves.set(u,u.x+dir*step);}
 }
 for(const [u,n] of damage)u.hp-=n;
 walls=walls.map((hp,i)=>Math.max(0,hp-wallDamage[i]));
 for(const [u,x] of moves)if(u.hp>0)u.x=x;
 const crossed=new Set(alive.filter(u=>u.hp>0&&specs[u.type].speed>0&&walls[1-u.team]===0&&(u.team===0?u.x>=12:u.x<=0)).map(u=>u.team));
 if(crossed.size){winner=crossed.size===2?2:[...crossed][0];$('status').textContent=winner===2?'DRAW! Both teams crossed.':winner===0?'VICTORY! Your robot crossed the wall.':'DEFEAT! The AI crossed your wall.';}
 units=units.filter(u=>{if(u.hp>0)return true;u.el.beam?.remove();u.el.remove();return false;});
}
function render(){
 $('arena').style.setProperty('--charge',(screws[0]===10?100:regen/3*100)+'%');
 const score='<span class="blueText">YOU · 🔩 '+screws[0]+'/10 · WALL '+walls[0]+'/500</span><span class="redText">AI · 🔩 '+screws[1]+'/10 · WALL '+walls[1]+'/500</span>';if($('score').innerHTML!==score)$('score').innerHTML=score;
 document.querySelector('.wall.blue').classList.toggle('broken',walls[0]===0);document.querySelector('.wall.red').classList.toggle('broken',walls[1]===0);for(const u of units){u.el.style.left=(u.x/12*100)+'%';u.el.style.top=((u.row+.5)/5*100)+'%';u.el.querySelector('i').style.width=(Math.max(0,u.hp)/specs[u.type].hp*100)+'%';u.el.classList.toggle('walking',u.moving===true);
 u.el.classList.toggle('firing',u.firing>0);
 u.el.classList.toggle('hit',u.flash>0);}for(const b of $('cards').children){b.classList.toggle('selected',b.dataset.type===selected);b.classList.toggle('unaffordable',screws[0]<specs[b.dataset.type].cost);}}
let pending=0;
function frame(now){const dt=Math.min(.1,Math.max(0,(now-last)/1000));last=now;if(winner===null){pending+=dt;
 while(pending>=.01-1e-9&&winner===null){tick(.01);pending-=.01;}
 render();}requestAnimationFrame(frame);}reset();requestAnimationFrame(frame);