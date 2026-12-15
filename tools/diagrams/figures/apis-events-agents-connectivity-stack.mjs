import { C } from '../lib.mjs';

export default {
  slug: 'apis-events-agents-connectivity-stack',
  topic: 'APIs, events, and agents',
  cover: {
    title: [[['APIs + Events + Agents']], [['The New', true]], [['Connectivity Stack', true]]],
    titleSize: 100,
    sub: ['Requests retrieve state. Events signal change.', 'Identity and policy govern both paths.'],
    tags: ['agents', 'APIs', 'events', 'architecture'],
    motif(c) {
      c.node(1570, 640, 300, 150, 'agent', { size: 54, font: 'handBold', fill: C.tint, stroke: C.deep });
      c.node(2090, 400, 300, 130, 'APIs', { sub: 'read + act', size: 48 });
      c.node(2090, 850, 300, 130, 'events', { sub: 'signal change', size: 48 });
      c.arrow(1722, 590, 1938, 452, { color: C.deep, sw: 5, head: 26, bend: -20 });
      c.arrow(1938, 485, 1722, 625, { color: C.ink, sw: 4, head: 24, bend: -22 });
      c.arrow(1938, 810, 1722, 690, { color: C.deep, sw: 5, head: 26, bend: 22 });
      c.node(1830, 1090, 900, 110, 'identity + policy', { size: 44, fill: C.white, stroke: C.ink });
      c.arrow(1570, 722, 1570, 1030, { color: C.mute, sw: 3.5, head: 20, dash: [12, 12] });
      c.arrow(2090, 918, 2090, 1030, { color: C.mute, sw: 3.5, head: 20, dash: [12, 12] });
    },
  },
  figs: [
    {
      n: 1, file: 'fig-1-connectivity-stack', title: 'Requests, signals, and shared controls',
      sub: 'APIs provide current state and bounded actions; events signal change',
      draw(c) {
        const x = [370, 940, 1510, 2080];
        const y = 500;
        [['agent task', 'goal + task identity'], ['connectivity layer', 'route, authorize, trace'], ['domain systems', 'own state + rules'], ['event stream', 'announce changes']]
          .forEach(([name, sub], i) => c.node(x[i], y, 390, 150, name, { sub, size: 38, font: i === 0 ? 'handBold' : 'hand' }));
        c.text(185, 350, 'REQUEST PATH', { font: 'mono', size: 26, color: C.deep, spacing: 4 });
        c.arrow(x[0] + 205, y, x[1] - 205, y, { color: C.deep, sw: 5, head: 24 });
        c.text((x[0] + x[1]) / 2, y - 105, 'request', { size: 32, anchor: 'middle', color: C.deep });
        c.arrow(x[1] + 205, y, x[2] - 205, y, { color: C.deep, sw: 5, head: 24 });
        c.text((x[1] + x[2]) / 2, y - 105, 'authorized API', { size: 32, anchor: 'middle', color: C.deep });
        c.arrow(x[2] + 205, y, x[3] - 205, y, { color: C.warn, sw: 5, head: 24 });
        c.text((x[2] + x[3]) / 2, y - 105, 'fact changed', { size: 32, anchor: 'middle', color: C.warn });

        const y2 = 850;
        c.text(185, 700, 'WHEN A FACT CHANGES', { font: 'mono', size: 26, color: C.warn, spacing: 4 });
        c.arrow(x[3], y + 82, x[3], y2 - 90, { color: C.warn, sw: 4, head: 22 });
        const row2 = [['act or stop', 'policy + owner decide'], ['fetch current state', 'authorized API read'], ['dedupe + order', 'event ID + version'], ['event arrives', 'a signal, not a command']];
        row2.forEach(([name, sub], i) => c.node(x[i], y2, 390, 150, name, { sub, size: 38, fill: i === 0 ? C.tint : C.warnTint, stroke: i === 0 ? C.deep : C.warn }));
        for (let i = 3; i > 0; i--) c.arrow(x[i] - 205, y2, x[i - 1] + 205, y2, { color: C.warn, sw: 4, head: 22 });

        c.rect(185, 1060, 2100, 215, { fill: C.tint, stroke: C.deep, sw: 4 });
        c.text(1235, 1112, 'SHARED CONTROLS ACROSS BOTH PATHS', { size: 28, anchor: 'middle', color: C.deep, font: 'mono', spacing: 3 });
        ['workload identity', 'purpose + policy', 'task trace', 'idempotent effects'].forEach((label, i) => c.node(448 + i * 525, 1195, 380, 82, label, { size: 32, fill: C.white, stroke: C.ink }));
        c.text(1500, 1350, 'The event is a signal, not permission. The owning service validates every side effect.', { size: 30, anchor: 'middle', color: C.ink });
      },
    },
  ],
};
