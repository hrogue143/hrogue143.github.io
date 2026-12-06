'use strict';

const relayLearning = (() => {
  const activities = {
    rebuild: {name:'Rebuild the Toolbar', icon:'cubes', description:'Study the toolbar, then return the scattered icons to their slots.'},
    hidden: {name:'Hidden Tools', icon:'list', description:'Open a tool group, find its hidden tool, and rebuild a flyout.'},
    match: {name:'Tool Match', icon:'focus', description:'Connect the icon, name, use, and default keyboard shortcut.'},
    mixed: {name:'Mixed Review', icon:'restart', description:'Answer 10 questions about tool groups and matches, including skills you missed.'}
  };
  const skills = {group:'Find the tool group',member:'Choose the tool',stack:'Rebuild the flyout',icon:'Recognize the icon',name:'Name the icon',use:'Know its use',key:'Recall the shortcut'};
  const familySkills = ['group','member','stack'];
  const firstHidden = {photoshop:'polygonal-lasso',illustrator:'add-anchor-point',indesign:'ellipse-frame',premiere:'rolling-edit'};
  const firstMatch = {photoshop:'polygonal-lasso',illustrator:'direct-selection',indesign:'rectangle-frame',premiere:'slip'};
  const catalogs = new Map();
  function shuffled(items) {
    const copy = [...items];
    for (let i=copy.length-1; i>0; i--) {
      const j = Math.floor(Math.random()*(i+1));
      [copy[i],copy[j]] = [copy[j],copy[i]];
    }
    return copy;
  }
  function catalog(app) {
    if (catalogs.has(app)) return catalogs.get(app);
    const pack = TOOLBARS[app], groups = new Map(), family = new Map();
    const tools = new Map(pack.tools.map(tool => [tool.id,tool]));
    for (const group of RELAY_GROUPS[app]) {
      const ids = group.children.map(child => {
        tools.set(child.id,{...tools.get(child.id),...child});
        family.set(child.id,group.parent);
        return child.id;
      });
      groups.set(group.parent,ids);
    }
    const result = {pack,tools,groups,family};
    catalogs.set(app,result);
    return result;
  }
  const token = (id, part) => id + '.' + part;
  const historyPrefix = app => 'skill.' + relayPlayers.id + '.' + app + '.';
  function remember(app,id,part,missed) {
    const key = historyPrefix(app) + token(id,part);
    if (missed || relayStorage.get(key,0)) relayStorage.set(key,missed ? Date.now() : 0);
  }
  function missed(app) {
    const prefix = historyPrefix(app), cat = catalog(app);
    return [...relayStorage.keys(prefix)].map(key => {
      const [id,part] = key.slice(prefix.length).split('.');
      return {id,part,at:relayStorage.get(key,0)};
    }).filter(item => item.at && cat.tools.has(item.id) && Object.hasOwn(skills,item.part))
      .sort((a,b) => b.at - a.at);
  }
  function create(app,activity,mode,practice=null) {
    const cat = catalog(app), plan = [], seen = new Set();
    const add = (id,parts) => {
      if (!cat.tools.has(id)) return false;
      const steps = parts.filter(part => part !== 'key' || cat.tools.get(id).key);
      if (!steps.length || steps.some(part => seen.has(token(id,part)))) return false;
      steps.forEach(part => seen.add(token(id,part)));
      plan.push({id,steps});
      return true;
    };
    const due = missed(app);
    if (practice) {
      practice.forEach(({id,part}) => add(id,[part]));
    } else {
      const relevant = due.filter(x => activity==='mixed' || (activity==='hidden')===familySkills.includes(x.part));
      if (activity==='hidden' || activity==='match') {
        const starter = activity==='hidden' ? firstHidden[app] : firstMatch[app];
        if (!relevant.length) add(starter,activity==='hidden'?['group','member']:['icon','name','key']);
      }
      for (const item of relevant.slice(0,activity==='mixed'?6:3)) add(item.id,[item.part]);
      const families = shuffled(cat.groups.keys());
      const members = shuffled([...cat.family.keys()].filter(id=>id!==cat.family.get(id)));
      const allTools = shuffled(cat.tools.keys());
      let hiddenIndex=0, matchIndex=0;
      const addHidden = reverse => {
        if (reverse) {
          for (const parent of families) if (add(parent,['stack'])) return true;
        }
        for (const id of members) if (add(id,['group','member'])) return true;
        return false;
      };
      const addMatch = () => {
        for (const id of allTools) {
          const parts = matchIndex%2 ? ['name','use','key'] : ['icon','name','key'];
          if (add(id,parts)) { matchIndex++; return true; }
        }
        return false;
      };
      while (plan.length<10) {
        const doHidden = activity==='hidden' || (activity==='mixed' && (plan.length%2===0));
        if (doHidden) {
          hiddenIndex++;
          const interval=mode==='hard'?2:3;
          if (addHidden(hiddenIndex%interval===0) || addHidden(true)) continue;
        }
        if (addMatch()) continue;
        if (!addHidden(false)) break;
      }
    }
    return {cat,app,activity,mode,practice:!!practice,plan,index:0,step:0,earned:0,graded:0,
      tried:false,attempts:0,solved:false,completed:false,wrong:new Map(),options:null,open:null,picks:new Set(),message:'',wrongId:null};
  }
  function stage(s) { const q=s.plan[s.index]; return {q,tool:s.cat.tools.get(q.id),part:q.steps[s.step]}; }
  function context(s) {
    const {tool,part} = stage(s), parent = s.cat.family.get(tool.id);
    const family = parent ? s.cat.groups.get(parent) : [];
    const same = family.map(id=>s.cat.tools.get(id)).filter(t=>tool.key && t.key===tool.key);
    return {parent,family,shared:part==='key' && same.length>1 ? same : []};
  }
  function options(s) {
    if (s.options) return s.options;
    const {tool,part} = stage(s), {parent,family} = context(s);
    const count = {untimed:3,easy:3,medium:4,hard:5}[s.mode];
    const all = [...s.cat.tools.keys()], other = shuffled(all.filter(id=>!family.includes(id) && id!==tool.id));
    if (part==='stack') {
      const outside = shuffled([...s.cat.family.keys()].filter(id=>!family.includes(id)));
      s.options=shuffled([...family,...outside.slice(0,count-1)]);
    } else if (part==='key') {
      const otherKeys=shuffled(new Set(all.map(id=>s.cat.tools.get(id).key).filter(k=>k && k!==tool.key)));
      s.options=shuffled([tool.key,...otherKeys.slice(0,count-1)]);
    } else if (part==='group' || part==='member') {
      s.options=parent ? family : [];
    } else {
      const similar = shuffled(family.filter(id=>id!==tool.id));
      if (tool.id==='direct-selection' && s.cat.tools.has('selection')) similar.unshift('selection');
      const pool = [...new Set([...similar,...other])];
      s.options=shuffled([tool.id,...pool.slice(0,count-1)]);
    }
    return s.options;
  }
  function grade(s,correct,reveal=false) {
    if (s.solved || s.completed) return;
    const {tool,part}=stage(s);
    s.attempts++;
    if (!correct || reveal) {
      s.tried=true;
      s.wrong.set(token(tool.id,part),{id:tool.id,part});
      remember(s.app,tool.id,part,true);
    }
    if (!correct && !reveal) return;
    if (!s.tried) {s.earned++;remember(s.app,tool.id,part,false);}
    s.graded++;s.solved=true;
  }
  function next(s) {
    if (!s.solved || s.completed) return false;
    const {q,part} = stage(s);
    if (++s.step>=q.steps.length) {s.index++;s.step=0;}
    s.completed=s.index>=s.plan.length;
    s.solved=false;s.tried=false;s.options=null;s.wrongId=null;s.message='';s.trace=0;s.picks.clear();
    if (s.completed || part!=='group' || stage(s).part!=='member') s.open=null;
    if (!s.completed && stage(s).part==='member') s.open=context(s).parent;
    return true;
  }
  function keyFor(event) {
    if (event.ctrlKey || event.altKey || event.metaKey || event.isComposing) return '';
    if (event.key==='+' || event.code==='NumpadAdd') return '+';
    if (event.key==='~' || (event.code==='Backquote' && event.shiftKey)) return 'Shift+'+String.fromCharCode(96);
    if (event.key.length!==1 || event.key===' ') return '';
    return (event.shiftKey?'Shift+':'')+event.key.toUpperCase();
  }
  return {activities,skills,catalog,missed,create,stage,context,options,grade,next,remember,keyFor};
})();
