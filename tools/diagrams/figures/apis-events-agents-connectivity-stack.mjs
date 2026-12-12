import { C, wrap } from '../lib.mjs';

export default {
  slug: 'apis-events-agents-connectivity-stack',
  topic: 'APIs, events, and agents',
  cover: {
    title: [[['APIs + Events']], [['The Agent', true]], [['Connectivity Stack', true]]],
    titleSize: 116,
    sub: ['Requests retrieve state. Events signal change.', 'Identity and policy govern both paths.'],
    tags: ['agents', 'APIs', 'events', 'architecture'],
    motif(c) {
      const y = 640;
      c.node(1570, y, 300, 150, 'agent', { size: 54, font: 'handBold', fill: C.tint, stroke: C.deep });
      c.node(2090, 410, 300, 130, 'APIs', { sub: 'read + act', size: 48 });
      c.node(2090, 865, 300, 130, 'events', { sub: 'signal change', size: 48 });
      c.arrow(1725, 585, 1940, 455, { color: C.deep, sw: 5, head: 26, bend: -20 });
      c.arrow(1940, 485, 1725, 620, { color: C.ink, sw: 4, head: 24, bend: -22 });
      c.arrow(1940, 825, 1725, 665, { color: C.deep, sw: 5, head: 26, bend: 22 });
      c.node(1840, 1090, 650, 110, 'identity + policy', { size: 42, fill: C.white, stroke: C.ink });
      c.line(1840, 755, 1840, 1030, { stroke: C.faint, sw: 4, dash: [12, 12] });
    },
  },
  figs: [
    {
      n: 1, file: 'fig-1-connectivity-stack', title: 'Requests, signals, and shared controls',
      sub: 'APIs provide current state and bounded actions; events signal change',
      draw(c) {
        const x = [360, 930, 1510, 2100];
        const boxes = [
          ['agent task', 'goal + task identity'],
          ['connectivity layer', 'route, authorize, trace'],
          ['domain systems', 'own state + rules'],
          ['event stream', 'announce changes'],
        ];
        boxes.forEach(([name, sub], i) => c.node(x[i], 500, 390, 150, name, { sub, size: 38, font: i === 0 ? 'handBold' : 'hand' }));

        c.arrow(x[0] + 200, 440, x[1] - 200, 440, { color: C.deep, sw: 5, head: 26 });
        c.text((x[0] + x[1]) / 2, 395, 'request', { size: 34, anchor: 'middle', color: C.deep });
        c.arrow(x[1] + 200, 440, x[2] - 200, 440, { color: C.deep, sw: 5, head: 26 });
        c.text((x[1] + x[2]) / 2, 395, 'authorized API', { size: 34, anchor: 'middle', color: C.deep });

        c.arrow(x[2] - 195, 690, x[1] + 195, 690, { color: C.ink, sw: 4, head: 24, dash: [16, 10] });
        c.text((x[1] + x[2]) / 2, 750, 'current state / result', { size: 32, anchor: 'middle' });
        c.arrow(x[2] + 200, 570, x[3] - 200, 570, { color: C.warn, sw: 4, head: 24 });
        c.text((x[2] + x[3]) / 2, 625, 'fact changed', { size: 32, anchor: 'middle', color: C.warn });
        c.arrow(x[3] - 200, 825, x[0] + 200, 825, { color: C.warn, sw: 4, head: 24, bend: 120 });
        c.text(1230, 930, 'event triggers re-check; fetch authoritative state before acting', { size: 34, anchor: 'middle', color: C.warn });

        c.rect(220, 1080, 2040, 210, { fill: C.tint, stroke: C.deep, sw: 4 });
        c.text(1240, 1135, 'SHARED CONTROLS ACROSS BOTH PATHS', { size: 30, anchor: 'middle', color: C.deep, font: 'mono', spacing: 3 });
        const controls = ['workload identity', 'purpose + policy', 'task trace', 'idempotent effects'];
        controls.forEach((label, i) => {
          const cx = 490 + i * 500;
          c.node(cx, 1210, 390, 82, label, { size: 32, fill: C.white, stroke: C.ink });
        });
        c.line(x[0], 675, x[0], 1070, { stroke: C.faint, sw: 3, dash: [12, 12] });
        c.line(x[1], 675, x[1], 1070, { stroke: C.faint, sw: 3, dash: [12, 12] });
        c.line(x[2], 675, x[2], 1070, { stroke: C.faint, sw: 3, dash: [12, 12] });
        c.line(x[3], 675, x[3], 1070, { stroke: C.faint, sw: 3, dash: [12, 12] });
        const note = wrap('The event is a signal, not permission. The owning service validates every side effect.', 1800, 'hand', 30);
        c.lines(1240, 1370, note, { size: 30, anchor: 'middle', lh: 36, color: C.ink });
      },
    },
  ],
};
