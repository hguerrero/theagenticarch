import { C } from '../lib.mjs';

export default {
  slug: 'cant-build-reliable-agents-without-testing-tools', topic: 'Agent tool testing',
  cover: { title: [[['You Can’t Build Reliable']], [['Agents Without', true]], [['Testing Their Tools', true]]], titleSize: 104, sub: ['Contracts first. Failure paths next.', 'Then evaluate complete agent tasks.'], tags: ['agents', 'testing', 'reliability'], motif(c) {
    const xs=[1450,1850,2250];
    [['contract',xs[0]],['integration',xs[1]],['agent task',xs[2]]].forEach(([t,x],i)=>c.node(x,650,320,180,t,{size:42,fill:i===2?C.tint:C.white,stroke:i===2?C.deep:C.ink}));
    c.arrow(xs[0]+165,650,xs[1]-165,650,{color:C.deep,sw:5,head:24});c.arrow(xs[1]+165,650,xs[2]-165,650,{color:C.deep,sw:5,head:24});
  } },
  figs: [{ n: 1, file: 'fig-1-test-ladder', title: 'Test the tool, then the task', sub: 'each layer catches different failures', draw(c) {
    const rows=[
      ['1 · contract', 'schema · description · compatibility', 'invalid request / response'],
      ['2 · integration', 'auth · timeout · retry · duplicate', 'realistic service behavior'],
      ['3 · agent task', 'tool choice · recovery · approval', 'complete goal + safe stop'],
    ];
    rows.forEach(([a,b,d],i)=>{const y=380+i*280;c.node(540,y,520,170,a,{size:42,fill:i===2?C.tint:C.white,stroke:i===2?C.deep:C.ink});c.node(1330,y,760,170,b,{sub:d,size:38});if(i<2)c.arrow(800,y+100,800,y+230,{color:C.deep,sw:4,head:22});});
    c.text(1220, 1270, 'Keep failures as regression cases; fix the layer that owns the behavior.', { size: 34, anchor: 'middle', color: C.deep });
  }}],
};
