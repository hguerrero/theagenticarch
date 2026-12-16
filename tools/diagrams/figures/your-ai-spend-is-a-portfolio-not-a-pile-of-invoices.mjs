import { C } from '../lib.mjs';

export default {
  slug: 'your-ai-spend-is-a-portfolio-not-a-pile-of-invoices', topic: 'AI spend as a portfolio',
  cover: { title: [[['Your AI Spend Is']], [['a Portfolio', true]]], titleSize: 104, sub: ['Not a pile of invoices.', 'Pool the budget and let it move with the work.'], tags: ['agents', 'cost', 'governance', 'platform'], motif(c) {
    c.node(1750, 400, 900, 140, 'shared pool', { size: 50, font: 'handBold', fill: C.tint, stroke: C.deep });
    [['migration', 1450], ['support agent', 1750], ['research', 2050]].forEach(([t, x]) => {
      c.arrow(x - 50, 472, x - 50, 758, { color: C.deep, sw: 5, head: 22 });
      c.arrow(x + 50, 758, x + 50, 472, { color: C.deep, sw: 4, head: 22 });
      c.node(x, 850, 280, 120, t, { size: 38 });
    });
    c.text(1750, 1070, 'allocate down, return what is unused', { size: 32, anchor: 'middle', color: C.deep });
  } },
  figs: [
    { n: 1, file: 'fig-1-balances-vs-pool', title: 'Vendor balances vs a shared pool', sub: 'a balance stays where it was put, a budget moves to the work', draw(c) {
      c.text(570, 390, 'vendor balances', { size: 40, anchor: 'middle', color: C.deep });
      c.text(1790, 390, 'shared pool', { size: 40, anchor: 'middle', color: C.deep });
      c.rect(1196, 330, 8, 880, { fill: C.ink, stroke: C.ink, sw: 2 });

      c.node(280, 560, 300, 120, 'team A', { size: 42 });
      c.node(800, 560, 340, 130, 'provider A', { sub: 'unused credits', size: 42, fill: C.tint, stroke: C.deep });
      c.arrow(445, 560, 625, 560, { color: C.deep, sw: 5, head: 22 });
      c.rect(130, 726, 870, 8, { fill: C.ink, stroke: C.ink, sw: 2 });
      c.text(565, 700, 'purchase order to cross', { size: 32, anchor: 'middle', color: C.deep });
      c.node(280, 900, 300, 120, 'team B', { size: 42 });
      c.node(800, 900, 340, 130, 'provider B', { sub: 'hard limit hit', size: 42, fill: C.warnTint, stroke: C.warn });
      c.arrow(445, 900, 625, 900, { color: C.deep, sw: 5, head: 22 });
      c.text(565, 1060, 'one team is idle, the other is blocked', { size: 34, anchor: 'middle', color: C.deep });

      c.node(1790, 560, 820, 130, 'shared pool', { sub: 'set by finance', size: 46, fill: C.tint, stroke: C.deep });
      [['migration', 1450], ['support agent', 1790], ['research', 2130]].forEach(([t, x]) => {
        c.arrow(x - 50, 628, x - 50, 835, { color: C.deep, sw: 5, head: 22 });
        c.arrow(x + 50, 835, x + 50, 628, { color: C.deep, sw: 4, head: 22 });
        c.node(x, 920, 290, 120, t, { size: 38 });
      });
      c.text(1790, 1060, 'sub-allocate, then return what is unused', { size: 34, anchor: 'middle', color: C.deep });
      c.text(1200, 1300, 'Moving budget is a policy change, not a purchase order.', { size: 38, anchor: 'middle', color: C.deep });
    }},
    { n: 2, file: 'fig-2-one-control-point', title: 'One control point in front of every provider', sub: 'authenticate, check the allowance, then choose where the request runs', draw(c) {
      [['support agent', 520], ['code agent', 760], ['research agent', 1000]].forEach(([t, y]) => {
        c.node(330, y, 380, 120, t, { size: 40 });
        c.arrow(530, y, 905, 700 + (y - 760) * 0.45, { color: C.deep, sw: 4, head: 22 });
      });
      c.rect(920, 440, 560, 560, { fill: C.tint, stroke: C.deep, sw: 5 });
      c.text(1200, 540, 'control point', { size: 50, anchor: 'middle', font: 'handBold' });
      c.text(965, 700, '1. authenticate the caller', { size: 36 });
      c.text(965, 800, '2. check the allowance', { size: 36 });
      c.text(965, 900, '3. choose the provider', { size: 36 });
      [['provider A', 520], ['provider B', 760], ['provider C', 1000]].forEach(([t, y]) => {
        c.node(2070, y, 380, 120, t, { size: 40 });
        c.arrow(1495, 700 + (y - 760) * 0.45, 1865, y, { color: C.deep, sw: 4, head: 22 });
      });
      c.rect(160, 1170, 2080, 110, { fill: C.white, stroke: C.ink, sw: 4 });
      c.text(1200, 1240, 'identity you already run: OIDC for people, short-lived tokens for workloads', { size: 34, anchor: 'middle' });
      c.arrow(1200, 1165, 1200, 1018, { color: C.deep, sw: 4, head: 20 });
    }},
  ],
};
