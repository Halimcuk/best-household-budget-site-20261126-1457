// Rupiah formatting and small date helpers, in one place so every
// page writes money the same way Indonesians write it: Rp12.000.000.
export function rupiah(amount) {
  const n = Math.round(amount);
  const sign = n < 0 ? "-" : "";
  const digits = String(Math.abs(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return "Rp" + sign + digits;
}

export function rupiahShort(amount) {
  if (amount >= 1000000) {
    const v = amount / 1000000;
    return "Rp" + (Number.isInteger(v) ? String(v) : v.toFixed(1)) + " jt";
  }
  if (amount >= 1000) return "Rp" + Math.round(amount / 1000) + " rb";
  return rupiah(amount);
}

export function pct(part, whole) {
  if (!whole) return 0;
  return Math.round((part / whole) * 1000) / 10;
}

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

export function prettyDate(iso) {
  const parts = iso.split("-");
  const day = Number(parts[2]);
  const month = MONTH_NAMES[Number(parts[1]) - 1];
  return day + " " + month + " " + parts[0];
}

export function monthLabel(monthId) {
  const parts = monthId.split("-");
  return MONTH_NAMES[Number(parts[1]) - 1] + " " + parts[0];
}

// Projected finish month: starting from monthId, add ceil(remaining /
// monthly) whole months. Returns e.g. "March 2027".
export function finishMonth(monthId, remaining, monthly) {
  if (remaining <= 0) return "Reached";
  if (!monthly || monthly <= 0) return "No contribution set";
  const monthsNeeded = Math.ceil(remaining / monthly);
  let year = Number(monthId.split("-")[0]);
  let month = Number(monthId.split("-")[1]) - 1 + monthsNeeded;
  year += Math.floor(month / 12);
  month = month % 12;
  return MONTH_NAMES[month] + " " + year;
}

export function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
