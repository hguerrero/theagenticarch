import { C } from '../lib.mjs';

export default {
  slug: 'building-an-agentic-commit-log', topic: 'Commit log for agents',
  cover: { title: [[['Building an']], [['Agentic Commit Log', true]]], titleSize: 104, sub: ['Identify it. Order it. Validate it.', 'Rebuild every memory from it.'], tags: ['agents', 'events', 'kafka', 'reliability'], motif(c) {
    c.node(1555, 380, 260, 120, 'agent', { size: 46, font: 'handBold', fill: C.tint, stroke: C.deep });
    c.node(2195, 380, 260, 120, 'judge', { size: 46, font: 'handBold' });
    c.arrow(1555, 442, 1555, 568, { color: C.deep, sw: 5, head: 22 });
    c.arrow(2195, 568, 2195, 442, { color: C.deep, sw: 5, head: 22 });
    [41, 42, 43, 44, 45, 46].forEach((n, i) => {
      const x = 1320 + i * 160;
      c.rect(x, 570, 150, 140, { fill: i === 5 ? C.tint : C.white, stroke: i === 5 ? C.deep : C.ink, sw: 4 });
      c.text(x + 75, 655, String(n), { font: 'mono', size: 44, anchor: 'middle', color: C.deep });
    });
    [['search', 1395], ['state', 1715], ['archive', 2035]].forEach(([t, x]) => {
      c.arrow(x, 724, x, 878, { color: C.deep, sw: 4, head: 22 });
      c.node(x, 950, 280, 120, t, { size: 42 });
    });
    c.text(1745, 810, 'rebuild by replay', { size: 30, color: C.deep });
  } },
  figs: [
    { n: 1, file: 'fig-1-event-anatomy', title: 'Anatomy of an event', sub: 'four identifiers do most of the work later', draw(c) {
      c.rect(160, 320, 1000, 760, { fill: C.white, stroke: C.ink, sw: 4 });
      c.text(210, 400, 'ToolInvoked', { font: 'mono', size: 46, color: C.deep });
      [['event_id', 'unique, time-ordered'], ['turn_id', 'one exchange'], ['session_id', 'partition key'], ['causation_id', 'what triggered this'], ['schema version', 'checked at write']].forEach(([f, note], i) => {
        const y = 520 + i * 110;
        const hi = f === 'causation_id';
        if (hi) c.rect(190, y - 52, 940, 84, { fill: C.tint, stroke: C.deep, sw: 3 });
        c.text(215, y, f, { font: 'mono', size: 40, color: hi ? C.deep : C.ink });
        c.text(700, y, note, { size: 32, color: C.deep });
      });
      c.rect(1560, 320, 680, 340, { fill: C.white, stroke: C.ink, sw: 4 });
      c.text(1600, 400, 'AgentInvoked', { font: 'mono', size: 46, color: C.deep });
      c.rect(1590, 468, 620, 84, { fill: C.tint, stroke: C.deep, sw: 3 });
      c.text(1615, 520, 'event_id', { font: 'mono', size: 40, color: C.deep });
      c.text(1600, 612, 'the event that came first', { size: 32, color: C.deep });
      c.arrow(1136, 800, 1585, 540, { color: C.deep, sw: 5, head: 24 });
      c.text(1200, 1290, 'causation_id lets you rebuild the causal graph from the log alone.', { size: 34, anchor: 'middle', color: C.deep });
    }},
    { n: 2, file: 'fig-2-one-log-many-views', title: 'One log, many projections', sub: 'every store is a view you can rebuild', draw(c) {
      c.node(380, 470, 360, 140, 'agent runtime', { size: 42 });
      c.node(790, 470, 360, 140, 'boundary capture', { size: 40 });
      c.node(1610, 470, 360, 140, 'judge', { sub: 'scores events', size: 44, fill: C.tint, stroke: C.deep });
      c.arrow(380, 542, 380, 688, { color: C.deep, sw: 5, head: 24 });
      c.arrow(790, 542, 790, 688, { color: C.deep, sw: 5, head: 24 });
      c.arrow(1530, 688, 1530, 542, { color: C.deep, sw: 4, head: 22 });
      c.arrow(1690, 542, 1690, 688, { color: C.deep, sw: 4, head: 22 });
      c.text(1330, 620, 'reads', { size: 30, color: C.deep });
      c.text(1720, 620, 'scores', { size: 30, color: C.deep });
      c.rect(200, 690, 2000, 140, { fill: C.white, stroke: C.ink, sw: 4 });
      c.text(1200, 778, 'log: the source of truth', { size: 52, anchor: 'middle' });
      [['vector index', 380], ['session state', 790], ['warehouse', 1200], ['archive', 1610], ['alerts', 2020]].forEach(([t, x]) => {
        c.arrow(x, 832, x, 978, { color: C.deep, sw: 4, head: 22 });
        c.node(x, 1060, 340, 120, t, { size: 38 });
      });
      c.text(1240, 920, 'rebuild by replay', { size: 30, color: C.deep });
      c.text(1200, 1290, 'If a store goes bad, rebuild it from the log.', { size: 36, anchor: 'middle', color: C.deep });
    }},
  ],
};
