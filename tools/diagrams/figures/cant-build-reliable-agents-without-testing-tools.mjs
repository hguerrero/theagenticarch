import { C } from '../lib.mjs';

export default {
  slug: 'cant-build-reliable-agents-without-testing-tools', topic: 'Agent tool testing',
  cover: { title: [[['You Can’t Build Reliable']], [['Agents Without', true]], [['Testing Their Tools', true]]], titleSize: 104, sub: ['Contracts first. Failure paths next.', 'Then evaluate complete agent tasks.'], tags: ['agents', 'testing', 'reliability'], motif(c) {
    const steps = [['contract', 1500, 940], ['integration', 1800, 750], ['agent task', 2100, 560]];
    steps.forEach(([t, x, y], i) => c.node(x, y, 280, 140, t, { size: 40, fill: i === 2 ? C.tint : C.white, stroke: i === 2 ? C.deep : C.ink }));
    c.arrow(1560, 870, 1740, 822, { color: C.deep, sw: 5, head: 24, bend: 12 });
    c.arrow(1860, 680, 2040, 632, { color: C.deep, sw: 5, head: 24, bend: 12 });
  } },
  figs: [{ n: 1, file: 'fig-1-test-ladder', title: 'Test the tool, then the task', sub: 'each layer catches different failures', draw(c) {
    const rows=[
      ['1 · contract', 'schema · description · compatibility', 'invalid request / response'],
      ['2 · integration', 'auth · timeout · retry · duplicate', 'realistic service behavior'],
      ['3 · agent task', 'tool choice · recovery · approval', 'complete goal + safe stop'],
    ];
    rows.forEach(([a,b,d],i)=>{
      const y=420+i*290;
      c.node(690,y,520,170,a,{size:42,fill:i===2?C.tint:C.white,stroke:i===2?C.deep:C.ink});
      c.arrow(955,y,1150,y,{color:C.mute,sw:3.5,head:18});
      c.node(1560,y,800,170,b,{sub:d,size:38});
      if(i<2)c.arrow(690,y+90,690,y+200,{color:C.deep,sw:5,head:22});
    });
    c.text(1200, 1330, 'Keep failures as regression cases; fix the layer that owns the behavior.', { size: 34, anchor: 'middle', color: C.deep });
  }}],
};
