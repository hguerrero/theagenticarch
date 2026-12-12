import { C } from '../lib.mjs';

export default {
  slug: 'from-ai-wild-west-to-agentic-architecture', topic: 'Agent platform controls',
  cover: { title: [[['From AI Wild West']], [['to Agentic', true]], [['Architecture', true]]], titleSize: 110, sub: ['Inventory, identity, policy, cost, and traces', 'turn governance into an operating capability.'], tags: ['agents', 'governance', 'platform'], motif(c) {
    const labels = [['inventory',1510,380],['identity + policy',2040,560],['cost limits',1510,760],['traceability',2040,960]];
    labels.forEach(([t,x,y])=>c.node(x,y,420,140,t,{size:42,fill:C.white}));
    c.node(1710, 670, 260, 170, 'agent', { size: 50, fill: C.tint, stroke: C.deep });
    labels.forEach(([,x,y])=>c.arrow(1790,740,x-210,y,{color:C.deep,sw:3.5,head:20,bend:x>1800?25:-25}));
  } },
  figs: [{ n: 1, file: 'fig-1-platform-controls', title: 'A platform control loop for agents', sub: 'discover workloads, constrain actions, and make operations visible', draw(c) {
    const items = [
      ['inventory', 'owner · runtime · tools'], ['identity + policy', 'principal · scope · purpose'],
      ['cost limits', 'quota · timeout · budget'], ['traceability', 'task · calls · outcomes'],
    ];
    items.forEach(([a,b],i)=>{const y=380+i*230;c.node(690,y,950,150,a,{sub:b,size:46,fill:i===1?C.tint:C.white,stroke:i===1?C.deep:C.ink});});
    c.node(1980, 760, 470, 220, 'agent workload', { sub: 'known owner + version', size: 46, fill: C.tint, stroke: C.deep });
    [380,610,840,1070].forEach((y,i)=>c.arrow(1640,y,1740,700+i*38,{color:i===1?C.deep:C.ink,sw:4,head:22,bend:i%2?20:-20}));
    c.text(1240, 1330, 'Operate: revoke identity · disable release · preserve task evidence · restore known version', { size: 32, anchor: 'middle', color: C.deep });
  }}],
};
