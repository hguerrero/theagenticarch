import { C } from '../lib.mjs';

export default {
  slug: 'from-probabilistic-reasoning-to-deterministic-execution', topic: 'Deterministic execution for agents',
  cover: { title: [[['From Probabilistic']], [['Reasoning to']], [['Deterministic', true]], [['Execution', true]]], titleSize: 96, sub: ['Reason once. Validate with a human.', 'Run the proven path.'], tags: ['agents', 'reliability', 'determinism'], motif(c) {
    c.node(1780, 380, 560, 140, 'model reasons', { sub: 'new problems only', size: 48 });
    c.node(1780, 640, 560, 140, 'human validates', { sub: 'accurate and safe', size: 48, fill: C.tint, stroke: C.deep });
    c.node(1780, 900, 560, 140, 'artifact runs', { sub: 'code · docs · rules', size: 48 });
    c.arrow(1780, 452, 1780, 568, { color: C.deep, sw: 5, head: 24 });
    c.arrow(1780, 712, 1780, 828, { color: C.deep, sw: 5, head: 24 });
    c.line(2062, 900, 2230, 900, { color: C.warn, sw: 4 });
    c.line(2230, 900, 2230, 380, { color: C.warn, sw: 4 });
    c.arrow(2230, 380, 2064, 380, { color: C.warn, sw: 4, head: 24 });
    c.pill(2230, 640, 'new problem', { size: 30, color: C.warn, fill: C.warnTint, stroke: C.warn });
  } },
  figs: [
    { n: 1, file: 'fig-1-path-to-artifact', title: 'From a good run to a reusable artifact', sub: 'only a validated path enters long-term memory', draw(c) {
      c.node(280, 510, 360, 180, 'discover', { sub: 'model reasons', size: 48 });
      c.node(740, 510, 360, 180, 'validate', { sub: 'human review', size: 48, fill: C.tint, stroke: C.deep });
      c.node(1200, 510, 360, 180, 'capture', { sub: 'path + inputs', size: 48 });
      c.node(1660, 510, 360, 180, 'codify', { sub: 'code · docs · rules', size: 46 });
      c.node(2130, 510, 360, 180, 'skill store', { sub: 'agent finds it', size: 48, fill: C.tint, stroke: C.deep });
      [[470,560],[930,1020],[1390,1480],[1850,1950]].forEach(([a,b])=>c.arrow(a,510,b,510,{color:C.deep,sw:5,head:26}));
      c.arrow(280, 612, 280, 925, { color: C.warn, sw: 4, head: 24 });
      c.text(325, 780, 'unreviewed guess', { size: 32, color: C.warn });
      c.node(340, 1010, 520, 120, 'stays out of memory', { size: 38, fill: C.warnTint, stroke: C.warn });
      c.text(1200, 1290, 'Only a validated path enters long-term memory.', { size: 36, anchor: 'middle', color: C.deep });
    }},
    { n: 2, file: 'fig-2-routing', title: 'How a request is routed', sub: 'the model routes, code executes', draw(c) {
      c.node(280, 510, 360, 180, 'request', { sub: 'a goal arrives', size: 48 });
      c.node(740, 510, 360, 180, 'recognize', { sub: 'match the goal', size: 48 });
      c.node(1200, 510, 360, 180, 'retrieve', { sub: 'stored artifact', size: 48 });
      c.node(1660, 510, 360, 180, 'check', { sub: 'conditions fit?', size: 48, fill: C.tint, stroke: C.deep });
      c.node(2130, 510, 360, 180, 'execute', { sub: 'no improvising', size: 48 });
      [[470,560],[930,1020],[1390,1480],[1850,1950]].forEach(([a,b])=>c.arrow(a,510,b,510,{color:C.deep,sw:5,head:26}));
      c.arrow(1660, 612, 1660, 925, { color: C.warn, sw: 4, head: 24 });
      c.text(1705, 780, 'no match or conditions fail', { size: 32, color: C.warn });
      c.node(1660, 1010, 460, 120, 'explore freely', { size: 40, fill: C.warnTint, stroke: C.warn });
      c.arrow(1430, 1010, 1250, 1010, { color: C.warn, sw: 4, head: 24 });
      c.node(1040, 1010, 380, 120, 'human validates', { size: 36, fill: C.tint, stroke: C.deep });
      c.arrow(850, 1010, 670, 1010, { color: C.deep, sw: 4, head: 24 });
      c.node(460, 1010, 380, 120, 'new artifact', { size: 40 });
      c.text(1200, 1290, 'The model routes. Code executes.', { size: 36, anchor: 'middle', color: C.deep });
    }},
  ],
};
