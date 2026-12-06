'use strict';

function createRelayLessonView({area,focus,escapeText:esc,glyph,state,update,onAnswer,onNext}) {
  const L = relayLearning;
  const iconDescriptions = {
    selection:'Dark arrow with a light outline', 'direct-selection':'White arrow with a dark outline',
    'group-selection':'White arrow with a small plus', 'magic-wand':'Diagonal wand with sparkles',
    lasso:'Loop of rope with a loose tail', pen:'Pointed pen nib', curvature:'Pen nib beside a curve',
    type:'Capital T', 'horizontal-type':'Capital T', 'vertical-type':'Capital T with a downward arrow',
    'line-segment':'Single diagonal line', line:'Single diagonal line', rectangle:'Outlined rectangle',
    paintbrush:'Diagonal paintbrush', brush:'Diagonal paintbrush', shaper:'Pencil beside a circular stroke',
    eraser:'Tilted eraser', rotate:'Curved arrow', scale:'Two differently sized rectangles',
    width:'A curved stroke with varying thickness', 'free-transform':'Bounding box with a pointer',
    'shape-builder':'Overlapping shapes with a pointer', 'perspective-grid':'Grid lines converging in perspective',
    mesh:'A bent rectangular grid', gradient:'Shaded rectangle', 'gradient-swatch':'Rectangle fading from dark to light',
    dimension:'A line with measurement marks', eyedropper:'Angled pipette', blend:'Square beside overlapping circles',
    'symbol-sprayer':'Spray can', 'column-graph':'Vertical bars', artboard:'Board with corner marks',
    slice:'Angled blade', hand:'Open hand', 'objects-on-path':'Small rectangles following a curved line',
    zoom:'Magnifying glass', 'add-anchor-point':'Pen nib with a plus', 'delete-anchor-point':'Pen nib with a minus',
    'anchor-point':'Angle formed by two straight lines', 'rounded-rectangle':'Rectangle with rounded corners',
    ellipse:'Oval outline', polygon:'Multi-sided outline', star:'Five-pointed star', flare:'Sparkle with two aligned rings',
    arc:'Curved line', spiral:'Spiral line', 'rectangular-grid':'Rectangle divided into rows and columns',
    'polar-grid':'Circle divided into rings and spokes', scissors:'Two scissor blades and finger loops', knife:'Slanted knife blade',
    move:'Cross of directional arrows', 'rectangular-marquee':'Dashed rectangle', 'object-selection':'Dotted border and pointer',
    crop:'Overlapping right angles', frame:'Rectangle crossed by two diagonals', 'spot-healing-brush':'Bandage',
    'clone-stamp':'Rubber stamp', 'history-brush':'Brush beside a curved arrow', blur:'Droplet',
    dodge:'Oval on the end of a stick', 'path-selection':'Dark arrow', 'polygonal-lasso':'Angular rope outline with a tail',
    'magnetic-lasso':'Rope loop with a small magnet', 'selection-brush':'Brush over a dotted selection',
    'elliptical-marquee':'Dashed oval', 'single-row-marquee':'Horizontal line of dashes',
    'single-column-marquee':'Vertical line of dashes', 'quick-selection':'Brush touching a dotted selection edge',
    'background-eraser':'Eraser with scissors', 'magic-eraser':'Eraser with a sparkle', burn:'Curled hand', sponge:'Porous sponge',
    page:'Page outline with a pointer', gap:'Horizontal double arrow between two bars', 'content-collector':'Arrow dropping into a tray',
    pencil:'Slanted pencil', 'rectangle-frame':'Rectangle with an X', 'gradient-feather':'Dark rectangle fading to a checkerboard',
    note:'Lined note with a folded corner', 'type-on-a-path':'T along a curve', 'ellipse-frame':'Oval with an X',
    'polygon-frame':'Multi-sided frame with an X', shear:'Slanted parallelogram',
    'track-select-forward':'Arrow pointing right inside a dotted border',
    'track-select-backward':'Arrow pointing left inside a dotted border', 'ripple-edit':'Trim bracket with a single directional arrow',
    razor:'Angled razor blade', slip:'Small rectangle between two vertical bars and arrowheads',
    'generative-extend':'Purple clip, arrow, and sparkle', 'rolling-edit':'Opposed trim arrows at a central edit line',
    'rate-stretch':'Double-ended arrow below a row of graduated strokes', remix:'Musical note with a zigzag', slide:'Horizontal arrow crossing a rectangle'
  };
  const describeIcon=(app,t)=>app==='premiere'&&t.id==='selection'?'Light arrow pointer':iconDescriptions[t.id];
  const rim = [[30.73,3.66],[69.25,2.20],[97.05,28.68],[97.55,68.42],[69.98,97.41],[30.87,97.75],[4,70.31],[4.07,31.77]];
  const dot = (p,r) => '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+r+'"/>';
  function sign(tracing) {
    const points = rim.map(p=>p.join(',')).join(' ');
    const pins = tracing==='magnetic' ? rim.flatMap((p,j)=>{
      const b=rim[(j+1)%8];
      return [0,.22,.47,.75].map(f=>[p[0]+(b[0]-p[0])*f,p[1]+(b[1]-p[1])*f]);
    }) : rim;
    const overlay=tracing ? '<polygon points="'+points+'" fill="none" stroke="#102520" stroke-width="1.5"/><polygon points="'+points+'" fill="none" stroke="#a9ffe6" stroke-width=".75"/><g fill="#edfff7" stroke="#173f35" stroke-width=".45">'+pins.map(p=>dot(p,tracing==='magnetic'?1:1.8)).join('')+'</g>' : '';
    return '<svg viewBox="0 0 100 100" class="sign-photo" role="img" aria-label="Red octagonal stop sign photographed nearly head-on"><image href="'+RELAY_STOP_PHOTO+'" width="100" height="100"/>'+overlay+'</svg>';
  }
  function logo() {
    return '<svg class="logo-scene" viewBox="0 0 200 105" role="img" aria-label="A vector mountain logo with a single upper corner point selected"><g fill="none" stroke="#ced4de" stroke-width=".6"><path d="M20 20h160m-160 20h160M20 60h160m-160 20h160M40 11v84m20-84v84m20-84v84m20-84v84m20-84v84m20-84v84m20-84v84"/></g><path d="m35 78 52-51 21 19 14-11 43 43z" fill="#243e49"/><path d="m49 72 38-36 20 19 15-11 28 28" fill="none" stroke="#bee3c6" stroke-width="4"/><path d="m35 78 52-51 21 19 14-11 43 43z" fill="none" stroke="#2272e9" stroke-width="1.2"/><g fill="#fff" stroke="#2261c7"><path d="M33 76h4v4h-4zm73-32h4v4h-4zm14-11h4v4h-4zm43 43h4v4h-4z"/></g><circle cx="87" cy="27" r="9" fill="none" stroke="#2272e9" stroke-dasharray="2 2"/><path d="M84 24h6v6h-6z" fill="#1466d4" stroke="white"/></svg>';
  }
  function comparison() {
    return '<div class="trace-pair"><figure>'+sign('polygonal')+'<figcaption><strong>Polygonal Lasso</strong>Click each corner.</figcaption></figure><figure>'+sign('magnetic')+'<figcaption><strong>Magnetic Lasso</strong>Follow the edge as it snaps.</figcaption></figure></div>';
  }
  function traceExercise(s) {
    const count=s.trace||0;
    const marked=rim.slice(0,count).map(p=>p.join(',')).join(' ');
    const outline=count===8?'<polygon points="'+marked+'"/>':'<polyline points="'+marked+'"/>';
    const pins=rim.slice(0,count).map(p=>dot(p,1.6)).join('');
    const next=rim[count];
    const target=next?'<button type="button" data-corner class="corner-target" style="left:'+next[0]+'%;top:'+next[1]+'%" aria-label="Place corner '+(count+1)+'"><span></span></button>':'';
    return '<details class="trace-exercise" '+(count?'open':'')+'><summary>Try Polygonal Lasso on the sign</summary><p>Click the marked corner or press Enter. Each click adds a straight edge.</p><div class="trace-demo">'+sign()+'<svg aria-hidden="true" class="trace-lines" viewBox="0 0 100 100"><g fill="none" stroke="#c2fff0" stroke-width=".85">'+outline+'</g><g fill="#c2fff0" stroke="#233e38" stroke-width=".4">'+pins+'</g></svg>'+target+'</div><span role="status">'+(count===8?'Selection closed. All eight corners are connected.':count+' of 8 corners placed.')+'</span></details>';
  }
  const instructions = {group:'Open the toolbar group that contains the tool for this task.',member:'Choose the tool in the open flyout.',stack:'Select or drag every tool that belongs in this flyout, then check your set.',icon:'Choose the icon for the task.',name:'Match the icon to its tool name.',use:'Choose what the pictured tool does.',key:'Press the default shortcut or choose its key on screen.'};
  function lessonTitle(s,part,tool) {
    if (part==='stack') return 'Rebuild the '+tool.name+' flyout.';
    if (part==='key') {
      const {shared}=L.context(s);
      return shared.length?'Which default shortcut do these tools share?':'What is the default shortcut for '+tool.name+'?';
    }
    if (part==='name') return 'What is this tool called?';
    if (part==='use') return 'What would you use '+tool.name+' to do?';
    return tool.prompt || tool.use;
  }
  function visual(s,part,tool) {
    if (part==='name' || part==='use' || part==='stack') return '<div class="lesson-sample" role="img" aria-label="'+esc(describeIcon(s.app,tool))+'">'+glyph(tool)+'</div>';
    if (part==='key') {
      const items=L.context(s).shared;
      if (items.length) return '<div class="shared-keys">'+items.map(t=>'<span>'+glyph(t)+esc(t.name)+'</span>').join('')+'</div>';
      return '<div class="lesson-sample">'+glyph(tool)+'</div>';
    }
    if (tool.scene==='stop-sign') return '<figure class="scene">'+sign()+'</figure>';
    if (tool.scene==='logo-corner') return '<figure class="scene logo">'+logo()+'</figure>';
    return '';
  }
  function rail(s) {
    const {pack,groups}=s.cat, bySlot=new Map(pack.tools.map(t=>[t.slot,t])), n=Math.max(...bySlot.keys())+1;
    let out='';
    for (let i=0;i<n;i++) {
      const t=bySlot.get(i);
      if (!t) {out+='<i></i>';continue;}
      const attr=' class="rail-tool'+(s.open===t.id?' active':'')+'"';
      out+=groups.has(t.id)?'<button type="button"'+attr+' data-parent="'+esc(t.id)+'" aria-expanded="'+(s.open===t.id)+'" title="'+esc(t.name)+' group" aria-label="'+esc(t.name)+' group">'+glyph(t)+'<i></i></button>':'<span class="rail-tool inactive" aria-hidden="true">'+glyph(t)+'</span>';
    }
    return '<div class="learn-rail" style="--rail-cols:'+pack.cols+'" role="group" aria-label="'+esc(pack.name)+' toolbar groups"><span class="rail-grip" aria-hidden="true">«</span><div>'+out+'</div></div>';
  }
  function flyout(s,part) {
    if (!s.open) return '<div class="fly-closed">Open a marked group to see its tools.</div>';
    const group=s.cat.tools.get(s.open), ids=s.cat.groups.get(s.open);
    return '<div class="flyout"><div class="fly-title">'+esc(group.name)+' group</div>'+ids.map(id=>{
      const t=s.cat.tools.get(id), select=part==='member'&&!s.solved && s.open===L.context(s).parent;
      return select?'<button type="button" data-answer="'+esc(id)+'">'+glyph(t)+'<span>'+esc(t.name)+'</span></button>':'<div class="fly-item'+(part==='member'&&s.solved&&id===L.stage(s).tool.id?' correct':'')+'">'+glyph(t)+'<span>'+esc(t.name)+'</span></div>';
    }).join('')+'</div>';
  }
  function answerChoices(s,part) {
    const opts=L.options(s);
    if (part==='stack') {
      const chip=(id,chosen)=>{
        const t=s.cat.tools.get(id);
        return '<button class="stack-chip" draggable="'+!s.solved+'" aria-pressed="'+chosen+'" data-chip="'+esc(id)+'" type="button" '+(s.solved?'disabled':'')+'>'+glyph(t)+'<span>'+esc(t.name)+'</span></button>';
      };
      return '<div class="stack-bank" data-bin="bank" aria-label="Loose tools">'+opts.filter(id=>!s.picks.has(id)).map(id=>chip(id,false)).join('')+'</div><div class="stack-tray" data-bin="tray"><strong>In this flyout</strong><div>'+([...s.picks].map(id=>chip(id,true)).join('')||'<span>Drop tools here or select them above.</span>')+'</div></div>'+(s.solved?'':'<button type="button" class="secondary-button check-stack" data-check>Check flyout</button>');
    }
    return '<div class="lesson-options '+(part==='icon'?'icons':part==='key'?'keys':'words')+'">'+opts.map((v,i)=>{
      const {tool}=L.stage(s), t=part==='key'?null:s.cat.tools.get(v);
      const right=s.solved && v===(part==='key'?tool.key:tool.id);
      const wrong=s.wrongId===v&&!s.solved;
      const body=part==='icon'?glyph(t):part==='key'?'<kbd>'+esc(v)+'</kbd>':esc(part==='name'?t.name:t.use);
      const label=part==='icon'?' aria-label="Icon '+(i+1)+', '+esc(describeIcon(s.app,t))+'"':'';
      return '<button type="button" data-answer="'+esc(v)+'"'+label+' class="'+(right?'correct':wrong?'incorrect':'')+'" '+(s.solved?'disabled':'')+'>'+body+'</button>';
    }).join('')+'</div>';
  }
  function focusText(s,tool,part) {
    if (!s.solved) {
      if (s.message) return esc(s.message);
      return 'Answer this step to see feedback.';
    }
    if (part==='group') return 'The '+esc(s.cat.tools.get(L.context(s).parent).name)+' group contains the tool for this task.';
    if (part==='stack') return 'Tools in this flyout share one toolbar position. Open the group to switch among them.';
    if (part==='key') return '<strong>'+esc(tool.name)+'</strong> '+esc(tool.use)+' <kbd>'+esc(tool.key)+'</kbd>';
    if (part==='icon') return esc(tool.use);
    return '<strong>'+esc(tool.name)+'</strong> '+esc(tool.use)+(tool.key?'':' This tool has no assigned default shortcut.');
  }
  function render(focusNext='') {
    const s=state();
    if (!s || s.completed) return;
    const {tool,part,q}=L.stage(s), isFly=part==='group'||part==='member';
    if (part==='member'&&!s.open) s.open=L.context(s).parent;
    const after=s.solved, last=s.step===q.steps.length-1;
    const next=last ? (s.index===s.plan.length-1?'See results':'Next question') : 'Next step';
    const section=(part==='stack'||isFly?'Hidden Tools':'Tool Match');
    const trail=s.activity==='mixed'?' · '+section:'';
    const label=s.practice?'Targeted practice':L.activities[s.activity].name;
    const parts='<div class="step-trail" aria-label="Question steps">'+q.steps.map((p,i)=>'<span '+(i===s.step?'aria-current="step"':'')+'>'+esc(L.skills[p])+'</span>').join('<i aria-hidden="true">›</i>')+'</div>';
    const showCompare=tool.scene==='stop-sign'&&((part==='member'&&after)||s.wrongId==='magnetic-lasso');
    const notice=s.message?'<p class="answer-note '+(after || (!s.tried && !s.wrongId)?'passed':'retry')+'" role="status">'+esc(s.message)+'</p>':'';
    const question='<div class="lesson-caption">'+esc(label+trail)+' <span>·</span> '+(s.index+1)+' / '+s.plan.length+'</div><h3 tabindex="-1" id="lessonPrompt">'+esc(lessonTitle(s,part,tool))+'</h3>'+visual(s,part,tool);
    const replies=isFly?flyout(s,part):answerChoices(s,part);
    area.innerHTML='<div class="learning-layout'+(isFly?' has-rail':'')+'">'+(isFly?rail(s):'')+'<div class="lesson-work">'+parts+'<div class="question-card">'+question+replies+notice+(showCompare?comparison():'')+(after && tool.scene==='stop-sign' && (part==='member'||part==='icon')?traceExercise(s):'')+(after?'<button type="button" class="primary-button lesson-next" data-next>'+next+' <span aria-hidden="true">→</span></button>':'')+'</div></div></div>';
    focus.innerHTML='<p class="focus-example">'+focusText(s,tool,part)+'</p>';
    update(instructions[part],s.message,after);
    if (focusNext) {
      const target=area.querySelector(focusNext) || area.querySelector('#lessonPrompt');
      target?.focus({preventScroll:true});
    }
  }
  function submit(value,reveal=false) {
    const s=state();
    if (!s || s.solved || s.completed) return;
    const {tool,part}=L.stage(s), {parent,family}=L.context(s);
    const right=part==='group'?value===parent:part==='stack'?family.length===s.picks.size&&family.every(id=>s.picks.has(id)):value===(part==='key'?tool.key:tool.id);
    L.grade(s,right,reveal);
    s.wrongId=right||reveal?null:value;
    if (part==='group' && (right||reveal)) s.open=parent;
    if (reveal && part==='stack') s.picks=new Set(family);
    if (right || reveal) {
      const name=part==='group'?s.cat.tools.get(parent).name+' group':part==='stack'?family.map(id=>s.cat.tools.get(id).name).join(', '):part==='key'?tool.key:part==='use'?tool.use:part==='icon'&&!reveal?'You recognized the icon.':tool.name;
      s.message=(reveal?'Answer shown. ':'Correct. ')+name;
    } else if (part==='group') {
      s.message='This is the '+s.cat.tools.get(value).name+' group. Inspect its tools, then try another group.';
    } else if (part==='stack') {
      const extras=[...s.picks].filter(id=>!family.includes(id));
      const absent=family.filter(id=>!s.picks.has(id)).length;
      const notes=[];
      if (extras.length) notes.push('Move '+extras.map(id=>s.cat.tools.get(id).name).join(', ')+' back to the loose tools.');
      if (absent) notes.push('Find '+absent+' more '+(absent===1?'member.':'members.'));
      s.message=notes.join(' ');
    } else if (part==='key') {
      s.message='Try another shortcut. You can press it or choose a key below.';
    } else {
      const wrong=s.cat.tools.get(value);
      s.message=wrong?wrong.name+' · '+wrong.use+' Try another choice.':'Try another choice.';
    }
    onAnswer(s.solved,reveal);
    if (right && part==='group' && s.plan[s.index].steps[s.step+1]==='member') {
      L.next(s);s.message='You found the group. Choose the tool for the task.';
      onNext(false);render('.flyout button');return;
    }
    render(s.solved?'[data-next]':part==='group'?'[data-parent="'+value+'"]':part==='stack'?'[data-check]':'[data-answer="'+CSS.escape(value||'')+'"]');
  }
  function openParent(id) {
    const s=state();
    if (!s || s.solved || s.completed) return;
    const part=L.stage(s).part;
    if (part==='group') {s.open=id;submit(id);}
    else if (part==='member') {
      s.open=id;
      const expected=L.context(s).parent;
      s.message=id===expected?'Choose the tool for the task.':'You are browsing a different group. Return to the '+s.cat.tools.get(expected).name+' group.';
      render(id===expected?'.flyout button':'[data-parent="'+id+'"]');
    }
  }
  let heldTimer=null, heldParent=null;
  function clearHold(){clearTimeout(heldTimer);heldTimer=null;}
  area.addEventListener('pointerdown',e=>{
    clearHold();heldParent=null;
    const btn=e.target.closest('[data-parent]');
    if (btn) heldTimer=setTimeout(()=>{if(btn.isConnected){heldParent=btn.dataset.parent;openParent(heldParent);}},350);
  });
  for (const event of ['pointerup','pointercancel','pointerleave']) area.addEventListener(event,clearHold);
  function moveChip(id,chosen) {
    const s=state();
    if (!s || s.completed || s.solved || L.stage(s).part!=='stack' || !L.options(s).includes(id)) return;
    if (chosen) s.picks.add(id); else s.picks.delete(id);
    s.message='';render('[data-chip="'+id+'"]');
  }
  area.addEventListener('click',e=>{
    const s=state(),btn=e.target.closest('button');
    if (!s || !btn || s.completed) return;
    if (btn.hasAttribute('data-parent')) {
      if (heldParent!==btn.dataset.parent || e.detail===0) openParent(btn.dataset.parent);
      heldParent=null;
    } else if (btn.hasAttribute('data-corner')) {
      s.trace=Math.min(8,(s.trace||0)+1);
      render(s.trace===8?'[data-next]':'[data-corner]');
    } else if (btn.hasAttribute('data-answer')) submit(btn.dataset.answer);
    else if (btn.hasAttribute('data-check')) submit(null);
    else if (btn.hasAttribute('data-chip')) moveChip(btn.dataset.chip,!s.picks.has(btn.dataset.chip));
    else if (btn.hasAttribute('data-next') && L.next(s)) {
      onNext(s.completed);if (!s.completed) render('#lessonPrompt');
    }
  });
  area.addEventListener('dragstart',e=>{
    const chip=e.target.closest('[data-chip]');
    if (chip) e.dataTransfer.setData('text/plain',chip.dataset.chip);
  });
  area.addEventListener('dragover',e=>{if(e.target.closest('[data-bin]'))e.preventDefault();});
  area.addEventListener('drop',e=>{
    const bin=e.target.closest('[data-bin]');
    if (bin){e.preventDefault();moveChip(e.dataTransfer.getData('text/plain'),bin.dataset.bin==='tray');}
  });
  function keyboard(event) {
    const s=state();
    if (!s || s.completed || s.solved || L.stage(s).part!=='key') return false;
    const key=L.keyFor(event);
    if (!key) return false;
    event.preventDefault();submit(key);return true;
  }
  return {render,keyboard,reveal:()=>submit(null,true)};
}
