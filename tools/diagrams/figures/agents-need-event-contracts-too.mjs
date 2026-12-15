import { C } from '../lib.mjs';

export default {
  slug: 'agents-need-event-contracts-too', topic: 'Event contracts for agents',
  cover: { title: [[['Agents Need']], [['Event Contracts Too', true]]], titleSize: 104, sub: ['An event is a signal with an identity.', 'The contract says what it means and what it allows.'], tags: ['agents', 'events', 'contracts', 'reliability'], motif(c) {
    c.rect(1410, 330, 540, 620, { fill: C.white, stroke: C.ink, sw: 4 });
    c.text(1680, 410, 'OrderCancelled', { font: 'mono', size: 34, color: C.deep, anchor: 'middle', spacing: 1 });
    c.text(1680, 480, 'event contract', { size: 52, anchor: 'middle' });
    ['stable event ID', 'entity version', 'named producer', 'replay rules'].forEach((t, i) => {
      const y = 560 + i * 90;
      c.check(1460, y, 48);
      c.text(1530, y + 36, t, { size: 40 });
    });
    c.arrow(1960, 640, 2050, 640, { color: C.deep, sw: 5, head: 22 });
    c.node(2180, 640, 200, 140, 'agent', { size: 46, font: 'handBold', fill: C.tint, stroke: C.deep });
  } },
  figs: [{ n: 1, file: 'fig-1-event-to-action', title: 'From signal to safe action', sub: 'the contract tells the agent what the event is, and what it is not', draw(c) {
    c.node(330, 510, 390, 180, 'event', { sub: 'OrderCancelled', size: 48 });
    c.node(930, 510, 480, 180, 'contract check', { sub: 'ID · version · producer', size: 42, fill: C.tint, stroke: C.deep });
    c.node(1530, 510, 430, 180, 'fresh state', { sub: 'authoritative API read', size: 44 });
    c.node(2100, 510, 390, 180, 'policy + owner', { sub: 'validate side effect', size: 40 });
    [[535,680],[1180,1305],[1755,1895]].forEach(([a,b])=>c.arrow(a,510,b,510,{color:C.deep,sw:5,head:26}));
    c.arrow(930, 612, 930, 925, { color: C.warn, sw: 4, head: 24 });
    c.text(960, 780, 'duplicate, stale, or replayed', { size: 32, color: C.warn });
    c.node(930, 1010, 560, 120, 'skip · re-read · rebuild only', { size: 36, fill: C.warnTint, stroke: C.warn });
    c.arrow(2100, 612, 2100, 930, { color: C.ink, sw: 4, head: 24 });
    c.node(2100, 1030, 390, 130, 'effect + record', { sub: 'idempotency key', size: 40 });
    c.text(1140, 1290, 'An event is a signal with an identity. It is not permission.', { size: 34, anchor: 'middle', color: C.deep });
  }}],
};
