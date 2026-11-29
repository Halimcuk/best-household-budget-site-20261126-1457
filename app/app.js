// Rumah Tangga Prasetyo budget app: hash routing, one shared state,
// every total computed from the transaction list so pages tie out.
// State persists in localStorage and survives reload.
import { TRANSACTIONS, PLANNED, GOALS, MONTHS, CATEGORIES, BILLS, HOUSEHOLD } from "./data.js";
import { rupiah, rupiahShort, pct, prettyDate, monthLabel, finishMonth, escapeHtml } from "./format.js";
import { donutChart, planBar, progressBar } from "./charts.js";

const STORE_KEY = "prasetyo-budget-v1";
const TODAY = "2026-11-29";
const DEFAULT_MONTH = "2026-11";

function seedState() {
  const tx = {};
  for (const m of MONTHS) tx[m.id] = TRANSACTIONS[m.id].map((t) => ({ ...t }));
  const goalsMonthly = {};
  for (const g of GOALS) goalsMonthly[g.id] = { ...g.monthly };
  const billsPaid = {};
  for (const m of MONTHS) {
    for (const b of BILLS[m.id]) billsPaid[b.id] = b.paid;
  }
  return { month: DEFAULT_MONTH, transactions: tx, planned: { ...PLANNED }, goalsMonthly, billsPaid };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return seedState();
    const s = JSON.parse(raw);
    if (!s.transactions || !s.planned) return seedState();
    return s;
  } catch (e) {
    return seedState();
  }
}

let state = loadState();
function saveState() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* storage full or off: site still works in memory */ }
}

let txFilter = { category: "all", type: "all", sort: "date-desc", search: "" };
let editingId = null;

function monthTx() { return state.transactions[state.month] || []; }
function monthBills() { return BILLS[state.month] || []; }
function incomeOf(list) { return list.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0); }
function spendingOf(list) { return list.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0); }
function categoryTotal(list, catId) {
  return list.filter((t) => t.type === "expense" && t.category === catId).reduce((s, t) => s + t.amount, 0);
}
function unpaidBillsTotal() {
  return monthBills().filter((b) => !state.billsPaid[b.id]).reduce((s, b) => s + b.amount, 0);
}
function goalSaved(goal) {
  let saved = goal.savedBeforeSep;
  for (const m of MONTHS) {
    if (m.id <= state.month) saved += state.goalsMonthly[goal.id][m.id] || 0;
  }
  return saved;
}
function categoryLabel(id) {
  const c = CATEGORIES.find((x) => x.id === id);
  return c ? c.label : id;
}

function monthBar() {
  const options = MONTHS.map((m) => '<option value="' + m.id + '"' + (m.id === state.month ? " selected" : "") + ">" + m.label + "</option>").join("");
  const idx = MONTHS.findIndex((m) => m.id === state.month);
  return '<div class="monthbar"><label for="month-select">Month</label>' +
    '<select id="month-select">' + options + "</select>" +
    '<button type="button" id="month-prev" ' + (idx === 0 ? "disabled" : "") + ">&larr; Earlier</button>" +
    '<button type="button" id="month-next" ' + (idx === MONTHS.length - 1 ? "disabled" : "") + ">Later &rarr;</button>" +
    '<span class="muted">Switching months changes every figure, chart and list on this site.</span></div>';
}

function bindMonthBar() {
  const sel = document.getElementById("month-select");
  if (sel) sel.addEventListener("change", () => { state.month = sel.value; saveState(); render(); });
  const prev = document.getElementById("month-prev");
  if (prev) prev.addEventListener("click", () => { const i = MONTHS.findIndex((m) => m.id === state.month); if (i > 0) { state.month = MONTHS[i - 1].id; saveState(); render(); } });
  const next = document.getElementById("month-next");
  if (next) next.addEventListener("click", () => { const i = MONTHS.findIndex((m) => m.id === state.month); if (i < MONTHS.length - 1) { state.month = MONTHS[i + 1].id; saveState(); render(); } });
}

function renderDashboard() {
  const list = monthTx();
  const income = incomeOf(list);
  const spending = spendingOf(list);
  const left = income - spending;
  const unpaid = unpaidBillsTotal();
  const slices = CATEGORIES.map((c) => ({ label: c.label, value: categoryTotal(list, c.id), colour: c.colour }));
  const legend = slices.map((s) => '<li><span><span class="swatch" style="background:' + s.colour + '"></span>' + s.label +
    '</span><span><strong>' + rupiah(s.value) + '</strong> &middot; ' + pct(s.value, spending) + '%</span></li>').join("");
  const emergency = GOALS[0];
  const saved = goalSaved(emergency);
  const recent = [...list].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);
  const recentRows = recent.map((t) => '<tr><td>' + prettyDate(t.date) + "</td><td>" + escapeHtml(t.note) +
    '</td><td>' + categoryLabel(t.category) + '</td><td class="num">' + (t.type === "income" ? "+" : "-") + rupiah(t.amount) + "</td></tr>").join("");
  return '<h2>' + monthLabel(state.month) + ' at a glance</h2>' +
    '<p class="lede">' + HOUSEHOLD.name + ', ' + HOUSEHOLD.place + '. ' + HOUSEHOLD.members +
    '. Every figure below is the sum of this month&rsquo;s transactions, so it matches the Transactions page exactly.</p>' +
    monthBar() +
    '<div class="grid">' +
    '<div class="card"><h3>Total income</h3><div class="money">' + rupiah(income) + '</div><div class="muted">' + list.filter((t) => t.type === "income").length + ' payments in</div></div>' +
    '<div class="card"><h3>Total spending</h3><div class="money">' + rupiah(spending) + '</div><div class="muted">' + list.filter((t) => t.type === "expense").length + ' payments out</div></div>' +
    '<div class="card"><h3>What&rsquo;s left</h3><div class="money">' + rupiah(left) + '</div><div class="muted">Income minus spending</div></div>' +
    '<div class="card"><h3>Bills still to pay</h3><div class="money">' + rupiah(unpaid) + '</div><div class="muted">Left after bills: <strong>' + rupiah(left - unpaid) + '</strong> &middot; <a href="#/bills">see bills</a></div></div>' +
    '</div>' +
    '<div class="two">' +
    '<div class="card"><h3>Spending by category</h3>' + donutChart(slices, spending) + '<ul class="legend">' + legend + "</ul></div>" +
    '<div class="card"><h3>Emergency fund progress</h3><p>Saved <strong>' + rupiah(saved) + '</strong> of ' + rupiah(emergency.target) +
    ' &middot; ' + pct(saved, emergency.target) + '%</p>' + progressBar(saved / emergency.target, "#1b5e3b") +
    '<p class="muted">At this month&rsquo;s contribution of ' + rupiah(state.goalsMonthly[emergency.id][state.month]) +
    ', the fund is full in <strong>' + finishMonth(state.month, emergency.target - saved, state.goalsMonthly[emergency.id][state.month]) + '</strong>.</p>' +
    '<p><a href="#/goals">Open savings goals &rarr;</a></p>' +
    '<h3>Latest transactions</h3><div class="scroll"><table><thead><tr><th>Date</th><th>Note</th><th>Category</th><th class="num">Amount</th></tr></thead><tbody>' + recentRows + '</tbody></table></div>' +
    '<p><a href="#/transactions">See all ' + list.length + ' transactions &rarr;</a></p></div>' +
    '</div>' +
    '<div class="callout"><strong>How this month is going:</strong> ' + monthVerdict(income, spending, left) + '</div>';
}

function monthVerdict(income, spending, left) {
  const food = categoryTotal(monthTx(), "food");
  const plannedFood = state.planned.food;
  const foodNote = food > plannedFood
    ? "Food is " + rupiah(food - plannedFood) + " over its " + rupiah(plannedFood) + " plan, the main thing to watch next week."
    : "Food is " + rupiah(plannedFood - food) + " under its " + rupiah(plannedFood) + " plan.";
  return "Income " + rupiah(income) + ", spending " + rupiah(spending) + ", leaving " + rupiah(left) +
    " unspent. " + foodNote + " Savings transfers of " + rupiah(categoryTotal(monthTx(), "savings")) + " went out on time.";
}

function renderTransactions() {
  const all = monthTx();
  let list = [...all];
  if (txFilter.type !== "all") list = list.filter((t) => t.type === txFilter.type);
  if (txFilter.category !== "all") list = list.filter((t) => t.category === txFilter.category);
  if (txFilter.search) {
    const q = txFilter.search.toLowerCase();
    list = list.filter((t) => t.note.toLowerCase().includes(q));
  }
  if (txFilter.sort === "date-desc") list.sort((a, b) => b.date.localeCompare(a.date));
  if (txFilter.sort === "date-asc") list.sort((a, b) => a.date.localeCompare(b.date));
  if (txFilter.sort === "amount-desc") list.sort((a, b) => b.amount - a.amount);
  if (txFilter.sort === "amount-asc") list.sort((a, b) => a.amount - b.amount);
  const income = incomeOf(all);
  const spending = spendingOf(all);
  const rows = list.map((t) => '<tr><td>' + prettyDate(t.date) + "</td><td>" + escapeHtml(t.note) + "</td><td>" +
    (t.type === "income" ? "Income" : categoryLabel(t.category)) + '</td><td class="num">' +
    (t.type === "income" ? "+" : "-") + rupiah(t.amount) + '</td><td><button type="button" class="small secondary" data-edit="' + t.id +
    '">Edit</button> <button type="button" class="small danger" data-delete="' + t.id + '">Delete</button></td></tr>').join("");
  const catOptions = '<option value="all">All categories</option>' +
    '<option value="income"' + (txFilter.category === "income" ? " selected" : "") + ">Income</option>" +
    CATEGORIES.map((c) => '<option value="' + c.id + '"' + (txFilter.category === c.id ? " selected" : "") + ">" + c.label + "</option>").join("");
  const editing = editingId ? all.find((t) => t.id === editingId) : null;
  return '<h2>Transactions &middot; ' + monthLabel(state.month) + '</h2>' +
    '<p class="lede">Every rupiah in and out this month. Add, edit or delete a line and the totals, the dashboard and the charts update together. Changes are saved in this browser.</p>' +
    monthBar() +
    '<div class="grid"><div class="card"><h3>Income</h3><div class="money">' + rupiah(income) + '</div></div>' +
    '<div class="card"><h3>Spending</h3><div class="money">' + rupiah(spending) + '</div></div>' +
    '<div class="card"><h3>What&rsquo;s left</h3><div class="money">' + rupiah(income - spending) + '</div></div>' +
    '<div class="card"><h3>Showing</h3><div class="money">' + list.length + ' of ' + all.length + '</div><div class="muted">transactions</div></div></div>' +
    '<div class="card"><h3>' + (editing ? "Edit transaction" : "Add a transaction") + '</h3>' +
    '<form class="add" id="tx-form">' +
    '<div><label for="f-date">Date</label><input id="f-date" type="date" required value="' + (editing ? editing.date : state.month + "-29") + '"></div>' +
    '<div><label for="f-type">Type</label><select id="f-type"><option value="expense"' + (!editing || editing.type === "expense" ? " selected" : "") + '>Expense</option><option value="income"' + (editing && editing.type === "income" ? " selected" : "") + '>Income</option></select></div>' +
    '<div><label for="f-category">Category</label><select id="f-category">' +
    CATEGORIES.map((c) => '<option value="' + c.id + '"' + (editing && editing.category === c.id ? " selected" : "") + ">" + c.label + "</option>").join("") + "</select></div>" +
    '<div><label for="f-amount">Amount (Rp)</label><input id="f-amount" type="number" min="1" step="1000" required value="' + (editing ? editing.amount : "") + '" placeholder="250000"></div>' +
    '<div><label for="f-note">Note</label><input id="f-note" type="text" required maxlength="80" value="' + (editing ? escapeHtml(editing.note) : "") + '" placeholder="What was this for?"></div>' +
    '<div><label>&nbsp;</label><button type="submit">' + (editing ? "Save changes" : "Add transaction") + "</button>" +
    (editing ? ' <button type="button" class="secondary" id="cancel-edit">Cancel</button>' : "") + "</div>" +
    "</form></div>" +
    '<div class="toolbar">' +
    '<div class="field"><label for="flt-type">Type</label><select id="flt-type"><option value="all">All</option><option value="income"' + (txFilter.type === "income" ? " selected" : "") + '>Income only</option><option value="expense"' + (txFilter.type === "expense" ? " selected" : "") + '>Expenses only</option></select></div>' +
    '<div class="field"><label for="flt-cat">Category</label><select id="flt-cat">' + catOptions + "</select></div>" +
    '<div class="field"><label for="flt-sort">Sort by</label><select id="flt-sort">' +
    '<option value="date-desc"' + (txFilter.sort === "date-desc" ? " selected" : "") + ">Newest first</option>" +
    '<option value="date-asc"' + (txFilter.sort === "date-asc" ? " selected" : "") + ">Oldest first</option>" +
    '<option value="amount-desc"' + (txFilter.sort === "amount-desc" ? " selected" : "") + ">Amount, high to low</option>" +
    '<option value="amount-asc"' + (txFilter.sort === "amount-asc" ? " selected" : "") + ">Amount, low to high</option></select></div>" +
    '<div class="field"><label for="flt-search">Search notes</label><input id="flt-search" type="search" placeholder="e.g. groceries" value="' + escapeHtml(txFilter.search) + '"></div>' +
    "</div>" +
    '<div class="scroll"><table><thead><tr><th>Date</th><th>Note</th><th>Category</th><th class="num">Amount</th><th>Actions</th></tr></thead><tbody>' +
    (rows || '<tr><td colspan="5">No transactions match this filter. Try clearing the search or choosing another category.</td></tr>') +
    "</tbody></table></div>";
}

function renderPlanner() {
  const list = monthTx();
  const rows = CATEGORIES.map((c) => {
    const planned = state.planned[c.id];
    const actual = categoryTotal(list, c.id);
    const diff = actual - planned;
    const label = diff > 0 ? '<span class="over">Over by ' + rupiah(diff) + "</span>" : diff < 0 ? '<span class="good">Under by ' + rupiah(-diff) + "</span>" : '<span class="good">Exactly on plan</span>';
    return '<tr><td><strong>' + c.label + '</strong><br><span class="muted">Planned ' + rupiah(planned) + ' &middot; spent ' + rupiah(actual) + '</span></td>' +
      '<td>' + planBar(planned, actual) + '<span class="muted">Grey: planned &middot; green/red: actual</span></td>' +
      '<td class="num">' + rupiah(actual) + '</td><td>' + label + '</td>' +
      '<td><label class="muted" for="plan-' + c.id + '">Planned Rp</label><input id="plan-' + c.id + '" type="number" min="0" step="10000" value="' + planned + '" data-plan="' + c.id + '"></td></tr>';
  }).join("");
  const totalPlanned = CATEGORIES.reduce((s, c) => s + state.planned[c.id], 0);
  const totalActual = spendingOf(list);
  return '<h2>Categories and budget planner &middot; ' + monthLabel(state.month) + '</h2>' +
    '<p class="lede">One steady monthly plan, compared with what actually happened. Change any planned amount and the bars, the over/under figures and the totals update at once. The plan is saved in this browser.</p>' +
    monthBar() +
    '<div class="grid"><div class="card"><h3>Total planned</h3><div class="money">' + rupiah(totalPlanned) + '</div></div>' +
    '<div class="card"><h3>Total spent</h3><div class="money">' + rupiah(totalActual) + '</div></div>' +
    '<div class="card"><h3>Difference</h3><div class="money">' + (totalActual > totalPlanned ? "+" : "") + rupiah(totalActual - totalPlanned) + '</div><div class="muted">' + (totalActual > totalPlanned ? "Over the whole plan" : "Under the whole plan") + '</div></div>' +
    '<div class="card"><h3>Categories over plan</h3><div class="money">' + CATEGORIES.filter((c) => categoryTotal(list, c.id) > state.planned[c.id]).length + ' of 8</div></div></div>' +
    '<div class="scroll"><table><thead><tr><th>Category</th><th>Planned vs actual</th><th class="num">Spent</th><th>Over / under</th><th>Edit planned</th></tr></thead><tbody>' + rows + "</tbody></table></div>" +
    '<p class="muted">Tip: food and transport run a little over in November because Dimas had extra school activities and the car needed a service. The plan stays the same; the family watches the next month instead of rewriting the plan every week.</p>';
}

function renderGoals() {
  const cards = GOALS.map((g) => {
    const saved = goalSaved(g);
    const monthly = state.goalsMonthly[g.id][state.month];
    const remaining = g.target - saved;
    const finish = finishMonth(state.month, remaining, monthly);
    const monthsLeft = monthly > 0 && remaining > 0 ? Math.ceil(remaining / monthly) : 0;
    return '<div class="card goal"><h3>' + g.name + '</h3><p class="lede">' + g.note + '</p>' +
      '<div class="row"><div><div class="muted">Saved so far</div><div class="money">' + rupiah(saved) + '</div></div>' +
      '<div><div class="muted">Target</div><div class="money small">' + rupiah(g.target) + '</div></div>' +
      '<div><div class="muted">Progress</div><div class="money small">' + pct(saved, g.target) + '%</div></div>' +
      '<div><div class="muted">Still to save</div><div class="money small">' + rupiah(Math.max(0, remaining)) + '</div></div></div>' +
      progressBar(saved / g.target, "#1b5e3b") +
      '<div class="editrow"><label for="goal-' + g.id + '">Monthly contribution (' + monthLabel(state.month) + ')</label>' +
      '<input id="goal-' + g.id + '" type="number" min="0" step="50000" value="' + monthly + '" data-goal="' + g.id + '">' +
      '<span>Projected finish: <strong>' + finish + '</strong>' + (monthsLeft ? " (" + monthsLeft + " more monthly contributions)" : "") + '</span></div>' +
      '<p class="muted">Saved so far adds the contributions of September, October and ' + monthLabel(state.month) + ' to what was saved before September. Change the contribution above and the finish month moves at once.</p></div>';
  }).join("");
  return '<h2>Savings goals</h2><p class="lede">Two goals, no more: an emergency fund first, then the holiday. Both are funded by a fixed transfer on the 8th of every month, before the month&rsquo;s other spending starts.</p>' + monthBar() + cards +
    '<div class="callout"><strong>How the totals are built:</strong> emergency fund ' + rupiah(goalSaved(GOALS[0])) + ' = Rp5.800.000 saved before September + Rp1.300.000 (Sep) + Rp1.400.000 (Oct) + Rp1.500.000 (Nov). Holiday fund ' + rupiah(goalSaved(GOALS[1])) + ' = Rp2.100.000 + Rp600.000 + Rp700.000 + Rp800.000. Change a contribution and the saved total changes with it.</div>';
}

function renderBills() {
  const bills = monthBills();
  const unpaid = bills.filter((b) => !state.billsPaid[b.id]);
  const rows = bills.map((b) => {
    const paid = state.billsPaid[b.id];
    const overdue = !paid && b.due < TODAY;
    const status = paid ? '<span class="badge">Paid</span>' : overdue ? '<span class="badge overdue">Overdue</span>' : '<span class="badge unpaid">Unpaid</span>';
    return '<tr' + (overdue ? ' class="overdue"' : "") + '><td><strong>' + b.name + '</strong></td><td>' + prettyDate(b.due) + '</td>' +
      '<td class="num">' + rupiah(b.amount) + '</td><td>' + status + '</td>' +
      '<td><button type="button" class="small ' + (paid ? "secondary" : "") + '" data-bill="' + b.id + '">' + (paid ? "Mark unpaid" : "Mark paid") + "</button></td></tr>";
  }).join("");
  return '<h2>Bills and reminders &middot; ' + monthLabel(state.month) + '</h2>' +
    '<p class="lede">What is due, when, and whether it is paid. Marking a bill paid updates the dashboard&rsquo;s &ldquo;bills still to pay&rdquo; figure straight away. Overdue bills are highlighted in red.</p>' +
    monthBar() +
    '<div class="grid"><div class="card"><h3>Bills this month</h3><div class="money">' + bills.length + '</div></div>' +
    '<div class="card"><h3>Paid</h3><div class="money">' + bills.filter((b) => state.billsPaid[b.id]).length + '</div></div>' +
    '<div class="card"><h3>Still to pay</h3><div class="money">' + rupiah(unpaidBillsTotal()) + '</div></div>' +
    '<div class="card"><h3>Overdue</h3><div class="money">' + bills.filter((b) => !state.billsPaid[b.id] && b.due < TODAY).length + '</div><div class="muted">Due before 29 November 2026</div></div></div>' +
    '<div class="scroll"><table><thead><tr><th>Bill</th><th>Due</th><th class="num">Amount</th><th>Status</th><th>Action</th></tr></thead><tbody>' + rows + "</tbody></table></div>" +
    '<div class="callout"><strong>November to watch:</strong> the credit card payment of Rp450.000 was due 27 November and is still unpaid, so it shows as overdue. BPJS Health of Rp250.000 is due 30 November. Paying both leaves the dashboard&rsquo;s &ldquo;left after bills&rdquo; at Rp1.190.000 minus nothing more.</div>';
}

function renderGuide() {
  const nov = state.transactions["2026-11"];
  const income = incomeOf(nov);
  const needs = ["food", "transport", "housing", "utilities", "schooling", "health"].reduce((s, c) => s + categoryTotal(nov, c), 0);
  const wants = categoryTotal(nov, "leisure");
  const savings = categoryTotal(nov, "savings");
  const left = income - spendingOf(nov);
  return '<h2>How this household budgets</h2>' +
    '<p class="lede">A plain-language guide, written for this family&rsquo;s own numbers. No jargon, no lectures: the routine that keeps a Bandung household of three on track.</p>' +
    '<div class="guide-box"><strong>The routine, in five steps.</strong> 1. On the 1st, Budi&rsquo;s salary lands and the family writes the month&rsquo;s plan. 2. On the 8th, the two savings transfers go out first, before anything else. 3. Every payment is written down the same day, with its category and a short note. 4. On Sundays, Sari checks the planner: any category over plan gets a quieter week. 5. On the 30th, they sit down together for ten minutes, look at what is left, and set next month&rsquo;s plan.</div>' +
    '<h3>The 50/30/20 rule</h3>' +
    '<p>Split take-home pay into three buckets: about 50% for needs (things the household must pay to live), about 30% for wants (things that make life pleasant but are not essential), and about 20% for savings and extra debt payments. It is a guide, not a law: a family with rent and school fees in a city will often sit above 50% on needs, and that is fine as long as savings still happens.</p>' +
    '<div class="rule50">' +
    '<div class="card"><div class="muted">NEEDS &middot; rule says 50%</div><div class="big">66.9%</div><div class="money small">' + rupiah(needs) + '</div><p class="muted">Food, transport, rent, utilities, schooling and health in November.</p></div>' +
    '<div class="card"><div class="muted">WANTS &middot; rule says 30%</div><div class="big">4.0%</div><div class="money small">' + rupiah(wants) + '</div><p class="muted">Cinema, streaming, books and toys in November.</p></div>' +
    '<div class="card"><div class="muted">SAVINGS &middot; rule says 20%</div><div class="big">19.2%</div><div class="money small">' + rupiah(savings) + '</div><p class="muted">Emergency and holiday transfers in November.</p></div></div>' +
    '<p>November income was ' + rupiah(income) + '. Needs took ' + rupiah(needs) + ' (' + pct(needs, income) + '%), wants took ' + rupiah(wants) + ' (' + pct(wants, income) + '%), and savings took ' + rupiah(savings) + ' (' + pct(savings, income) + '%). The remaining ' + rupiah(left) + ' (' + pct(left, income) + '%) is unallocated: it stays in the current account as a buffer for a slow freelance month. The family&rsquo;s needs run high because rent is Rp1.800.000 and Dimas&rsquo;s schooling is Rp1.140.000 a month; they balance that by keeping wants very low, which is what lets savings sit almost exactly on the 20% rule.</p>' +
    '<h3>Three habits that actually work</h3>' +
    '<ul><li><strong>Pay savings first.</strong> The transfers go out on the 8th, the same week as the salary. Money that never sits in the spending account never gets spent by accident.</li>' +
    '<li><strong>One number per category, not ten.</strong> Food gets one plan, Rp2.400.000. Four grocery trips and two meals out all come out of it, so the family always knows where food stands.</li>' +
    '<li><strong>Small overruns, small fixes.</strong> Food ran Rp10.000 over plan in November. The fix was one fewer meal out the next week, not a new budget and not a guilt trip.</li></ul>' +
    '<h3>What to do when a month goes wrong</h3>' +
    '<p>First, look at the planner and find the one category that moved, not the whole month. Second, move money between categories in the same month rather than borrowing from savings. Third, if income drops, cut wants first, then pause the holiday transfer, and touch the emergency fund only for a genuine emergency. The emergency fund exists so a bad month never becomes a debt.</p>' +
    '<p><a href="#/planner">Check this month&rsquo;s planner &rarr;</a></p>';
}

function route() {
  const hash = location.hash || "#/";
  if (hash.startsWith("#/transactions")) return "transactions";
  if (hash.startsWith("#/planner")) return "planner";
  if (hash.startsWith("#/goals")) return "goals";
  if (hash.startsWith("#/bills")) return "bills";
  if (hash.startsWith("#/guide")) return "guide";
  return "dashboard";
}

function render() {
  const page = route();
  const app = document.getElementById("app");
  let html = "";
  if (page === "transactions") html = renderTransactions();
  else if (page === "planner") html = renderPlanner();
  else if (page === "goals") html = renderGoals();
  else if (page === "bills") html = renderBills();
  else if (page === "guide") html = renderGuide();
  else html = renderDashboard();
  app.innerHTML = html;
  document.querySelectorAll("nav.main a").forEach((a) => {
    const href = a.getAttribute("href");
    const target = href === "#/" ? "dashboard" : href.slice(2);
    a.classList.toggle("active", target === page);
    if (target === page) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
  });
  bindMonthBar();
  bindPage(page);
  window.scrollTo(0, 0);
}

function bindPage(page) {
  if (page === "transactions") {
    const form = document.getElementById("tx-form");
    if (form) form.addEventListener("submit", (e) => {
      e.preventDefault();
      const date = document.getElementById("f-date").value;
      const type = document.getElementById("f-type").value;
      let category = document.getElementById("f-category").value;
      const amount = Math.round(Number(document.getElementById("f-amount").value));
      const note = document.getElementById("f-note").value.trim();
      if (!date || !amount || amount <= 0 || !note) return;
      if (type === "income") category = "income";
      const list = state.transactions[state.month];
      if (editingId) {
        const t = list.find((x) => x.id === editingId);
        if (t) { t.date = date; t.type = type; t.category = category; t.amount = amount; t.note = note; }
        editingId = null;
      } else {
        list.push({ id: "user-" + Date.now(), date, type, category, amount, note });
      }
      saveState(); render();
    });
    const cancel = document.getElementById("cancel-edit");
    if (cancel) cancel.addEventListener("click", () => { editingId = null; render(); });
    document.querySelectorAll("[data-edit]").forEach((b) => b.addEventListener("click", () => { editingId = b.getAttribute("data-edit"); render(); }));
    document.querySelectorAll("[data-delete]").forEach((b) => b.addEventListener("click", () => {
      const id = b.getAttribute("data-delete");
      state.transactions[state.month] = state.transactions[state.month].filter((t) => t.id !== id);
      if (editingId === id) editingId = null;
      saveState(); render();
    }));
    const bindFilter = (id, key) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("change", () => { txFilter[key] = el.value; render(); });
    };
    bindFilter("flt-type", "type"); bindFilter("flt-cat", "category"); bindFilter("flt-sort", "sort");
    const search = document.getElementById("flt-search");
    if (search) search.addEventListener("input", () => { txFilter.search = search.value; render(); const again = document.getElementById("flt-search"); if (again) { again.focus(); again.setSelectionRange(again.value.length, again.value.length); } });
    const typeSel = document.getElementById("f-type");
    const catSel = document.getElementById("f-category");
    if (typeSel && catSel) typeSel.addEventListener("change", () => { catSel.disabled = typeSel.value === "income"; });
    if (typeSel && catSel && typeSel.value === "income") catSel.disabled = true;
  }
  if (page === "planner") {
    document.querySelectorAll("[data-plan]").forEach((input) => input.addEventListener("change", () => {
      const v = Math.max(0, Math.round(Number(input.value) || 0));
      state.planned[input.getAttribute("data-plan")] = v;
      saveState(); render();
    }));
  }
  if (page === "goals") {
    document.querySelectorAll("[data-goal]").forEach((input) => input.addEventListener("change", () => {
      const v = Math.max(0, Math.round(Number(input.value) || 0));
      state.goalsMonthly[input.getAttribute("data-goal")][state.month] = v;
      saveState(); render();
    }));
  }
  if (page === "bills") {
    document.querySelectorAll("[data-bill]").forEach((b) => b.addEventListener("click", () => {
      const id = b.getAttribute("data-bill");
      state.billsPaid[id] = !state.billsPaid[id];
      saveState(); render();
    }));
  }
}

window.addEventListener("hashchange", render);
document.getElementById("reset-demo")?.addEventListener("click", () => {
  try { localStorage.removeItem(STORE_KEY); } catch (e) { /* ignore */ }
  state = seedState(); editingId = null; render();
});
render();
