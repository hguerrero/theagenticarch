import { C } from '../lib.mjs';

export default {
  slug: 'from-ai-wild-west-to-agentic-architecture', topic: 'Agent platform controls',
  cover: { title: [[['From AI Wild West']], [['to Agentic', true]], [['Architecture', true]]], titleSize: 110, sub: ['Inventory, identity, policy, cost, and traces', 'turn governance into an operating capability.'], tags: ['agents', 'governance', 'platform'], motif(c) {
    const items = [['inventory', 370], ['identity + policy', 590], ['cost limits', 810], ['traceability', 1030]];
    c.node(1500, 700, 270, 170, 'agent', { size: 52, font: 'handBold', fill: C.tint, stroke: C.deep });
    items.forEach(([t, y], i) => {
      c.node(2090, y, 400, 120, t, { size: 42, fill: C.white });
      c.arrow(1640, 700 + (i - 1.5) * 18, 1880, y, { color: C.deep, sw: 4, head: 22, bend: (i - 1.5) * -14 });
    });
  } },
  figs: [{ n: 1, file: 'fig-1-platform-controls', title: 'A platform control loop for agents', sub: 'discover workloads, constrain actions, and make operations visible', draw(c) {
    const items = [
      ['inventory', 'owner · runtime · tools'], ['identity + policy', 'principal · scope · purpose'],
      ['cost limits', 'quota · timeout · budget'], ['traceability', 'task · calls · outcomes'],
    ];
    items.forEach(([a,b],i)=>{const y=420+i*230;c.node(690,y,950,150,a,{sub:b,size:46,fill:i===1?C.tint:C.white,stroke:i===1?C.deep:C.ink});});
    c.node(1980, 760, 470, 220, 'agent workload', { sub: 'known owner + version', size: 46, fill: C.tint, stroke: C.deep });
    [420,650,880,1110].forEach((y,i)=>c.arrow(1180,y,1735,700+i*42,{color:i===1?C.deep:C.ink,sw:4,head:22,bend:(i-1.5)*-18}));
    c.text(1240, 1340, 'Operate: revoke identity · disable release · preserve task evidence · restore known version', { size: 32, anchor: 'middle', color: C.deep });
  }}],
};
