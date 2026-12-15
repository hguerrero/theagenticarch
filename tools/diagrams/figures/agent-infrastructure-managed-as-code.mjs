import { C } from '../lib.mjs';

export default {
  slug: 'agent-infrastructure-managed-as-code', topic: 'Agent infrastructure delivery',
  cover: { title: [[['Agent Infrastructure']], [['Managed as Code', true]]], titleSize: 110, sub: ['Review behavioral changes.', 'Promote known versions. Keep rollback ready.'], tags: ['agents', 'delivery', 'reliability'], motif(c) {
    const labels=[['Git',1500,380],['review',1940,530],['validate',1500,690],['promote',1940,850]];
    labels.forEach(([t,x,y])=>c.node(x,y,330,130,t,{size:46,fill:C.white}));
    c.arrow(1660,400,1770,490,{color:C.deep,sw:4,head:22});c.arrow(1770,570,1660,650,{color:C.deep,sw:4,head:22});c.arrow(1660,720,1770,810,{color:C.deep,sw:4,head:22});
    c.arrow(1940,920,1990,1020,{color:C.warn,sw:4,head:22});
    c.node(2020, 1090, 430, 120, 'rollback', { size: 42, fill: C.warnTint, stroke: C.warn });
  } },
  figs: [{ n: 1, file: 'fig-1-promotion-path', title: 'Promote the reviewed agent configuration', sub: 'the same version moves through environments, with rollback available', draw(c) {
    const xs=[300,820,1340,1860];
    [['Git','versioned definitions'],['review','owner + impact'],['validate','contracts + policy'],['promote','test → stage → prod']].forEach(([a,b],i)=>c.node(xs[i]+210,530,400,180,a,{sub:b,size:42,fill:i===2?C.tint:C.white,stroke:i===2?C.deep:C.ink}));
    for(let i=0;i<3;i++)c.arrow(xs[i]+420,530,xs[i+1],530,{color:C.deep,sw:5,head:24});
    c.arrow(2070, 650, 2070, 950, { color: C.warn, sw: 4, head: 24 });
    c.text(2095, 810, 'if it fails', { size: 32, color: C.warn });
    c.node(2070, 1060, 480, 150, 'restore prior version', { size: 38, fill: C.warnTint, stroke: C.warn });
    c.text(1220, 1280, 'Keep secrets environment-specific; record the exact version active for each task.', { size: 32, anchor: 'middle', color: C.deep });
  }}],
};
