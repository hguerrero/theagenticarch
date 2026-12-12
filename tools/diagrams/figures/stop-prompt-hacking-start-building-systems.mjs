import { C } from '../lib.mjs';

export default {
  slug: 'stop-prompt-hacking-start-building-systems', topic: 'Deterministic action boundaries',
  cover: { title: [[['Stop Prompt Hacking']], [['Start Building Systems', true]]], titleSize: 110, sub: ['Let the model propose.', 'Let the system validate and enforce.'], tags: ['agents', 'reliability', 'architecture'], motif(c) {
    c.node(1530, 620, 360, 160, 'model', { sub: 'proposes', size: 52 });
    c.arrow(1720, 620, 1930, 620, { color: C.deep, sw: 5, head: 28 });
    c.node(2140, 620, 360, 190, 'system boundary', { sub: 'validate · authorize', size: 44, fill: C.tint, stroke: C.deep });
    c.line(2140, 725, 2140, 900, { stroke: C.ink, sw: 4, dash: [14, 10] });
    c.node(2140, 1010, 360, 120, 'domain action', { size: 42 });
  } },
  figs: [{ n: 1, file: 'fig-1-deterministic-boundary', title: 'Put a deterministic boundary around actions', sub: 'model judgment proposes; domain systems enforce', draw(c) {
    c.node(350, 510, 390, 180, 'model', { sub: 'interpret + propose', size: 48 });
    c.node(970, 510, 480, 180, 'validation', { sub: 'shape + current state', size: 42 });
    c.node(1590, 510, 430, 180, 'policy', { sub: 'identity + limits', size: 44 });
    c.node(2180, 510, 390, 180, 'domain service', { sub: 'enforce invariant', size: 40, fill: C.tint, stroke: C.deep });
    [[545,775],[1160,1365],[1805,1980]].forEach(([a,b])=>c.arrow(a,510,b,510,{color:C.deep,sw:5,head:26}));
    c.arrow(1590, 660, 1350, 920, { color: C.warn, sw: 4, head: 24, bend: -20 });
    c.node(1080, 1000, 400, 120, 'approval / stop', { size: 38, fill: C.warnTint, stroke: C.warn });
    c.arrow(2180, 650, 2180, 900, { color: C.ink, sw: 4, head: 24 });
    c.node(2180, 1030, 390, 130, 'effect + evidence', { size: 40 });
    c.text(1140, 1270, 'Retries use limits and idempotency. Evidence records inputs, policy, approval, and outcome.', { size: 32, anchor: 'middle', color: C.deep });
  }}],
};
