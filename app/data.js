// Example household data for Rumah Tangga Prasetyo, Bandung.
// Every figure below is hand-built so the pages tie out: each month's
// dashboard totals are the sums of that month's transactions, each
// category total is the sum of its transactions, and the savings goals
// accumulate exactly the monthly savings transfers.
export const HOUSEHOLD = {
  name: "Keluarga Prasetyo",
  place: "Bandung, Jawa Barat",
  members: "Budi (ayah, karyawan), Sari (ibu, desainer lepas), Dimas (anak, 9 tahun)",
  currencyNote: "All amounts in Indonesian rupiah (Rp)."
};

export const CATEGORIES = [
  { id: "food", label: "Food", colour: "#1b5e3b" },
  { id: "transport", label: "Transport", colour: "#2f7d5b" },
  { id: "housing", label: "Housing", colour: "#7a5a2e" },
  { id: "utilities", label: "Utilities", colour: "#d97706" },
  { id: "schooling", label: "Schooling", colour: "#3b6ea5" },
  { id: "health", label: "Health", colour: "#b3543f" },
  { id: "leisure", label: "Leisure", colour: "#8a6fb8" },
  { id: "savings", label: "Savings", colour: "#14532d" }
];

// Planned monthly budget per category (same plan each month, so the
// planner bars compare one steady plan against three real months).
export const PLANNED = {
  food: 2400000,
  transport: 1100000,
  housing: 1800000,
  utilities: 1050000,
  schooling: 1150000,
  health: 500000,
  leisure: 450000,
  savings: 2300000
};

// Savings goals. savedBeforeSep is what the family had already saved
// before September 2026; the monthly transfers below add up to the
// saved-so-far shown on the Goals page.
export const GOALS = [
  {
    id: "emergency",
    name: "Emergency fund",
    target: 15000000,
    savedBeforeSep: 5800000,
    monthly: { "2026-09": 1300000, "2026-10": 1400000, "2026-11": 1500000 },
    note: "Six months of essential costs, kept in a separate savings account. Only for real emergencies: job loss, hospital, urgent home repair."
  },
  {
    id: "holiday",
    name: "Holiday fund",
    target: 6000000,
    savedBeforeSep: 2100000,
    monthly: { "2026-09": 600000, "2026-10": 700000, "2026-11": 800000 },
    note: "A family trip to Yogyakarta in the June school holiday. Flights, hotel and food for three, with a little left over."
  }
];

export const MONTHS = [
  { id: "2026-09", label: "September 2026", short: "Sep 2026" },
  { id: "2026-10", label: "October 2026", short: "Oct 2026" },
  { id: "2026-11", label: "November 2026", short: "Nov 2026" }
];

// Transactions. id, date (YYYY-MM-DD), type income/expense,
// category, amount in rupiah, note. Savings transfers are expenses
// in the Savings category, so spending totals include them.
export const TRANSACTIONS = {
  "2026-09": [
    { id: "sep-01", date: "2026-09-01", type: "income", category: "income", amount: 8500000, note: "Budi salary, September" },
    { id: "sep-02", date: "2026-09-07", type: "income", category: "income", amount: 1900000, note: "Sari freelance design work" },
    { id: "sep-03", date: "2026-09-14", type: "income", category: "income", amount: 800000, note: "Sari online shop sales" },
    { id: "sep-04", date: "2026-09-02", type: "expense", category: "food", amount: 600000, note: "Weekly groceries, Pasar Baru" },
    { id: "sep-05", date: "2026-09-09", type: "expense", category: "food", amount: 450000, note: "Groceries, supermarket" },
    { id: "sep-06", date: "2026-09-16", type: "expense", category: "food", amount: 500000, note: "Weekly groceries, Pasar Baru" },
    { id: "sep-07", date: "2026-09-23", type: "expense", category: "food", amount: 400000, note: "Groceries, supermarket" },
    { id: "sep-08", date: "2026-09-06", type: "expense", category: "food", amount: 160000, note: "Family lunch out" },
    { id: "sep-09", date: "2026-09-20", type: "expense", category: "food", amount: 130000, note: "Dinner out with Dimas" },
    { id: "sep-10", date: "2026-09-03", type: "expense", category: "transport", amount: 280000, note: "Petrol, motorbike and car" },
    { id: "sep-11", date: "2026-09-17", type: "expense", category: "transport", amount: 260000, note: "Petrol, motorbike and car" },
    { id: "sep-12", date: "2026-09-12", type: "expense", category: "transport", amount: 190000, note: "Ride-hailing, Sari" },
    { id: "sep-13", date: "2026-09-19", type: "expense", category: "transport", amount: 80000, note: "Parking and toll" },
    { id: "sep-14", date: "2026-09-05", type: "expense", category: "housing", amount: 1800000, note: "House rent, September" },
    { id: "sep-15", date: "2026-09-10", type: "expense", category: "utilities", amount: 380000, note: "Electricity, PLN" },
    { id: "sep-16", date: "2026-09-10", type: "expense", category: "utilities", amount: 160000, note: "Water, PDAM" },
    { id: "sep-17", date: "2026-09-12", type: "expense", category: "utilities", amount: 350000, note: "Home internet" },
    { id: "sep-18", date: "2026-09-06", type: "expense", category: "utilities", amount: 120000, note: "Mobile top-up, family" },
    { id: "sep-19", date: "2026-09-04", type: "expense", category: "schooling", amount: 600000, note: "Dimas school fee" },
    { id: "sep-20", date: "2026-09-13", type: "expense", category: "schooling", amount: 220000, note: "School books and supplies" },
    { id: "sep-21", date: "2026-09-18", type: "expense", category: "schooling", amount: 300000, note: "Maths tutor, Dimas" },
    { id: "sep-22", date: "2026-09-11", type: "expense", category: "health", amount: 120000, note: "Pharmacy, vitamins" },
    { id: "sep-23", date: "2026-09-21", type: "expense", category: "health", amount: 180000, note: "Clinic visit, Dimas" },
    { id: "sep-24", date: "2026-09-15", type: "expense", category: "leisure", amount: 150000, note: "Cinema, family" },
    { id: "sep-25", date: "2026-09-02", type: "expense", category: "leisure", amount: 120000, note: "Streaming subscriptions" },
    { id: "sep-26", date: "2026-09-22", type: "expense", category: "leisure", amount: 110000, note: "Books and toys" },
    { id: "sep-27", date: "2026-09-08", type: "expense", category: "savings", amount: 1300000, note: "Transfer to emergency fund" },
    { id: "sep-28", date: "2026-09-08", type: "expense", category: "savings", amount: 600000, note: "Transfer to holiday fund" }
  ],
  "2026-10": [
    { id: "oct-01", date: "2026-10-01", type: "income", category: "income", amount: 8500000, note: "Budi salary, October" },
    { id: "oct-02", date: "2026-10-07", type: "income", category: "income", amount: 2100000, note: "Sari freelance design work" },
    { id: "oct-03", date: "2026-10-15", type: "income", category: "income", amount: 900000, note: "Sari online shop sales" },
    { id: "oct-04", date: "2026-10-02", type: "expense", category: "food", amount: 620000, note: "Weekly groceries, Pasar Baru" },
    { id: "oct-05", date: "2026-10-09", type: "expense", category: "food", amount: 470000, note: "Groceries, supermarket" },
    { id: "oct-06", date: "2026-10-16", type: "expense", category: "food", amount: 510000, note: "Weekly groceries, Pasar Baru" },
    { id: "oct-07", date: "2026-10-23", type: "expense", category: "food", amount: 410000, note: "Groceries, supermarket" },
    { id: "oct-08", date: "2026-10-08", type: "expense", category: "food", amount: 170000, note: "Family lunch out" },
    { id: "oct-09", date: "2026-10-21", type: "expense", category: "food", amount: 140000, note: "Dinner out with Dimas" },
    { id: "oct-10", date: "2026-10-03", type: "expense", category: "transport", amount: 290000, note: "Petrol, motorbike and car" },
    { id: "oct-11", date: "2026-10-17", type: "expense", category: "transport", amount: 270000, note: "Petrol, motorbike and car" },
    { id: "oct-12", date: "2026-10-12", type: "expense", category: "transport", amount: 200000, note: "Ride-hailing, Sari" },
    { id: "oct-13", date: "2026-10-20", type: "expense", category: "transport", amount: 300000, note: "Car service, oil and brakes" },
    { id: "oct-14", date: "2026-10-05", type: "expense", category: "housing", amount: 1800000, note: "House rent, October" },
    { id: "oct-15", date: "2026-10-10", type: "expense", category: "utilities", amount: 400000, note: "Electricity, PLN" },
    { id: "oct-16", date: "2026-10-10", type: "expense", category: "utilities", amount: 170000, note: "Water, PDAM" },
    { id: "oct-17", date: "2026-10-12", type: "expense", category: "utilities", amount: 350000, note: "Home internet" },
    { id: "oct-18", date: "2026-10-06", type: "expense", category: "utilities", amount: 150000, note: "Mobile top-up, family" },
    { id: "oct-19", date: "2026-10-04", type: "expense", category: "schooling", amount: 600000, note: "Dimas school fee" },
    { id: "oct-20", date: "2026-10-14", type: "expense", category: "schooling", amount: 180000, note: "School books and supplies" },
    { id: "oct-21", date: "2026-10-18", type: "expense", category: "schooling", amount: 300000, note: "Maths tutor, Dimas" },
    { id: "oct-22", date: "2026-10-11", type: "expense", category: "health", amount: 150000, note: "Pharmacy, vitamins" },
    { id: "oct-23", date: "2026-10-19", type: "expense", category: "health", amount: 220000, note: "Clinic visit, Budi" },
    { id: "oct-24", date: "2026-10-15", type: "expense", category: "leisure", amount: 180000, note: "Cinema, family" },
    { id: "oct-25", date: "2026-10-02", type: "expense", category: "leisure", amount: 120000, note: "Streaming subscriptions" },
    { id: "oct-26", date: "2026-10-22", type: "expense", category: "leisure", amount: 140000, note: "Books and toys" },
    { id: "oct-27", date: "2026-10-08", type: "expense", category: "savings", amount: 1400000, note: "Transfer to emergency fund" },
    { id: "oct-28", date: "2026-10-08", type: "expense", category: "savings", amount: 700000, note: "Transfer to holiday fund" }
  ],
  "2026-11": [
    { id: "nov-01", date: "2026-11-01", type: "income", category: "income", amount: 8500000, note: "Budi salary, November" },
    { id: "nov-02", date: "2026-11-07", type: "income", category: "income", amount: 2400000, note: "Sari freelance design work" },
    { id: "nov-03", date: "2026-11-15", type: "income", category: "income", amount: 1100000, note: "Sari online shop sales" },
    { id: "nov-04", date: "2026-11-02", type: "expense", category: "food", amount: 650000, note: "Weekly groceries, Pasar Baru" },
    { id: "nov-05", date: "2026-11-09", type: "expense", category: "food", amount: 480000, note: "Groceries, supermarket" },
    { id: "nov-06", date: "2026-11-16", type: "expense", category: "food", amount: 520000, note: "Weekly groceries, Pasar Baru" },
    { id: "nov-07", date: "2026-11-23", type: "expense", category: "food", amount: 430000, note: "Groceries, supermarket" },
    { id: "nov-08", date: "2026-11-08", type: "expense", category: "food", amount: 180000, note: "Family lunch out" },
    { id: "nov-09", date: "2026-11-21", type: "expense", category: "food", amount: 150000, note: "Dinner out with Dimas" },
    { id: "nov-10", date: "2026-11-03", type: "expense", category: "transport", amount: 300000, note: "Petrol, motorbike and car" },
    { id: "nov-11", date: "2026-11-17", type: "expense", category: "transport", amount: 280000, note: "Petrol, motorbike and car" },
    { id: "nov-12", date: "2026-11-12", type: "expense", category: "transport", amount: 220000, note: "Ride-hailing, Sari" },
    { id: "nov-13", date: "2026-11-20", type: "expense", category: "transport", amount: 350000, note: "Car service, oil and brakes" },
    { id: "nov-14", date: "2026-11-05", type: "expense", category: "housing", amount: 1800000, note: "House rent, November" },
    { id: "nov-15", date: "2026-11-10", type: "expense", category: "utilities", amount: 420000, note: "Electricity, PLN" },
    { id: "nov-16", date: "2026-11-10", type: "expense", category: "utilities", amount: 180000, note: "Water, PDAM" },
    { id: "nov-17", date: "2026-11-12", type: "expense", category: "utilities", amount: 350000, note: "Home internet" },
    { id: "nov-18", date: "2026-11-06", type: "expense", category: "utilities", amount: 150000, note: "Mobile top-up, family" },
    { id: "nov-19", date: "2026-11-04", type: "expense", category: "schooling", amount: 600000, note: "Dimas school fee" },
    { id: "nov-20", date: "2026-11-14", type: "expense", category: "schooling", amount: 240000, note: "School books and supplies" },
    { id: "nov-21", date: "2026-11-18", type: "expense", category: "schooling", amount: 300000, note: "Maths tutor, Dimas" },
    { id: "nov-22", date: "2026-11-11", type: "expense", category: "health", amount: 180000, note: "Pharmacy, vitamins" },
    { id: "nov-23", date: "2026-11-19", type: "expense", category: "health", amount: 250000, note: "Clinic check-up, Sari" },
    { id: "nov-24", date: "2026-11-15", type: "expense", category: "leisure", amount: 200000, note: "Cinema, family" },
    { id: "nov-25", date: "2026-11-02", type: "expense", category: "leisure", amount: 120000, note: "Streaming subscriptions" },
    { id: "nov-26", date: "2026-11-22", type: "expense", category: "leisure", amount: 160000, note: "Books and toys" },
    { id: "nov-27", date: "2026-11-08", type: "expense", category: "savings", amount: 1500000, note: "Transfer to emergency fund" },
    { id: "nov-28", date: "2026-11-08", type: "expense", category: "savings", amount: 800000, note: "Transfer to holiday fund" }
  ]
};

// Bills and reminders. paid is the November starting state; the
// user can toggle it and the dashboard updates. due is YYYY-MM-DD.
// "Today" for overdue highlighting is 29 November 2026.
export const BILLS = {
  "2026-09": [
    { id: "sep-b1", name: "House rent", amount: 1800000, due: "2026-09-05", paid: true },
    { id: "sep-b2", name: "Dimas school fee", amount: 600000, due: "2026-09-04", paid: true },
    { id: "sep-b3", name: "Electricity, PLN", amount: 380000, due: "2026-09-10", paid: true },
    { id: "sep-b4", name: "Water, PDAM", amount: 160000, due: "2026-09-10", paid: true },
    { id: "sep-b5", name: "Home internet", amount: 350000, due: "2026-09-12", paid: true },
    { id: "sep-b6", name: "Streaming subscriptions", amount: 120000, due: "2026-09-02", paid: true }
  ],
  "2026-10": [
    { id: "oct-b1", name: "House rent", amount: 1800000, due: "2026-10-05", paid: true },
    { id: "oct-b2", name: "Dimas school fee", amount: 600000, due: "2026-10-04", paid: true },
    { id: "oct-b3", name: "Electricity, PLN", amount: 400000, due: "2026-10-10", paid: true },
    { id: "oct-b4", name: "Water, PDAM", amount: 170000, due: "2026-10-10", paid: true },
    { id: "oct-b5", name: "Home internet", amount: 350000, due: "2026-10-12", paid: true },
    { id: "oct-b6", name: "Streaming subscriptions", amount: 120000, due: "2026-10-02", paid: true },
    { id: "oct-b7", name: "BPJS Health", amount: 250000, due: "2026-10-30", paid: true }
  ],
  "2026-11": [
    { id: "nov-b1", name: "Streaming subscriptions", amount: 120000, due: "2026-11-02", paid: true },
    { id: "nov-b2", name: "Dimas school fee", amount: 600000, due: "2026-11-04", paid: true },
    { id: "nov-b3", name: "House rent", amount: 1800000, due: "2026-11-05", paid: true },
    { id: "nov-b4", name: "Electricity, PLN", amount: 420000, due: "2026-11-10", paid: true },
    { id: "nov-b5", name: "Water, PDAM", amount: 180000, due: "2026-11-10", paid: true },
    { id: "nov-b6", name: "Home internet", amount: 350000, due: "2026-11-12", paid: true },
    { id: "nov-b7", name: "Car service", amount: 350000, due: "2026-11-20", paid: true },
    { id: "nov-b8", name: "Credit card payment", amount: 450000, due: "2026-11-27", paid: false },
    { id: "nov-b9", name: "BPJS Health", amount: 250000, due: "2026-11-30", paid: false }
  ]
};
