'use strict';

const TOOLBARS = {};

// The same symbol is used on the toolbar, loose tiles, flyouts, and reference sheets.
// Keeping each original image in its own SVG image document preserves its colors and stroke weights.
function registerToolbar(app, edition) {
  const tools = [], symbols = [];
  const all = new Map();
  for (const group of edition.groups) {
    for (const tool of group.children) {
      tool.symbol='glyph-'+app+'-'+tool.id;
      all.set(tool.id,tool);
      symbols.push('<symbol id="'+tool.symbol+'" viewBox="0 0 24 24"><image href="'+tool.art+'" width="24" height="24" preserveAspectRatio="xMidYMid meet"/></symbol>');
    }
    if (group.slot!==null) {
      const face=all.get(group.parent);
      tools.push({...face,slot:group.slot,flyout:group.children.length>1,sectionStart:!!group.sectionStart});
    }
  }
  tools.sort((a,b)=>a.slot-b.slot);
  TOOLBARS[app]={...edition,tools,all,flyoutCount:edition.groups.filter(g=>g.children.length>1).length};
  if (typeof document!=='undefined') document.getElementById('toolGlyphs').insertAdjacentHTML('beforeend',symbols.join(''));
}
