# Dossier — Rumah Tangga Prasetyo household budget site

## The example household
The Prasetyo family lives in Bandung, Jawa Barat: Budi (father, salaried
employee), Sari (mother, freelance designer with a small online shop) and
Dimas (son, 9, at school). One household, one shared budget, kept in
rupiah. Nothing on the site is a real person's data; every name, amount
and note was written for this entry.

## How the figures were constructed so they tie out
- One source of truth: `app/data.js` holds every transaction. Every total
  on every page is computed from that list in `app/app.js` — nothing is
  typed twice. Dashboard income is the sum of the month's income
  transactions; spending is the sum of its expense transactions; "what's
  left" is income minus spending.
- November 2026: income Rp12.000.000 (salary 8.500.000 + freelance
  2.400.000 + shop 1.100.000); spending Rp10.810.000; left Rp1.190.000.
- October 2026: income Rp11.500.000; spending Rp10.240.000; left
  Rp1.260.000. September 2026: income Rp11.200.000; spending
  Rp9.560.000; left Rp1.640.000.
- Category totals are the sums of that category's transactions, and the
  planner compares them with one steady plan (food 2.400.000, transport
  1.100.000, housing 1.800.000, utilities 1.050.000, schooling 1.150.000,
  health 500.000, leisure 450.000, savings 2.300.000; total planned
  Rp10.750.000). November is over plan by Rp60.000 in total.
- Savings transfers are expenses in the Savings category, so they are
  inside spending. Emergency fund at end of November: Rp10.000.000 of
  Rp15.000.000 (Rp5.800.000 before September + 1.300.000 + 1.400.000 +
  1.500.000). Holiday fund: Rp4.200.000 of Rp6.000.000 (Rp2.100.000 +
  600.000 + 700.000 + 800.000). Projected finish months are computed
  from the remaining amount divided by the current monthly contribution.
- Bills: paid bills match transactions of the same name and amount;
  unpaid November bills are credit card Rp450.000 (due 27 Nov, overdue)
  and BPJS Health Rp250.000 (due 30 Nov). Dashboard "left after bills"
  is what's left minus unpaid bills.
- Guide page 50/30/20: November needs Rp8.030.000 (66,9%), wants
  Rp480.000 (4,0%), savings Rp2.300.000 (19,2%), unallocated Rp1.190.000
  (9,9%) — all computed from the November transactions.

## What was checked
- Ran a script over `app/data.js`: all three months' income, spending,
  left and per-category actual-vs-planned figures match the numbers
  above exactly; goal accumulations match.
- Served the site with `node serve.ts`, opened every hash route
  (dashboard, transactions, planner, goals, bills, guide) in desktop
  Chromium and at phone width; month switcher changes all figures;
  add/edit/delete, planner edits, goal contribution edits, bill
  mark-paid toggling, and transaction sort/filter/search were each
  exercised and the totals updated together; changes survive reload
  via localStorage.
- Ran `main.ts` twice into a test output directory and compared hashes
  (byte-identical); ran it against a bind-mounted output directory
  (exit 0, no EBUSY error).
- Screenshots are real renders of this site in Chromium: desktop
  dashboard, desktop transactions, desktop budget planner, and a phone
  dashboard view.
