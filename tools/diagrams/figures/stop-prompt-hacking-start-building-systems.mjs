import { C } from '../lib.mjs';

export default {
  slug: 'stop-prompt-hacking-start-building-systems', topic: 'Deterministic action boundaries',
  cover: { title: [[['Stop Prompt Hacking']], [['Start Building Systems', true]]], titleSize: 100, sub: ['Let the model propose.', 'Let the system validate and enforce.'], tags: ['agents', 'reliability', 'architecture'], motif(c) {
    c.node(1520, 620, 320, 160, 'model', { sub: 'proposes', size: 52 });
    c.arrow(1690, 620, 1880, 620, { color: C.deep, sw: 5, head: 28 });
    c.node(2090, 620, 400, 190, 'system boundary', { sub: 'validate · authorize', size: 44, fill: C.tint, stroke: C.deep });
    c.arrow(2090, 725, 2090, 930, { color: C.ink, sw: 4, head: 24 });
    c.node(2090, 1010, 400, 120, 'domain action', { size: 42 });
  } },
  figs: [{ n: 1, file: 'fig-1-deterministic-boundary', title: 'Put a deterministic boundary around actions', sub: 'model judgment proposes; domain systems enforce', draw(c) {
    c.node(330, 510, 390, 180, 'model', { sub: 'interpret + propose', size: 48 });
    c.node(930, 510, 480, 180, 'validation', { sub: 'shape + current state', size: 42 });
    c.node(1530, 510, 430, 180, 'policy', { sub: 'identity + limits', size: 44 });
    c.node(2100, 510, 390, 180, 'domain service', { sub: 'enforce invariant', size: 40, fill: C.tint, stroke: C.deep });
    [[535,680],[1180,1305],[1755,1895]].forEach(([a,b])=>c.arrow(a,510,b,510,{color:C.deep,sw:5,head:26}));
    c.arrow(1530, 612, 1530, 925, { color: C.warn, sw: 4, head: 24 });
    c.text(1560, 780, 'over a limit, or unclear', { size: 32, color: C.warn });
    c.node(1530, 1010, 420, 120, 'approval / stop', { size: 38, fill: C.warnTint, stroke: C.warn });
    c.arrow(2100, 612, 2100, 930, { color: C.ink, sw: 4, head: 24 });
    c.node(2100, 1030, 390, 130, 'effect + evidence', { size: 40 });
    c.text(1140, 1270, 'Retries use limits and idempotency. Evidence records inputs, policy, approval, and outcome.', { size: 32, anchor: 'middle', color: C.deep });
  }}],
};
