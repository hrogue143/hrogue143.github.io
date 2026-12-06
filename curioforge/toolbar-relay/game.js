'use strict';
(() => {
const $ = id => document.getElementById(id);
const MODES = {
  untimed: {name:'Untimed', seconds:0, label:'No limit', bars:0},
  easy: {name:'Easy', seconds:150, label:'2:30', bars:1},
  medium: {name:'Medium', seconds:90, label:'1:30', bars:2},
  hard: {name:'Hard', seconds:45, label:'0:45', bars:3}
};
const PROGRAMS = ['photoshop', 'illustrator', 'indesign', 'premiere'];
const COUNT_BEAT_MS = 1000;
const storage = relayStorage;
let soundOn = storage.get('sound', false) === true;
let motionSetting = storage.get('reducedMotion', null);
const systemMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const reduced = () => motionSetting === null ? systemMotion.matches : motionSetting;
let audio = null;
let preferredMode = storage.get('difficulty', 'easy');
if (!Object.hasOwn(MODES, preferredMode)) preferredMode = 'easy';
let returnToPicker = false;
let selectedApp = null;
let playerMenuDraft = null;
let round, dialogKind = '', pendingChange = null, drag = null, mutedClick = null;
let anims = new Set();
let lastClock = '', lastCharge = '', lastAnnouncement = 0;
const holds = new Set();
const arena = $('arena'), dock = $('dock'), blocks = $('blocks'), slots = $('slots'), modal = $('dialog');
const icon = id => `<svg class="ic" aria-hidden="true"><use href="#i-${id}"/></svg>`;
const escapeText = text => String(text).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const glyph = tool => '<svg class="adobe-tool" aria-hidden="true" focusable="false" viewBox="0 0 24 24"><use href="#'+tool.symbol+'"/></svg>';
const timeText = seconds => Math.floor(seconds/60) + ':' + String(seconds%60).padStart(2,'0');
const clamp = (value,min,max) => Math.max(min,Math.min(max,value));
const now = () => performance.now();
const currentAge = () => Math.max(0,(holds.size ? round.holdAt : now()) - round.since);
const coords = tool => {
  const row = Math.floor(tool.slot / round.pack.cols) + 1;
  return round.pack.cols === 1 ? 'row ' + row : 'row ' + row + ', ' + (tool.slot % 2 ? 'right' : 'left');
};
const toolBy = id => round.byId.get(id);
const activeTool = id => id && round.active.has(id) && !round.placed.has(id);
const remaining = () => round.bankOrder.filter(activeTool);
const shuffle = array => {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random()*(i+1));
    [array[i],array[j]] = [array[j],array[i]];
  }
  return array;
};
function beep(type) {
  if (!soundOn) return;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return;
  try {
    if (!audio) audio = new Ctx();
    if (audio.state === 'suspended') {
      if (!navigator.userActivation?.hasBeenActive) return;
      audio.resume().catch(()=>{});
    }
    if (audio.state !== 'running') return;
    const tones = {count:[390], go:[530,790], good:[520,710], wrong:[200], hint:[590], end:[560,710,840], low:[310]};
    const at = audio.currentTime;
    for (const [i,freq] of (tones[type] || []).entries()) {
      const o = audio.createOscillator(), a = audio.createGain();
      const start = at + i*.075;
      o.type = 'sine'; o.frequency.value = freq;
      a.gain.setValueAtTime(.0001,start); a.gain.exponentialRampToValueAtTime(.06,start+.009);
      a.gain.exponentialRampToValueAtTime(.0001,start+.10);
      o.connect(a); a.connect(audio.destination); o.start(start); o.stop(start+.11);
    }
  } catch { /* Audio is optional. */ }
}

function say(message) {
  const n = ++lastAnnouncement;
  $('announcer').textContent = '';
  setTimeout(()=>{ if (n===lastAnnouncement) $('announcer').textContent=message; },20);
}
function feedback(message,kind='neutral') {
  const icons = {neutral:'pointer',right:'check',wrong:'close',hint:'light',study:'book',end:'flag'};
  $('feedback').dataset.kind=kind;
  $('feedback').querySelector('.feedback-icon').innerHTML=icon(icons[kind]);
  $('feedbackText').textContent=message;
}
function animate(element, frames, options) {
  if (reduced() || typeof element.animate!=='function') return;
  const anim=element.animate(frames,options); anims.add(anim);
  if(holds.size) anim.pause();
  anim.onfinish=anim.oncancel=()=>anims.delete(anim);
  return anim;
}
function stopAnimations() {
  for (const a of anims) a.cancel();
  anims.clear();
}
function hold(reason,on) {
  if (!round) return;
  if (on) {
    if (holds.has(reason)) return;
    if (!holds.size) { round.holdAt=now(); for (const a of anims) a.pause(); }
    holds.add(reason);
  } else {
    if (!holds.delete(reason)) return;
    if (!holds.size) {
      round.since+=now()-round.holdAt;
      for (const a of anims) if (a.playState==='paused') a.play();
    }
  }
  arena.toggleAttribute('data-held',holds.size>0);
}
function phase(name) {
  round.phase=name; round.since=now();
  if (holds.size) round.holdAt=round.since;
  arena.dataset.phase=name;
}
function updateCharges() {
  const s=round, alreadyHinted=s.selected && s.hinted.has(s.selected);
  const signature=[s.hints,s.charge,s.phase,!!alreadyHinted].join('/');
  if(signature===lastCharge)return;
  lastCharge=signature;
  const button=$('hint'), untilNext=3-s.charge;
  button.disabled=s.phase!=='playing' || (s.hints===0 && !alreadyHinted);
  $('hintCount').textContent=s.hints;
  const label='Use a hint, '+s.hints+' of 3 available';
  button.setAttribute('aria-label',label);
  button.title=label+'. '+untilNext+' more unhinted '+(untilNext===1?'placement earns':'placements earn')+' a hint.';
}
function drawFocus(tool) {
  const b=$('focusBody');
  if (!tool) { b.innerHTML='<p class="focus-placeholder">Select a tool to see its name, shortcut, and use.</p>'; return; }
  b.innerHTML=`<div class="focus-chosen"><span class="tool-sample">${glyph(tool)}</span><strong>${escapeText(tool.name)}</strong>${tool.key?'<kbd>'+escapeText(tool.key)+'</kbd>':''}</div><p class="focus-example">${escapeText(tool.use)}</p>`;
}
function slotLabel(tool, face) {
  const position=coords(tool);
  return face==='empty' ? 'Empty slot, '+position : tool.name+', '+position+(face==='locked'?', correctly placed':face==='prefilled'?', already in place':'');
}
function setSlot(tool, face) {
  const el=round.slotEls.get(tool.id);
  el.className='slot '+(face==='empty'?'empty':'filled '+face);
  el.classList.toggle('has-flyout',!!tool.flyout);
  el.classList.toggle('section-start',!!tool.sectionStart);
  el.dataset.face=face;
  el.innerHTML=face==='empty' ? '<span aria-hidden="true">'+String(tool.slot+1).padStart(2,'0')+'</span>' : glyph(tool);
  el.setAttribute('aria-label',slotLabel(tool,face));
  el.disabled=face!=='empty' || round.phase!=='playing';
  el.tabIndex=-1;
}
function setBankFocus(id,focus=false) {
  if (!id || !activeTool(id)) return;
  for(const [k,el] of round.tileEls) el.tabIndex=k===id && round.phase==='playing'?0:-1;
  if(focus) focusTool(round.tileEls.get(id));
}
function footerFor(app) {
  const dots='<span class="edit-dots">•••</span>';
  const swatches='<span class="ink-pair"><i class="back-ink"></i><i class="front-ink"></i></span>';
  const modes='<span class="display-icon"><i></i></span>';
  if (app==='premiere') return '';
  if (app==='photoshop') return dots+swatches+'<span class="mask-icon"></span>'+modes;
  if (app==='indesign') return swatches+'<span class="type-format">▣ &nbsp; T</span>'+modes;
  return swatches+'<span class="paint-types"><i></i><i></i><i></i></span>'+modes+dots;
}
function renderLeaderboard() {
  if (!round) return;
  const mode = round.originMode, name = relayPlayers.name;
  const challenge=!!round.lesson, activity=relayLearning.activities[round.activity];
  $('leaderContext').textContent = round.pack.name + ' · ' + (challenge?activity.name+' · ':'') + MODES[mode].name;
  $('rankScoreLabel').textContent=challenge?'Accuracy':'Tools';
  $('rankScoreLabel').title=challenge?'First-try accuracy in a completed round':'Most tools placed';
  $('rankTimeLabel').title=challenge?'Active time':'Time to reach this tool count';
  $('playingAs').textContent = name || 'Guest';
  $('editPlayer').title = name ? 'Edit nickname or switch player' : 'Set nickname';
  $('leaderScope').textContent = (round.review ? 'Targeted practice is unranked' : 'Personal bests') + ' · ' + relayPlayers.scope;
  const entries = relayPlayers.rankings(round.app, challenge?round.activity+'-'+mode:mode);
  const scroll = $('rankScroll').scrollTop;
  const rows = entries.map((entry, index) => {
    const row = document.createElement('tr');
    if (entry.id === relayPlayers.id) row.setAttribute('aria-current', 'true');
    const score=challenge?(entry.total?Math.round(100*entry.n/entry.total)+'%':'—'):entry.n;
    for (const value of [index + 1, entry.name, score, (entry.total || entry.n) ? timeText(entry.seconds) : '—']) {
      const cell = document.createElement('td');
      cell.textContent = value;
      row.append(cell);
    }
    return row;
  });
  $('rankRows').replaceChildren(...rows);
  $('rankTable').hidden = !rows.length;
  $('emptyRanks').hidden = !!rows.length;
  $('rankScroll').scrollTop = scroll;
}
function savePlacement() {
  if (round.review) return false;
  if (round.lesson) {
    const l=round.lesson;
    return l.completed && relayPlayers.record(round.app,round.activity+'-'+round.mode,l.earned,Math.floor(round.endedAt/1000),l.graded);
  }
  if (!round.placed.size) return false;
  return relayPlayers.record(round.app, round.mode, round.placed.size, round.lastPlacementSeconds);
}
function makeBoard() {
  const s=round, pack=s.pack, nSlots=Math.max(...pack.tools.map(t=>t.slot))+1;
  document.body.dataset.state='play';
  document.body.dataset.app=s.app;
  arena.style.setProperty('--rows',Math.ceil(nSlots/pack.cols));
  arena.style.setProperty('--cols',pack.cols);
  $('swatches').innerHTML=footerFor(s.app);

  const atSlot=new Map(pack.tools.map(t=>[t.slot,t]));
  slots.replaceChildren();blocks.replaceChildren();
  for(let n=0;n<nSlots;n++) {
    const tool=atSlot.get(n);
    if (!tool){const gap=document.createElement('span');gap.setAttribute('aria-hidden','true');slots.append(gap);continue;}
    const el=document.createElement('button');el.type='button';el.dataset.id=tool.id;slots.append(el);s.slotEls.set(tool.id,el);
    setSlot(tool,s.active.has(tool.id)?'study':'prefilled');
  }
  s.bankOrder.forEach(id=>{
    const t=toolBy(id),el=document.createElement('button');
    el.type='button';el.className='tile';el.dataset.id=id;el.tabIndex=-1;el.disabled=true;
    el.setAttribute('aria-label',t.name);el.title=t.name;el.innerHTML=glyph(t);
    s.seeds.set(id,{x:Math.random()*2-1,y:Math.random()*2-1,tilt:Math.random()*17-8.5});
    s.tileEls.set(id,el);blocks.append(el);
  });
  $('boardName').textContent=pack.name;
  $('preset').textContent=pack.preset+' · '+(s.review?'Targeted practice':MODES[s.mode].name);
  $('boardBadge').dataset.app=s.app;
  $('boardBadge').textContent=pack.badge;
  $('total').textContent=s.active.size; $('placed').textContent='0';
  $('pause').innerHTML=icon('pause');$('pause').title='Pause round';$('pause').setAttribute('aria-label','Pause round');
  layoutTiles();drawFocus(null);updateCharges();drawClock(0);renderLeaderboard();
}
function layoutTiles() {
  if(!round || round.lesson) return;
  const width=arena.clientWidth,height=arena.clientHeight;
  if(!width || !height) return;
  const dockW=dock.offsetWidth, outer=width<430?7:15, inner=width<430?9:18;
  const lane=(width-dockW)/2-outer-inner, marginY=width<430?18:23;
  const cue=$('countLane');
  const leftTop=Math.max(marginY,cue.offsetTop+cue.offsetHeight+8);
  const bank=round.bankOrder, leftN=Math.ceil(bank.length/2);
  for(let side=0;side<2;side++) {
    const ids=side?bank.slice(leftN):bank.slice(0,leftN);
    if (!ids.length) continue;
    const top=side===0?leftTop:marginY, usableHeight=height-top-marginY;
    const nCols=clamp(Math.round(Math.sqrt(ids.length*lane/usableHeight)),1,Math.min(4,ids.length));
    const nRows=Math.ceil(ids.length/nCols);
    const cw=lane/nCols, ch=usableHeight/nRows;
    const size=Math.max(23,Math.min(width>1050?65:width<430?48:56,cw*.81,ch*.80));
    const left=side?(width+dockW)/2+inner:outer;
    ids.forEach((id,i)=>{
      const row=Math.floor(i/nCols), col=i%nCols, onRow=Math.min(nCols,ids.length-row*nCols);
      const seed=round.seeds.get(id);
      const x=left+(col+.5+(nCols-onRow)/2)*cw+seed.x*Math.max(0,(cw-size*1.18)/2)*.78;
      const y=top+(row+.5)*ch+seed.y*Math.max(0,(ch-size*1.18)/2)*.83;
      const el=round.tileEls.get(id);
      el.style.setProperty('--x',x+'px');el.style.setProperty('--y',y+'px');el.style.setProperty('--size',size+'px');
      el.style.setProperty('--r',seed.tilt+'deg');round.landings.set(id,{x,y,size,r:seed.tilt});
    });
  }
}
function startRound(app,mode,reviewIds=null,originMode=mode) {
  cancelDrag();
  if(modal.open) dismissDialog();
  stopAnimations();holds.clear();lastClock='';lastCharge='';
  $('lessonArea').hidden=true;arena.hidden=false;$('hintCount').hidden=false;
  $('progressLabel').textContent='Placed';$('hintLabel').textContent='Hint';
  const pack=TOOLBARS[app], active=new Set(reviewIds || pack.tools.map(t=>t.id));
  round={app,mode,originMode,activity:'rebuild',pack,active,review:!!reviewIds,byId:new Map(pack.tools.map(t=>[t.id,t])),
    bankOrder:shuffle([...active]),slotEls:new Map(),tileEls:new Map(),landings:new Map(),seeds:new Map(),
    placed:new Set(),hinted:new Set(),mistakes:new Set(),hints:3,charge:0,attempts:0,
    selected:null,focusId:null,phase:'show',since:now(),holdAt:now(),lastCount:'',warned:false,endedAt:0,lastPlacementSeconds:0,reason:''};
  phase('show');arena.removeAttribute('data-held');$('countLayer').hidden=true;makeBoard();
  const study=round.review?'Study the review tools. The other tools stay in place.':'Study the tool positions.';
  feedback(study+' At GO, drag a tool to its slot or tap the tool, then its slot.','study');
  if(window.scrollY>0) window.scrollTo(0,0);
  animate(dock,[{opacity:.35,transform:'translate(-50%,-50%) translateY(-12px)'},{opacity:1,transform:'translate(-50%,-50%)'}],{duration:280,easing:'ease-out'});
  if(document.hidden) hold('hidden',true);
}
function scatter() {
  phase('scatter');
  showCount('1','Scramble');
  feedback('Watch the tools scatter. Start placing them at GO!','study');
  layoutTiles();
  const a=arena.getBoundingClientRect(), width=arena.clientWidth,height=arena.clientHeight;
  round.bankOrder.forEach((id,i)=>{
    const t=toolBy(id),target=round.landings.get(id),slot=round.slotEls.get(id),origin=slot.getBoundingClientRect();
    const sx=origin.left+origin.width/2-a.left,sy=origin.top+origin.height/2-a.top;
    const side=target.x<width/2?-1:1;
    const midX=width/2-side*width*(.10+((i*7)%17)/120);
    const midY=clamp(height*(.24+((i*13)%53)/100),24,height-24);
    const tx=(x,y,r,scale)=>`translate(-50%,-50%) translate(${x-target.x}px,${y-target.y}px) rotate(${r}deg) scale(${scale})`;
    setSlot(t,'empty');
    const tile=round.tileEls.get(id);tile.classList.add('show');
    animate(tile,[{transform:tx(sx,sy,0,.44),offset:0},{transform:tx(sx+side*7,sy-20,-side*10,.82),offset:.15},{transform:tx(midX,midY,side*33,1),offset:.52},{transform:tx(target.x+side*5,target.y-4,target.r-3,1.03),offset:.87},{transform:tx(target.x,target.y,target.r,1),offset:1}],{duration:800+(i%5)*20,easing:'cubic-bezier(.23,.64,.29,1)'});
  });
}
function showCount(word,caption) {
  $('countLayer').hidden=false;
  if(round.lastCount!==word) {
    round.lastCount=word;$('countWord').textContent=word;$('countTag').textContent=caption;
    animate($('countWord'),[{transform:'scale(1.18)'},{transform:'scale(1)'}],{duration:220,easing:'ease-out'});
    if(word!=='GO!') beep('count');
    say(word==='GO!'?'Go! Begin placing tools.':word);
  }
}
function beginPlay() {
  // Settle every tool at its destination before opening input.
  stopAnimations();
  phase('playing');
  for(const [id,el] of round.tileEls) {el.disabled=false;round.slotEls.get(id).disabled=false;}
  setBankFocus(round.bankOrder[0]);updateCharges();drawClock(0);showCount('GO!','Place tools');beep('go');
  feedback('Drag a tool to its slot, or tap a tool and then a slot.');
}
function drawClock(ms) {
  const limit=MODES[round.mode].seconds;
  const sec=limit?Math.max(0,limit-Math.floor(ms/1000)):Math.floor(ms/1000);
  const low=!!limit && sec<=10 && (round.phase==='playing' || (round.phase==='done' && round.reason==='Time’s up'));
  const sig=sec+':'+low+':'+round.mode;
  if(sig===lastClock) return;
  lastClock=sig;$('clock').textContent=timeText(sec);
  $('clockBox').classList.toggle('urgent',low);$('clockLabel').textContent=low?'Time low':limit?'Time left':'Elapsed';
  if(low && round.phase==='playing' && !round.warned) {round.warned=true;say('Ten seconds or less remaining.');beep('low');}
}
function tick() {
  if(round && !holds.size) {
    const age=currentAge();
    switch(round.phase) {
      case 'quiz': drawLessonClock(age);break;
      case 'show':
        if(age>=(round.mode==='untimed'?4800:3000)) {phase('count');showCount('3','Study');}
        break;
      case 'count':
        if(age>=2*COUNT_BEAT_MS) scatter();
        else if(age>=COUNT_BEAT_MS) showCount('2','Study');
        break;
      case 'scatter':
        if(age>=COUNT_BEAT_MS) beginPlay();
        break;
      case 'playing':
        if(age>640) $('countLayer').hidden=true;
        if(drag?.ghost) scrollDuringDrag();
        if(MODES[round.mode].seconds && age>=MODES[round.mode].seconds*1000) finish('Time’s up');
        else drawClock(age);
        break;
    }
  }
  requestAnimationFrame(tick);
}
function mayPlay() {
  if(!round || round.phase!=='playing' || holds.size) return false;
  const limit=MODES[round.mode].seconds;
  if(limit && currentAge()>=limit*1000) { finish('Time’s up');return false; }
  return true;
}
function updateSelection() {
  for(const [id,el] of round.tileEls) {
    const selected=round.selected===id;
    el.classList.toggle('selected',selected);el.setAttribute('aria-pressed',String(selected));
    const slot=round.slotEls.get(id);
    slot.classList.toggle('hinted',selected && round.hinted.has(id) && activeTool(id));
  }
  updateCharges();
}
function pick(id, keyboard=false, announce=true) {
  if(!mayPlay() || !activeTool(id)) return;
  round.selected=id; round.focusId=id;
  const t=toolBy(id);setBankFocus(id);drawFocus(t);updateSelection();
  if(announce) {
    if(round.hinted.has(id)) feedback(t.name+' belongs in '+coords(t)+'.','hint');
    else feedback(t.name+' selected. Choose a toolbar slot.');
  }
  if(keyboard) focusTool(firstEmptySlot());
}
function focusTool(el) {
  if (!el) return;
  el.focus({preventScroll:true});
  el.scrollIntoView({block:'nearest',inline:'nearest'});
}
function firstEmptySlot() {
  return [...round.slotEls.values()].find(el=>el.dataset.face==='empty');
}
function clearPick() {
  const prev=round.selected;round.selected=null;updateSelection();
  if(prev&&activeTool(prev)) setBankFocus(prev,true);
  feedback('Pick another tool, then choose a slot.');
}
function useHint() {
  if(!mayPlay()) return;
  const id=round.selected || remaining().find(id=>!round.hinted.has(id)) || remaining()[0];
  if(!id) return;
  if(!round.hinted.has(id)) {
    if(round.hints<=0) {feedback('Place 3 tools without hints to recharge.','hint');return;}
    round.hints--;round.hinted.add(id);
  }
  pick(id,false,false);
  const t=toolBy(id);feedback('Place '+t.name+' in '+coords(t)+'.','hint');
  beep('hint');
}
function place(slotId, keyboard=false) {
  if(!mayPlay()) return;
  const id=round.selected,slot=round.slotEls.get(slotId);
  if(!id) {feedback('Select a scattered tool first.');return;}
  if(!activeTool(id) || !slot || slot.dataset.face!=='empty') return;
  const t=toolBy(id);
  round.attempts++;
  if(id!==slotId) {
    round.mistakes.add(id);slot.classList.add('wrong');slot.textContent='×';
    const r=round;
    setTimeout(()=>{if(round===r && slot.dataset.face==='empty'){slot.classList.remove('wrong');slot.innerHTML='<span aria-hidden="true">'+String(toolBy(slotId).slot+1).padStart(2,'0')+'</span>';}},390);
    animate(slot,[{transform:'translateX(0)'},{transform:'translateX(-3px)'},{transform:'translateX(3px)'},{transform:'translateX(0)'}],{duration:210});
    feedback(round.hinted.has(id)?'Try the highlighted slot in '+coords(t)+'.':t.name+' belongs in a different slot. Try again.','wrong');beep('wrong');return;
  }
  round.placed.add(id);round.tileEls.get(id).hidden=true;setSlot(t,'locked');
  round.lastPlacementSeconds=Math.floor(currentAge()/1000);
  if(savePlacement())renderLeaderboard();
  animate(slot,[{transform:'scale(.82)'},{transform:'scale(1.09)'},{transform:'scale(1)'}],{duration:260});
  round.selected=null;round.focusId=id;drawFocus(t);updateSelection();
  let earned=false;
  if(!round.hinted.has(id) && round.hints<3) {
    round.charge++;
    if(round.charge===3){round.charge=0;round.hints++;earned=true;}
  }
  $('placed').textContent=round.placed.size;updateCharges();beep('good');
  if(round.placed.size===round.active.size){finish('Toolbar complete');return;}
  feedback(earned?t.name+' placed. You earned a hint!':t.name+' placed in '+coords(t)+'.','right');
  setBankFocus(remaining()[0],keyboard);
}
function cancelDrag() {
  if(!drag) return;
  const p=drag;drag=null;
  p.ghost?.remove();p.tile.classList.remove('drag-source');p.over?.classList.remove('over');
  try{if(p.tile.hasPointerCapture(p.id))p.tile.releasePointerCapture(p.id);}catch{/* Capture can end when a tile is hidden. */}
}
function scrollDuringDrag() {
  const d=drag, margin=46, height=window.innerHeight;
  const pixels=d.lastY<margin ? -Math.ceil((margin-d.lastY)/4) :
    d.lastY>height-margin ? Math.ceil((d.lastY-height+margin)/4) : 0;
  if(!pixels)return;
  const before=window.scrollY;
  window.scrollBy(0,pixels);
  if(before===window.scrollY)return;
  const target=targetAt(d.lastX,d.lastY);
  if(target!==d.over){d.over?.classList.remove('over');target?.classList.add('over');d.over=target;}
}
function targetAt(x,y) {
  const el=document.elementFromPoint(x,y)?.closest('.slot.empty');
  return el && !el.disabled?el:null;
}
blocks.addEventListener('pointerdown',e=>{
  const tile=e.target.closest('.tile');
  if(!tile || e.button!==0 || !e.isPrimary || drag || !mayPlay()) return;
  drag={tile,id:e.pointerId,key:tile.dataset.id,x:e.clientX,y:e.clientY,ghost:null,over:null};
  try{tile.setPointerCapture(e.pointerId);}catch{/* Ordinary clicks still work without capture. */}
});
window.addEventListener('pointermove',e=>{
  if(!drag || e.pointerId!==drag.id) return;
  if(!drag.ghost && Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<5) return;
  if(!mayPlay()){cancelDrag();return;}
  if(!drag.ghost) {
    pick(drag.key,false,false);feedback(toolBy(drag.key).name+' selected. Drop it on a slot.');
    drag.tile.classList.add('drag-source');
    const ghost=document.createElement('div');ghost.className='ghost';ghost.setAttribute('aria-hidden','true');
    ghost.innerHTML=drag.tile.innerHTML;
    ghost.style.setProperty('--size',drag.tile.style.getPropertyValue('--size'));
    drag.ghost=ghost;document.body.append(ghost);
  }
  e.preventDefault();drag.lastX=e.clientX;drag.lastY=e.clientY;
  drag.ghost.style.left=e.clientX+'px';drag.ghost.style.top=e.clientY+'px';
  const target=targetAt(e.clientX,e.clientY);
  if(target!==drag.over){drag.over?.classList.remove('over');target?.classList.add('over');drag.over=target;}
},{passive:false});
window.addEventListener('pointerup',e=>{
  if(!drag || e.pointerId!==drag.id) return;
  const p=drag;
  if(p.ghost) {
    e.preventDefault();mutedClick={key:p.key,until:now()+450};
    const slot=targetAt(e.clientX,e.clientY);cancelDrag();
    if(slot) place(slot.dataset.id);else if(mayPlay())feedback(toolBy(p.key).name+' selected. Choose a toolbar slot.');
  } else cancelDrag();
});
window.addEventListener('pointercancel',e=>{if(drag && e.pointerId===drag.id)cancelDrag();});
blocks.addEventListener('lostpointercapture',e=>{if(drag && e.pointerId===drag.id)cancelDrag();});
blocks.addEventListener('click',e=>{
  const tile=e.target.closest('.tile');if(!tile) return;
  if(mutedClick && mutedClick.key===tile.dataset.id && now()<mutedClick.until && e.detail>0) return;
  pick(tile.dataset.id,e.detail===0);
});
slots.addEventListener('click',e=>{const el=e.target.closest('.slot');if(el)place(el.dataset.id,e.detail===0);});
blocks.addEventListener('keydown',e=>{
  const tile=e.target.closest('.tile');
  if(!tile || !['ArrowRight','ArrowLeft','ArrowDown','ArrowUp','Home','End'].includes(e.key)||!mayPlay()) return;
  e.preventDefault();
  const ids=remaining(),i=ids.indexOf(tile.dataset.id);
  if(e.key==='Home'||e.key==='End'){setBankFocus(ids[e.key==='Home'?0:ids.length-1],true);return;}
  const from=round.landings.get(tile.dataset.id);
  const [dx,dy]={ArrowRight:[1,0],ArrowLeft:[-1,0],ArrowDown:[0,1],ArrowUp:[0,-1]}[e.key];
  let best=null,weight=Infinity;
  for(const id of ids){
    if(id===tile.dataset.id)continue;
    const land=round.landings.get(id),x=land.x-from.x,y=land.y-from.y;
    const ahead=x*dx+y*dy,across=Math.abs(x*dy-y*dx);
    if(ahead<=3)continue;
    const score=Math.hypot(x,y)+across*2.5;
    if(score<weight){weight=score;best=id;}
  }
  const fallback=ids[(i+(dx+dy)+ids.length)%ids.length];
  setBankFocus(best||fallback,true);
});
slots.addEventListener('keydown',e=>{
  const el=e.target.closest('.slot');if(!el || !mayPlay())return;
  const keys=['Home','End','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'];
  if(!keys.includes(e.key)) return;
  e.preventDefault();
  const free=round.pack.tools.filter(t=>round.slotEls.get(t.id).dataset.face==='empty');
  if(!free.length)return;
  let dest=null;
  if(e.key==='Home'||e.key==='End')dest=free[e.key==='Home'?0:free.length-1];
  else {
    const current=toolBy(el.dataset.id).slot;
    const step={ArrowLeft:-1,ArrowRight:1,ArrowUp:-round.pack.cols,ArrowDown:round.pack.cols}[e.key];
    const max=Math.max(...round.pack.tools.map(t=>t.slot));
    for(let n=current+step;n>=0 && n<=max;n+=step){
      const candidate=free.find(t=>t.slot===n);
      if(candidate){dest=candidate;break;}
    }
  }
  if(dest)focusTool(round.slotEls.get(dest.id));
});
function reviewTools() {
  return round.pack.tools.filter(t=>round.active.has(t.id) && (!round.placed.has(t.id)||round.hinted.has(t.id)||round.mistakes.has(t.id)));
}
function finish(reason) {
  if(round.phase==='done')return;
  const limit=MODES[round.mode].seconds*1000;
  const elapsed=Math.floor(currentAge());
  round.endedAt=limit?Math.min(limit,elapsed):elapsed;round.reason=reason;
  if(modal.open)dismissDialog();
  cancelDrag();phase('done');stopAnimations();$('countLayer').hidden=true;
  round.selected=null;updateSelection();
  for(const el of [...round.tileEls.values(),...round.slotEls.values()]){el.disabled=true;el.tabIndex=-1;}
  drawClock(round.endedAt);updateCharges();beep('end');
  $('pause').innerHTML=icon('list');$('pause').title='Round results';$('pause').setAttribute('aria-label','Round results');
  feedback(reason+'. '+round.placed.size+' of '+round.active.size+' tools placed.','end');
  if(!round.review && round.placed.size>0) {
    const key='best.'+round.app+'.'+round.mode,prev=storage.get(key,null);
    const current={n:round.placed.size,ms:round.endedAt};
    if(!prev || current.n>prev.n || (current.n===prev.n && current.ms<prev.ms)) {
      if(storage.set(key,current)) round.best=current;
      else if(prev) round.best=prev;
    } else round.best=prev;
  }
  showResults();
}
function openDialog(kind,html,wide=false) {
  cancelDrag();hold('dialog',true);
  dialogKind=kind;
  modal.className='dialog dialog-'+kind+(wide?' wide':'');
  $('dialogContent').innerHTML=html;
  modal.scrollTop=0;
  if(!modal.open) modal.showModal();
  const first=modal.querySelector('[data-initial]')||modal.querySelector('button,input,select,summary');
  first?.focus({preventScroll:true});
}
function dismissDialog() {
  if(!modal.open)return;
  modal.close();dialogKind='';returnToPicker=false;pendingChange=null;hold('dialog',false);
}
function closeDialog() {
  if (dialogKind==='tool-reference') {leaveReference();return;}
  if(dialogKind==='players') {
    const draft=playerMenuDraft;
    showSettings(returnToPicker,true,draft);
    modal.querySelector('[data-act="players"]').focus({preventScroll:true});
    return;
  }
  if(dialogKind==='picker' && !round) return;
  if((returnToPicker || !round) && dialogKind!=='picker') {showPicker();return;}
  dismissDialog();
  if(!document.activeElement || document.activeElement===document.body) $('changeProgram').focus({preventScroll:true});
}
function wrap(title,content,kicker='',closable=true,special='') {
  return `<section class="modal-wrap ${special}">${closable?'<button type="button" class="mini-button modal-close" data-act="close" aria-label="Close">'+icon('close')+'</button>':''}${kicker?'<div class="modal-kicker">'+kicker+'</div>':''}<h2 id="dialogTitle">${title}</h2>${content}</section>`;
}
const action=(key,text,primary=false,initial=false)=>`<button type="button" class="${primary?'primary':'secondary'}-button" data-act="${key}" ${initial?'data-initial':''}>${text}</button>`;
function showResults() {
  const s=round,needs=reviewTools(),hintedPlaced=[...s.placed].filter(id=>s.hinted.has(id)).length;
  const stats=`<div class="result-score">${s.placed.size}<span> / ${s.active.size}</span></div><p>Tools placed</p><div class="result-stats"><div><strong>${timeText(Math.floor(s.endedAt/1000))}</strong><small>Time used</small></div><div><strong>${s.placed.size-hintedPlaced}</strong><small>Without a hint</small></div><div><strong>${s.hinted.size}</strong><small>Hints used</small></div></div>`;
  const recommendation=needs.length?'Revisit '+needs.length+' '+(needs.length===1?'tool':'tools')+' you missed, misplaced, or used a hint for.':'You placed every tool without a hint or a wrong attempt.';
  const personal=!s.review && relayPlayers.name && relayPlayers.rankings(s.app,s.mode).find(p=>p.id===relayPlayers.id);
  let best='';
  if(personal?.n) best=`<p class="best-line">Personal best · ${escapeText(personal.name)} · ${personal.n}/${s.active.size} in ${timeText(personal.seconds)}.</p>`;
  if(s.best && !s.review) best+=`<p class="best-line">Device best · ${MODES[s.mode].name} · ${s.best.n}/${s.active.size} in ${timeText(Math.floor(s.best.ms/1000))}.</p>`;
  const buttons='<div class="modal-buttons">'+(needs.length?action('practice','Practice review tools',true,true):action('replay',s.review?'Play full round':'Play again',true,true))+action('review','Review toolbar')+(needs.length?action('replay',s.review?'Play full round':'Play again'):'')+'</div>';
  openDialog('results',wrap(escapeText(s.reason),stats+'<p>'+recommendation+'</p>'+best+buttons,icon('flag')+escapeText(s.pack.name)+' · '+(s.review?'Targeted practice':MODES[s.mode].name)));
}
function showReview(filtered=true) {
  const s=round,needs=reviewTools(),marked=new Set(needs.map(t=>t.id));
  const list=filtered?needs:s.pack.tools;
  const atSlot=new Map(s.pack.tools.map(t=>[t.slot,t]));
  const map=[];
  for(let i=0;i<=Math.max(...atSlot.keys());i++) {
    const t=atSlot.get(i);
    if(!t){map.push('<span></span>');continue;}
    map.push(`<button type="button" data-review-tool="${t.id}" class="${marked.has(t.id)?'to-review':''} ${t.flyout?'has-flyout':''}" aria-label="Find ${escapeText(t.name)} in the review list" title="${escapeText(t.name)}">${glyph(t)}</button>`);
  }
  const visual=`<div class="review-figure"><div class="review-map" role="group" aria-label="Completed reference toolbar" style="--mapCols:${s.pack.cols}">${map.join('')}</div>${marked.size?'<span class="map-key"><i></i>Practice</span>':''}</div>`;
  const rows=list.map(t=>{
    const status=!s.active.has(t.id)?'Already in place':!s.placed.has(t.id)?'Unplaced':s.hinted.has(t.id)?'Used a hint':s.mistakes.has(t.id)?'Retried':'Placed';
    return `<li id="review-${t.id}" tabindex="-1"><span class="tool-sample">${glyph(t)}</span><div><strong>${escapeText(t.name)}</strong><small>${coords(t)} · ${status}</small><p>${escapeText(t.use)}</p></div>${t.key?'<kbd>'+escapeText(t.key)+'</kbd>':''}</li>`;
  }).join('');
  const html=`<div class="filter-bar"><button data-act="reviewMissed" aria-pressed="${filtered}">Practice list (${marked.size})</button><button data-act="reviewAll" aria-pressed="${!filtered}">Full layout (${s.pack.tools.length})</button></div><div class="review-layout">${visual}<div>${rows?'<ol class="review-list">'+rows+'</ol>':'<p>You placed every tool independently on the first try.</p>'}</div></div><div class="modal-buttons">${action('results','Back to results',true)}</div>`;
  openDialog('review',wrap('Toolbar review',html.replace('<div class="modal-buttons">','<div class="modal-buttons">'+action('reference','All tools &amp; flyouts')),icon('book')+escapeText(s.pack.name)+' · '+escapeText(s.pack.preset)),true);
}
function showGuide(fromPicker=false) {
  returnToPicker=fromPicker;
  const s=round;
  const sources=s?s.pack.sources.map(src=>'<li><a target="_blank" rel="noopener noreferrer" href="'+escapeText(src.url)+'">'+escapeText(src.title)+'</a></li>').join(''):'';
  const about=s?'<details><summary>About this toolbar</summary><p>'+escapeText(s.pack.note)+'</p><p>Each slot represents one visible tool group. A small corner triangle marks a group with more tools in the Adobe application.</p><ul>'+sources+'</ul></details>':'';
  const leaderboardHelp='<details><summary>Players and leaderboard</summary><p>Add a nickname in Settings to join. Each program and difficulty has its own board. Players who place more tools rank higher. A tie goes to the player who reached that count sooner. Equal counts and times are listed alphabetically.</p><p>Personal bests update with each correct placement in a full-board round. Guest rounds and targeted practice are unranked. Choose New or returning player in Settings when you pass the game to someone else.</p></details>';
  const content='<ol class="guide-steps"><li><span><strong>Study the toolbar.</strong> Read the instructions in the game header. During 3 and 2, study the tools in their slots. They jump and scatter on 1. When GO appears, the clock starts and you can place tools immediately.</span></li><li><span><strong>Rebuild it.</strong> Drag a tool to its original slot, or tap the tool and then the slot. Tool focus shows its name, shortcut, and use.</span></li><li><span><strong>Use a hint.</strong> The Hint button in the toolbar header highlights a tool’s slot. You start with three hints. For every three unhinted placements, you earn one back if there’s room.</span></li></ol>'+leaderboardHelp+'<details><summary>Keyboard controls</summary><p>Tab to a tool. Browse tools with the arrow keys. Press Enter or Space to select one, use the arrows to reach a slot, and press Enter or Space to place it. Escape returns to the tools. H uses a hint. P pauses.</p></details>'+about+'<div class="modal-buttons">'+action('close',fromPicker?'Back to programs':'Back to game',true,true)+'</div>';
  const refs=s ? [...new Set(s.pack.sources.map(source=>source.url))].map(url=>{
    const title=decodeURIComponent(url.split('/').pop().replace(/\.html$/,'').replace(/-/g,' '));
    return '<li><a target="_blank" rel="noopener noreferrer" href="'+escapeText(url)+'">'+escapeText(title)+'</a></li>';
  }).join('') : '';
  const learningGuide='<details open><summary>Hidden Tools, Tool Match, and Mixed Review</summary><p>Open a marked toolbar group by clicking, holding, tapping, or pressing Enter. Choose the member for the task. To rebuild a flyout, select or drag its members into the tray and choose Check flyout.</p><p>In Tool Match, identify an icon, its name or use, and its default keyboard shortcut. Press the key or select it on screen. Shared-key questions name the tools together. P pauses outside a shortcut question. The Pause button always works.</p><p>Mixed Review chooses 10 questions for this program and player. It revisits missed steps individually. First-try accuracy determines rank in each activity and difficulty, with active time breaking ties. You can retry or show an answer, then practice missed steps after the round. Reading a solved step pauses the clock.</p></details>';
  const sourceGuide='<details><summary>Activity references and photo credit</summary><ul>'+refs+'<li><a target="_blank" rel="noopener noreferrer" href="https://commons.wikimedia.org/wiki/File:Stop_sign_us.jpg">Stop sign photograph by Dori, public domain</a></li></ul></details>';
  openDialog('guide',wrap('How to play',learningGuide+content.replace('<div class="modal-buttons">',sourceGuide+'<div class="modal-buttons">'+(s&&!fromPicker?action('reference','All tools &amp; flyouts'):''))));
}
function showPicker() {
  returnToPicker=false;
  const cards=PROGRAMS.map((id,i)=>{
    const p=TOOLBARS[id];
    return '<button type="button" class="program-choice" data-program="'+id+'" data-app="'+id+'" '+(i===0?'data-initial':'')+' aria-label="'+escapeText(p.name)+'"><span class="choice-info"><span class="app-chip" aria-hidden="true">'+p.badge+'</span><strong>'+escapeText(p.name)+'</strong><small>'+p.all.size+' tools · '+p.flyoutCount+' flyouts'+'</small></span><svg class="program-art" viewBox="0 0 100 70" aria-hidden="true"><use href="#art-'+id+'"/></svg></button>';
  }).join('');
  const close=round?'<button class="mini-button modal-close" aria-label="Back to game" data-act="close">'+icon('close')+'</button>':'';
  const player='<button type="button" class="picker-player" data-act="playerSettings">'+icon('player')+'<span>'+(relayPlayers.name?'Playing as '+escapeText(relayPlayers.name):'Set nickname')+'</span></button>';
  const content='<section class="picker"><div class="picker-intro">'+close+'<h2 id="dialogTitle">Which program would you like to review?</h2><p>Choose a program to review its 2025 desktop tools.</p></div><div class="program-grid">'+cards+'</div><div class="picker-footer"><div class="picker-context"><span class="current-difficulty">'+icon('timer')+'<span>'+MODES[preferredMode].name+'</span></span>'+player+'</div><div><button class="utility" data-act="settings">'+icon('sliders')+'Settings</button><button class="utility" data-act="guide">'+icon('help')+'How to play</button></div></div></section>';
  openDialog('picker',content,true);
}
function showSettings(fromPicker=false,focusNickname=false,draft=null) {
  returnToPicker=fromPicker;
  playerMenuDraft=null;
  const forLessons=!!round?.lesson && !fromPicker;
  const active=draft?.mode ?? (fromPicker || !round ? preferredMode : round.originMode);
  const levels=Object.entries(MODES).map(([id,m])=>'<label class="mode-choice"><input type="radio" name="difficulty" value="'+id+'" '+(id===active?'checked':'')+'><span><strong>'+m.name+'</strong><small>'+(forLessons?({untimed:'3 choices',easy:'3 choices',medium:'4 choices',hard:'5 choices'}[id]):m.label)+'</small></span></label>').join('');
  const profile='<div class="profile-fields"><label for="nickname">Player nickname</label><input type="text" id="nickname" maxlength="20" autocomplete="off" placeholder="Guest"><button type="button" class="player-link" data-act="players" aria-haspopup="dialog">'+icon('player')+'New or returning player</button><p id="nicknameError" class="profile-error" role="alert" hidden></p></div>';
  const content='<div class="settings-body">'+profile+'<fieldset class="levels"><legend>Difficulty</legend><p class="difficulty-guide">Rebuild uses time limits. Review activities use more choices and flyout challenges at higher levels.</p><div class="level-grid">'+levels+'</div></fieldset><div class="setting-row"><label for="sound"><strong>Sound effects</strong><small>Play cues for answers, placement, and the timer.</small></label><input class="switch" id="sound" type="checkbox"></div><div class="setting-row"><label for="motion"><strong>Reduce animation</strong><small>Skip tool movement during the scramble.</small></label><input class="switch" id="motion" type="checkbox"></div><p class="restart-note" id="settingsNote" hidden>Changing difficulty will start a new round.</p></div><div class="modal-buttons">'+action('close','Cancel')+action('applySettings','Save settings',true)+'</div>';
  openDialog('settings',wrap('Settings',content));
  $('nickname').value=draft?.name ?? relayPlayers.name;
  $('sound').checked=draft?.sound ?? soundOn;
  $('motion').checked=draft?.motion ?? reduced();
  updateSettingsAction(active);
  (focusNickname?$('nickname'):modal.querySelector('input[name="difficulty"]:checked')).focus({preventScroll:true});
}
function changesCurrentMode(mode) {
  return round && !returnToPicker && mode!==(round.review?round.originMode:round.mode);
}
function updateSettingsAction(mode) {
  const restart=changesCurrentMode(mode);
  $('settingsNote').hidden=!restart;
  modal.querySelector('[data-act="applySettings"]').textContent=restart?'Start new round':'Save settings';
}
function reportPlayerError(input, label, message) {
  label.hidden=!message;
  label.textContent=message;
  input.setAttribute('aria-invalid',String(!!message));
  if(message) { input.setAttribute('aria-describedby',label.id); input.focus(); }
}
function showPlayerMenu() {
  playerMenuDraft={name:$('nickname').value,mode:modal.querySelector('input[name="difficulty"]:checked').value,sound:$('sound').checked,motion:$('motion').checked};
  const note='<p>Choose a program for a fresh round. Each player keeps their own best scores '+(storage.sessionOnly?'for this session.':'on this browser.')+'</p>';
  const fields='<div class="profile-fields"><label for="playerSelect">Player</label><select id="playerSelect" data-initial><option value="">New player</option></select><div class="new-name-row" id="newNameRow"><label for="newName">New nickname <small>(optional)</small></label><input id="newName" type="text" maxlength="20" autocomplete="off" placeholder="Leave blank to play as Guest"></div><p class="profile-error" id="playerError" role="alert" hidden></p></div>';
  const buttons='<div class="modal-buttons">'+action('close','Cancel')+action('changePlayer','Start new player',true)+'</div>';
  openDialog('players',wrap('Change player',note+fields+buttons));
  for(const player of relayPlayers.list()) {
    if(player.id!==relayPlayers.id) $('playerSelect').add(new Option(player.name,player.id));
  }
}
function switchPlayer() {
  const existing=$('playerSelect').value;
  const error=relayPlayers.changePlayer(existing,$('newName').value);
  if(error){reportPlayerError(existing?$('playerSelect'):$('newName'),$('playerError'),error);return;}
  dismissDialog();cancelDrag();stopAnimations();holds.clear();
  round=null;playerMenuDraft=null;
  document.body.dataset.state='choose';
  arena.removeAttribute('data-held');$('countLayer').hidden=true;
  window.scrollTo(0,0);
  showPicker();
}
function applySettings() {
  const mode=modal.querySelector('input[name="difficulty"]:checked').value;
  const restart=changesCurrentMode(mode), wasSoundOn=soundOn;
  const nameError=relayPlayers.rename($('nickname').value);
  if(nameError){reportPlayerError($('nickname'),$('nicknameError'),nameError);return;}
  if(round){savePlacement();renderLeaderboard();}
  soundOn=$('sound').checked;
  motionSetting=$('motion').checked;
  preferredMode=mode;
  storage.set('sound',soundOn);storage.set('reducedMotion',motionSetting);storage.set('difficulty',mode);
  if(motionSetting)stopAnimations();
  if(soundOn && !wasSoundOn)beep('hint');
  if(restart) {beginActivity(round.app,mode,round.activity);return;}
  closeDialog();
}
function showPause() {
  if (round.lesson) {
    if (round.lesson.completed) {showLessonResults();return;}
    const l=round.lesson;
    const html='<p>'+escapeText(round.pack.name)+' · '+relayLearning.activities[round.activity].name+' · Question '+(l.index+1)+' of '+l.plan.length+'</p><div class="modal-buttons">'+action('close','Resume',true,true)+action('restart','Restart round')+'</div>';
    openDialog('pause',wrap('Round paused',html,icon('pause')+'Toolbar Relay'));return;
  }
  if(round.phase==='done'){showResults();return;}
  if(round.phase==='playing' && !holds.size && !mayPlay())return;
  const playing=round.phase==='playing';
  const html='<p>'+escapeText(round.pack.name)+' · '+MODES[round.mode].name+' · '+round.placed.size+' of '+round.active.size+' tools placed.</p><div class="modal-buttons">'+action('close','Resume',true,true)+action('restart','Restart round')+(playing?action('finish','Finish round'):'')+'</div>';
  openDialog('pause',wrap('Round paused',html,icon('pause')+'Toolbar Relay'));
}

function beginActivity(app,mode,activity,review=null,origin=mode) {
  if (activity==='rebuild') startRound(app,mode,review,origin);
  else startLesson(app,mode,activity,review);
}
function requestRound(app,mode,reviewIds=null,origin=mode,activity='rebuild') {
  const inProgress=round && (round.lesson ? round.phase==='quiz' && round.lesson.attempts>0 :
    round.phase==='playing' && (round.attempts || round.hinted.size));
  if(inProgress) {
    pendingChange={app,mode,reviewIds,origin,activity};
    const progress=round.lesson?'You are on question '+(round.lesson.index+1)+' of '+round.lesson.plan.length+'.':'You have placed '+round.placed.size+' of '+round.active.size+' tools.';
    const html='<p>'+progress+' Starting a new round clears this round’s progress.</p><div class="modal-buttons">'+action('confirmChange','Start round',true)+action('close','Keep playing',false,true)+'</div>';
    returnToPicker=false;
    openDialog('confirm',wrap('Start a new round?',html,icon('restart')+escapeText(TOOLBARS[app].name)+' · '+MODES[mode].name));
  } else beginActivity(app,mode,activity,reviewIds,origin);
}
function restartRound() {
  requestRound(round.app,round.mode,round.review?(round.lesson?round.practice:[...round.active]):null,round.originMode,round.activity);
}
$('changeProgram').addEventListener('click',showPicker);
$('activities').addEventListener('click',()=>showActivities(round.app));
$('browseTools').addEventListener('click',()=>showToolReference(round.app,'board'));
modal.addEventListener('input',event=>{
  if (dialogKind==='tool-reference' && ['toolSearch','flyoutsOnly'].includes(event.target.id)) {
    referencePage.expanded.clear();
    renderToolReference();
  }
});
$('settings').addEventListener('click',()=>showSettings());
$('editPlayer').addEventListener('click',()=>showSettings(false,true));
$('hint').addEventListener('click',()=>round?.lesson?lessonView.reveal():useHint());
$('guide').addEventListener('click',()=>showGuide());
$('pause').addEventListener('click',showPause);
$('restart').addEventListener('click',restartRound);
modal.addEventListener('change',e=>{
  if(dialogKind==='settings' && e.target.name==='difficulty') updateSettingsAction(e.target.value);
  if(dialogKind==='players' && e.target.id==='playerSelect') {
    const returning=!!e.target.value;
    $('newNameRow').hidden=returning;
    $('playerError').hidden=true;
    modal.querySelector('[data-act="changePlayer"]').textContent=returning?'Switch player':'Start new player';
  }
});
modal.addEventListener('keydown',e=>{
  if(e.key!=='Enter' || e.isComposing || e.repeat)return;
  if(e.target.id==='nickname'){e.preventDefault();applySettings();}
  if(e.target.id==='newName'){e.preventDefault();switchPlayer();}
});
modal.addEventListener('cancel',e=>{e.preventDefault();closeDialog();});
modal.addEventListener('click',e=>{
  if(e.target===modal) {
    const r=modal.getBoundingClientRect();
    if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom)closeDialog();
    return;
  }
  const choice=e.target.closest('[data-program]');
  if(choice) {showActivities(choice.dataset.program);return;}
  const activity=e.target.closest('[data-activity]');
  if(activity) {
    const id=activity.dataset.activity;
    if (round && round.phase!=='done' && !round.review && round.app===selectedApp && round.activity===id && round.mode===preferredMode) {dismissDialog();return;}
    requestRound(selectedApp,preferredMode,null,preferredMode,id);return;
  }
  const expand=e.target.closest('[data-entire-flyout]');
  if (expand) {
    const id=expand.dataset.entireFlyout;
    referencePage.expanded.add(id);
    renderToolReference();
    modal.querySelector('[data-practice-group="'+id+'"]')?.closest('details')?.querySelector('summary')?.focus({preventScroll:true});
    return;
  }
  const drill=e.target.closest('[data-practice-group],[data-practice-tool]');
  if (drill) {practiceReference(drill.dataset.practiceGroup||drill.dataset.practiceTool,!!drill.dataset.practiceGroup);return;}
  const reference=e.target.closest('[data-review-tool]');
  if(reference){
    const itemId='review-'+reference.dataset.reviewTool;
    if(!$(itemId))showReview(false);
    const item=$(itemId);
    if(item){item.focus({preventScroll:true});item.scrollIntoView({block:'nearest'});}
    return;
  }
  const btn=e.target.closest('[data-act]');if(!btn)return;
  switch(btn.dataset.act) {
    case 'close':closeDialog();break;
    case 'reference':showToolReference(dialogKind==='activities'?selectedApp:round.app,dialogKind);break;
    case 'settings':showSettings(true);break;
    case 'playerSettings':showSettings(true,true);break;
    case 'players':showPlayerMenu();break;
    case 'changePlayer':switchPlayer();break;
    case 'guide':showGuide(true);break;
    case 'applySettings':applySettings();break;
    case 'restart':restartRound();break;
    case 'programs':showPicker();break;
    case 'activities':showActivities(round.app);break;
    case 'lessonReplay':startLesson(round.app,round.mode,round.activity);break;
    case 'lessonPractice':startLesson(round.app,round.mode,round.activity,[...round.lesson.wrong.values()]);break;
    case 'lessonMixed':startLesson(round.app,round.mode,'mixed');break;
    case 'finish':finish('Round finished');break;
    case 'results':showResults();break;
    case 'review':showReview(reviewTools().length>0);break;
    case 'reviewMissed':showReview(true);break;
    case 'reviewAll':showReview(false);break;
    case 'practice':{const ids=reviewTools().map(t=>t.id);if(ids.length)startRound(round.app,'untimed',ids,round.originMode);break;}
    case 'replay':startRound(round.app,round.originMode);break;
    case 'confirmChange':{const c=pendingChange;if(c)beginActivity(c.app,c.mode,c.activity,c.reviewIds,c.origin);break;}
  }
});
document.addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||e.repeat)return;
  if(modal.open){if(e.key.toLowerCase()==='p' && dialogKind==='pause'){e.preventDefault();closeDialog();}return;}
  if(!round || /input|select|textarea/i.test(e.target.tagName))return;
  if(round.lesson && !holds.size && lessonView.keyboard(e))return;
  const k=e.key.toLowerCase();
  if(k==='p'){e.preventDefault();showPause();}
  if(k==='h' && round.phase==='playing') {e.preventDefault();useHint();if(round.selected)focusTool(firstEmptySlot());}
  if(k==='escape' && round.selected && round.phase==='playing'){e.preventDefault();clearPick();}
});
document.addEventListener('visibilitychange',()=>{if(round){cancelDrag();hold('hidden',document.hidden);}});
window.addEventListener('storage',e=>{
  if(!storage.changedRankings(e.key))return;
  renderLeaderboard();
  if(dialogKind==='picker') {
    const player=modal.querySelector('.picker-player span');
    if(player)player.textContent=relayPlayers.name?'Playing as '+relayPlayers.name:'Set nickname';
  }
});
if('ResizeObserver' in window)new ResizeObserver(()=>layoutTiles()).observe(arena);
else window.addEventListener('resize',layoutTiles);
let referencePage=null;
function showToolReference(app,from) {
  const pack=TOOLBARS[app];
  referencePage={app,from,expanded:new Set()};
  const controls='<div class="reference-controls"><label for="toolSearch">Find a tool or shortcut</label><input type="search" id="toolSearch" autocomplete="off" placeholder="Search tools" data-initial><label class="reference-filter"><input type="checkbox" id="flyoutsOnly"> Flyouts only</label></div>';
  const detail='<p class="reference-description">'+escapeText(pack.version)+' · '+escapeText(pack.preset)+' · '+pack.all.size+' tools · '+pack.flyoutCount+' flyouts</p>';
  const sourceList=pack.sources.map(source=>'<li><a href="'+escapeText(source.url)+'" target="_blank" rel="noopener noreferrer">'+escapeText(source.title)+'</a></li>').join('');
  const sources='<details class="reference-sources"><summary>About this toolbar and its artwork</summary><p>'+escapeText(pack.note)+'</p><ul>'+sourceList+'</ul></details>';
  const buttons='<div class="modal-buttons">'+action('close',from==='activities'?'Back to activities':from==='review'?'Back to toolbar review':from==='guide'?'Back to guide':'Back to game',true)+'</div>';
  const body='<div data-app="'+app+'">'+detail+controls+'<p id="referenceCount" aria-live="polite"></p><div class="reference-list" id="referenceList"></div>'+sources+buttons+'</div>';
  openDialog('tool-reference',wrap(escapeText(pack.name)+' tools &amp; flyouts',body),true);
  renderToolReference();
}
function renderToolReference() {
  const {app}=referencePage,pack=TOOLBARS[app],cat=relayLearning.catalog(app);
  const search=$('toolSearch').value.trim().toLowerCase(),only=$('flyoutsOnly').checked;
  const shortcuts=tool=>[tool.key,...(tool.alternateKeys||[])].filter(Boolean);
  const matches=tool=>tool.name.toLowerCase().includes(search)||shortcuts(tool).some(key=>key.toLowerCase()===search);
  const thumb=tool=>'<span class="ref-thumb">'+glyph(tool)+'</span>';
  const keys=tool=>shortcuts(tool).map(k=>'<kbd>'+escapeText(k)+'</kbd>').join(' ');
  const condition=tool=>tool.availability?'<span class="ref-condition">'+escapeText(tool.availability)+'</span>':'';
  function toolRow(tool,individual) {
    const drill=individual?'<button type="button" class="ref-practice" data-practice-tool="'+tool.id+'">Practice tool</button>':'';
    const source='<a class="ref-thumb" href="'+escapeText(tool.artSource)+'" target="_blank" rel="noopener noreferrer" aria-label="View artwork source for '+escapeText(tool.name)+'" title="View artwork source">'+glyph(tool)+'</a>';
    return '<li'+(search&&matches(tool)?' class="ref-found"':'')+'>'+source+'<div class="ref-copy"><strong>'+escapeText(tool.name)+'</strong><p>'+escapeText(tool.use)+'</p>'+condition(tool)+drill+'</div><div class="ref-keys">'+keys(tool)+'</div></li>';
  }
  function section(groups,label) {
    const rows=groups.map(group=>{
      const parent=cat.tools.get(group.parent),hasFlyout=group.children.length>1;
      if ((only&&!hasFlyout)||(search&&!group.children.some(matches))) return '';
      if (!hasFlyout) return '<div class="ref-single"><ul>'+toolRow(parent,true)+'</ul></div>';
      const filtered=search&&!matches(parent)&&!referencePage.expanded.has(group.parent);
      const shown=filtered?group.children.filter(matches):group.children;
      const entries=shown.map(tool=>toolRow(tool,false)).join('');
      const allMembers=shown.length<group.children.length?'<button type="button" class="ref-practice group-practice" data-entire-flyout="'+group.parent+'">Show all '+group.children.length+' tools</button>':'';
      return '<details class="ref-group" '+(search?'open':'')+'><summary>'+thumb(parent)+'<strong>'+escapeText(parent.name)+'</strong><span>'+group.children.length+' tools</span></summary><ul>'+entries+'</ul>'+allMembers+'<button type="button" class="ref-practice group-practice" data-practice-group="'+group.parent+'">Practice this flyout</button></details>';
    }).filter(Boolean);
    return rows.length?'<section><h3>'+label+'</h3>'+rows.join('')+'</section>':'';
  }
  const board=pack.groups.filter(group=>group.slot!==null);
  const extra=pack.groups.filter(group=>group.slot===null);
  $('referenceList').innerHTML=section(board,'Toolbar order')+section(extra,pack.extraLabel||'Additional tools');
  if (!$('referenceList').childElementCount) $('referenceList').innerHTML='<p class="reference-empty">No tools match this search.</p>';
  const count=search?pack.groups.filter(g=>!only||g.children.length>1).flatMap(g=>g.children).filter(matches).length:0;
  $('referenceCount').textContent=search?count+(count===1?' matching tool':' matching tools'):only?pack.flyoutCount+' flyouts':'';
}
function leaveReference() {
  const {app,from}=referencePage;
  referencePage=null;
  if (from==='activities') {showActivities(app);return;}
  if (from==='review') {showReview(false);return;}
  if (from==='guide') {showGuide();return;}
  dismissDialog();
  $('browseTools').focus({preventScroll:true});
}
function practiceReference(id,groupDrill) {
  const {app}=referencePage,cat=relayLearning.catalog(app);
  const skills=groupDrill ? [...cat.groups.get(id)].map(member=>({id:member,part:'member'})).concat({id,part:'stack'}) :
    ['icon','name','use','key'].filter(part=>part!=='key'||cat.tools.get(id).key).map(part=>({id,part}));
  requestRound(app,preferredMode,skills,preferredMode,groupDrill?'hidden':'match');
}

function showActivities(app) {
  selectedApp=app;
  returnToPicker=false;
  const p=TOOLBARS[app];
  const cards=Object.entries(relayLearning.activities).map(([id,activity])=>{
    const resume=round && !round.review && round.phase!=='done' && round.app===app && round.mode===preferredMode && round.activity===id;
    return '<button type="button" class="activity-card" data-activity="'+id+'" '+(id==='rebuild'?'data-initial':'')+'><span class="activity-icon">'+icon(activity.icon)+'</span><span><strong>'+activity.name+'</strong><small>'+activity.description+'</small>'+(resume?'<em>Resume round</em>':'')+'</span></button>';
  }).join('');
  const buttons='<div class="modal-buttons activity-footer">'+action('reference','All tools &amp; flyouts')+action('programs','Back to programs')+(round?action('close','Back to game'):'')+'</div>';
  const title='<span class="app-chip" data-app="'+app+'">'+p.badge+'</span> '+escapeText(p.name)+' · '+MODES[preferredMode].name;
  openDialog('activities',wrap('What would you like to practice?','<div class="activity-cards">'+cards+'</div>'+buttons,title,!!round),true);
}
function drawLessonClock(ms) {
  const value=timeText(Math.floor(ms/1000));
  if ($('clock').textContent!==value) $('clock').textContent=value;
  $('clockLabel').textContent='Elapsed';
}
function startLesson(app,mode,activity,practice=null) {
  const lesson=relayLearning.create(app,activity,mode,practice);
  if(!lesson.plan.length)return;
  cancelDrag();if(modal.open)dismissDialog();stopAnimations();holds.clear();
  const pack=TOOLBARS[app];
  round={app,mode,originMode:mode,activity,pack,review:!!practice,practice,lesson,endedAt:0};
  phase('quiz');arena.removeAttribute('data-held');arena.hidden=true;$('lessonArea').hidden=false;
  document.body.dataset.state='play';document.body.dataset.app=app;
  $('boardBadge').dataset.app=app;$('boardBadge').textContent=pack.badge;
  $('boardName').textContent=pack.name;$('preset').textContent=(practice?'Targeted practice':relayLearning.activities[activity].name)+' · '+MODES[mode].name;
  $('progressLabel').textContent='Question';$('total').textContent=lesson.plan.length;
  $('hintCount').hidden=true;$('hintLabel').textContent='Show answer';
  $('hint').setAttribute('aria-label','Show answer for this step');$('hint').title='Show this answer and add the step to your practice list.';
  $('clockBox').classList.remove('urgent');
  const pause=$('pause');pause.innerHTML=icon('pause');pause.title='Pause round';pause.setAttribute('aria-label','Pause round');
  drawLessonClock(0);renderLeaderboard();lessonView.render('#lessonPrompt');
  if(window.scrollY>0)window.scrollTo(0,0);
  if(document.hidden)hold('hidden',true);
}
function showLessonResults() {
  const s=round.lesson, percentage=Math.round(s.earned*100/s.graded);
  const stats='<div class="result-score">'+percentage+'<span>%</span></div><p>First-try accuracy</p><div class="result-stats"><div><strong>'+s.earned+' / '+s.graded+'</strong><small>Steps on first try</small></div><div><strong>'+timeText(Math.floor(round.endedAt/1000))+'</strong><small>Active time</small></div><div><strong>'+s.plan.length+'</strong><small>Questions</small></div></div>';
  const details=s.wrong.size?'<details class="skills-review"><summary>Skills to revisit ('+s.wrong.size+')</summary><ul>'+[...s.wrong.values()].map(({id,part})=>'<li><strong>'+escapeText(s.cat.tools.get(id).name)+'</strong> · '+relayLearning.skills[part]+'</li>').join('')+'</ul></details>':'<p>You answered every step on the first try.</p>';
  const buttons='<div class="modal-buttons">'+(s.wrong.size?action('lessonPractice','Practice missed skills',true,true):'')+action('lessonReplay','Play again',!s.wrong.size,!s.wrong.size)+(round.activity!=='mixed'?action('lessonMixed','Mixed Review'):'')+action('activities','Activities')+'</div>';
  openDialog('lesson-results',wrap(s.practice?'Practice complete':'Round complete',stats+details+buttons,icon('flag')+escapeText(round.pack.name)+' · '+relayLearning.activities[round.activity].name));
}
const lessonView=createRelayLessonView({
  area:$('lessonArea'),focus:$('focusBody'),escapeText,glyph,state:()=>round?.lesson,
  update(instruction,message,solved){
    const s=round.lesson;
    $('placed').textContent=s.index+1;
    $('hint').disabled=solved;
    feedback(instruction,solved?'right':'study');
  },
  onAnswer(solved,reveal){
    beep(reveal?'hint':solved?'good':'wrong');
    if(solved)hold('explanation',true);
  },
  onNext(done){
    if (!done) {hold('explanation',false);return;}
    round.endedAt=currentAge();hold('explanation',false);phase('done');
    drawLessonClock(round.endedAt);
    $('hint').disabled=true;$('pause').innerHTML=icon('flag');$('pause').title='View results';$('pause').setAttribute('aria-label','View results');
    feedback('Round complete. Your results are ready.','end');
    $('lessonArea').innerHTML='<div class="lesson-finished"><span class="activity-icon">'+icon('flag')+'</span><h3>Round complete</h3><button type="button" class="primary-button" id="reopenResults">View results</button></div>';
    $('reopenResults').addEventListener('click',showLessonResults);
    $('focusBody').textContent=round.lesson.earned+' of '+round.lesson.graded+' steps correct on the first try.';
    savePlacement();renderLeaderboard();beep('end');showLessonResults();
  }
});

showPicker();requestAnimationFrame(tick);
})();
