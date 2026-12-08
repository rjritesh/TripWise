
import React, { useState } from "react";
import { motion } from "motion/react";
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  Plus,
  Plane,
  Hotel,
  Utensils,
  Car,
  ShoppingBag,
  MoreHorizontal,
  CalendarDays,
  ArrowUpRight,
  ArrowDownRight,
  PieChart,
  Receipt,
  X,
} from "lucide-react";

const initialExpenses = [
  { id: 1, title: "Flight Tickets", category: "Transport", trip: "Paris Getaway", date: "Dec 02, 2026", amount: 420, icon: Plane },
  { id: 2, title: "Hotel Booking", category: "Accommodation", trip: "Paris Getaway", date: "Dec 03, 2026", amount: 650, icon: Hotel },
  { id: 3, title: "Restaurant Dinner", category: "Food", trip: "Paris Getaway", date: "Dec 04, 2026", amount: 85, icon: Utensils },
  { id: 4, title: "Local Transport", category: "Transport", trip: "Bali Adventure", date: "Dec 05, 2026", amount: 45, icon: Car },
  { id: 5, title: "Shopping", category: "Shopping", trip: "Paris Getaway", date: "Dec 06, 2026", amount: 120, icon: ShoppingBag },
];

const categories = [
  { name: "Accommodation", amount: 650, color: "bg-[#263D4E]", percentage: 49 },
  { name: "Transport", amount: 465, color: "bg-[#718B9B]", percentage: 35 },
  { name: "Food", amount: 85, color: "bg-[#A9BFC9]", percentage: 6 },
  { name: "Shopping", amount: 120, color: "bg-[#D6B99B]", percentage: 10 },
];

const currency = (amount) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);

const BudgetExpenses = () => {
  const [expenses, setExpenses] = useState(initialExpenses);
  const [showModal, setShowModal] = useState(false);
  const [filter, setFilter] = useState("All");
  const [budget, setBudget] = useState(3000);

  const spent = expenses.reduce((total, item) => total + item.amount, 0);
  const remaining = budget - spent;
  const percentage = Math.min((spent / budget) * 100, 100);

  const filteredExpenses =
    filter === "All"
      ? expenses
      : expenses.filter((expense) => expense.trip === filter);

  const [form, setForm] = useState({
    title: "",
    category: "Food",
    trip: "Paris Getaway",
    amount: "",
  });

  const addExpense = (e) => {
    e.preventDefault();

    if (!form.title.trim() || Number(form.amount) <= 0) return;

    const icons = {
      Food: Utensils,
      Transport: Car,
      Accommodation: Hotel,
      Shopping: ShoppingBag,
      Other: Receipt,
    };

    setExpenses((prev) => [
      {
        id: Date.now(),
        ...form,
        amount: Number(form.amount),
        date: new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "2-digit",
          year: "numeric",
        }),
        icon: icons[form.category],
      },
      ...prev,
    ]);

    setForm({
      title: "",
      category: "Food",
      trip: "Paris Getaway",
      amount: "",
    });
    setShowModal(false);
  };

  return (
    <div className="min-h-screen bg-[#F6F8F9] px-4 py-7 font-[Montserrat] text-[#263D4E] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* HEADER */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[2px] text-[#91A0A8]">
              <Wallet size={14} /> Manage your travel finances
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-[#172936] sm:text-4xl">
              Budget & Expenses
            </h1>
            <p className="mt-2 text-sm text-[#87969E]">
              Keep track of your travel spending, all in one place.
            </p>
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="flex h-12 items-center justify-center gap-2 rounded-xl bg-[#263D4E] px-5 text-xs font-bold text-white shadow-lg transition hover:bg-[#172936]"
          >
            <Plus size={17} /> Add Expense
          </button>
        </div>

        {/* BUDGET OVERVIEW */}
        <section className="mb-6 grid gap-5 lg:grid-cols-3">
          <div className="relative overflow-hidden rounded-2xl bg-[#172936] p-6 text-white lg:col-span-2 sm:p-8">
            <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#718B9B]/20 blur-3xl" />

            <div className="relative">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-white/60">Total travel budget</p>
                  <h2 className="mt-3 text-3xl font-bold">{currency(budget)}</h2>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
                  <Wallet size={23} />
                </div>
              </div>

              <div className="mt-9">
                <div className="mb-3 flex justify-between text-xs">
                  <span className="text-white/70">Budget used</span>
                  <span className="font-bold">{percentage.toFixed(0)}%</span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-white/15">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 0.8 }}
                    className="h-full rounded-full bg-white"
                  />
                </div>

                <div className="mt-4 flex justify-between text-xs">
                  <span className="text-white/65">
                    Spent: <strong className="text-white">{currency(spent)}</strong>
                  </span>
                  <span className="text-white/65">
                    Remaining: <strong className="text-white">{currency(remaining)}</strong>
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <div className="rounded-2xl border border-[#E8EDF0] bg-white p-6">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-[#87969E]">Total spent</p>
                <div className="rounded-xl bg-[#EFF4F6] p-2 text-[#718B9B]">
                  <TrendingUp size={18} />
                </div>
              </div>
              <h3 className="mt-3 text-2xl font-bold text-[#172936]">{currency(spent)}</h3>
              <p className="mt-2 text-[10px] text-[#91A0A8]">Across all your trips</p>
            </div>

            <div className="rounded-2xl border border-[#E8EDF0] bg-white p-6">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-[#87969E]">Remaining budget</p>
                <div className="rounded-xl bg-[#EFF4F6] p-2 text-[#718B9B]">
                  <Wallet size={18} />
                </div>
              </div>
              <h3 className={`mt-3 text-2xl font-bold ${remaining < 0 ? "text-red-500" : "text-[#172936]"}`}>
                {currency(remaining)}
              </h3>
              <p className="mt-2 text-[10px] text-[#91A0A8]">Available to spend</p>
            </div>
          </div>
        </section>

        {/* CATEGORY BREAKDOWN */}
        <section className="mb-6 grid gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#E8EDF0] bg-white p-6 sm:p-7">
            <div className="mb-7 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-[#172936]">Expense breakdown</h2>
                <p className="mt-1 text-xs text-[#91A0A8]">Where your money goes</p>
              </div>
              <PieChart size={20} className="text-[#718B9B]" />
            </div>

            <div className="mb-7 flex h-3 overflow-hidden rounded-full bg-[#EFF3F5]">
              {categories.map((category) => (
                <div
                  key={category.name}
                  className={`${category.color} h-full`}
                  style={{ width: `${category.percentage}%` }}
                />
              ))}
            </div>

            <div className="space-y-5">
              {categories.map((category) => (
                <div key={category.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className={`h-3 w-3 rounded-full ${category.color}`} />
                    <span className="text-xs font-semibold text-[#71818B]">{category.name}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-bold text-[#263D4E]">{currency(category.amount)}</span>
                    <span className="ml-3 text-[10px] text-[#91A0A8]">{category.percentage}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* BUDGET SETTINGS */}
          <div className="rounded-2xl border border-[#E8EDF0] bg-white p-6 sm:p-7">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-[#172936]">Budget settings</h2>
                <p className="mt-1 text-xs text-[#91A0A8]">Set your overall spending limit</p>
              </div>
              <CalendarDays size={20} className="text-[#718B9B]" />
            </div>

            <label className="text-xs font-semibold text-[#71818B]">
              Total budget (USD)
            </label>
            <div className="mt-3 flex items-center gap-3 rounded-xl border border-[#E8EDF0] bg-[#F8FAFB] px-4">
              <span className="text-lg font-bold text-[#718B9B]">$</span>
              <input
                type="number"
                min="1"
                value={budget}
                onChange={(e) => setBudget(Math.max(0, Number(e.target.value)))}
                className="h-12 w-full bg-transparent text-lg font-bold text-[#263D4E] outline-none"
              />
            </div>

            <div className="mt-6 rounded-xl bg-[#F3F6F7] p-4">
              <p className="text-xs font-semibold text-[#263D4E]">Spending overview</p>
              <div className="mt-3 flex justify-between text-xs text-[#87969E]">
                <span>Spent</span>
                <span>{currency(spent)}</span>
              </div>
              <div className="mt-2 flex justify-between text-xs text-[#87969E]">
                <span>Remaining</span>
                <span className="font-bold text-[#263D4E]">{currency(remaining)}</span>
              </div>
            </div>

            <p className="mt-4 text-[10px] leading-5 text-[#91A0A8]">
              Your budget is currently a combined limit across all trips.
            </p>
          </div>
        </section>

        {/* EXPENSE TABLE */}
        <section className="overflow-hidden rounded-2xl border border-[#E8EDF0] bg-white">
          <div className="flex flex-col justify-between gap-4 border-b border-[#EDF0F2] p-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-bold text-[#172936]">Recent expenses</h2>
              <p className="mt-1 text-xs text-[#91A0A8]">Track your latest travel spending</p>
            </div>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="h-10 rounded-lg border border-[#E8EDF0] bg-[#F8FAFB] px-3 text-xs font-semibold text-[#71818B] outline-none"
            >
              <option value="All">All trips</option>
              <option value="Paris Getaway">Paris Getaway</option>
              <option value="Bali Adventure">Bali Adventure</option>
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left">
              <thead className="bg-[#F8FAFB]">
                <tr className="text-[10px] font-bold uppercase tracking-wider text-[#91A0A8]">
                  <th className="px-6 py-4">Expense</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Trip</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4 text-right">Amount</th>
                  <th className="px-6 py-4"></th>
                </tr>
              </thead>
              <tbody>
                {filteredExpenses.map((expense) => {
                  const ExpenseIcon = expense.icon;
                  return (
                    <tr key={expense.id} className="border-t border-[#EDF0F2] transition hover:bg-[#FAFBFC]">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#EFF4F6] text-[#718B9B]">
                            <ExpenseIcon size={17} />
                          </div>
                          <span className="text-xs font-bold text-[#263D4E]">{expense.title}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-xs text-[#87969E]">{expense.category}</td>
                      <td className="px-6 py-4 text-xs text-[#87969E]">{expense.trip}</td>
                      <td className="px-6 py-4 text-xs text-[#87969E]">{expense.date}</td>
                      <td className="px-6 py-4 text-right text-sm font-bold text-[#263D4E]">
                        {currency(expense.amount)}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={() => setExpenses((prev) => prev.filter((item) => item.id !== expense.id))}
                          className="rounded-lg p-2 text-[#A0ABB2] transition hover:bg-red-50 hover:text-red-500"
                          title="Delete expense"
                        >
                          <MoreHorizontal size={18} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
                {filteredExpenses.length === 0 && (
                  <tr>
                    <td colSpan="6" className="py-12 text-center text-sm text-[#91A0A8]">
                      No expenses found for this trip.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <footer className="mt-8 border-t border-[#E6ECEF] py-6 text-center text-[10px] text-[#9AA7AE]">
          © 2026 TripWise. Travel smarter, spend wiser.
        </footer>
      </div>

      {/* ADD EXPENSE MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#172936]/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-[#172936]">Add expense</h2>
                <p className="mt-1 text-xs text-[#91A0A8]">Record a new travel expense</p>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="rounded-lg p-2 text-[#91A0A8] hover:bg-[#F2F5F6]"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={addExpense} className="space-y-4">
              <div>
                <label className="mb-2 block text-xs font-semibold text-[#71818B]">Expense name</label>
                <input
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. Flight tickets"
                  className="h-11 w-full rounded-xl border border-[#E8EDF0] px-4 text-sm outline-none focus:border-[#718B9B]"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold text-[#71818B]">Amount (USD)</label>
                <input
                  required
                  type="number"
                  min="1"
                  value={form.amount}
                  onChange={(e) => setForm({ ...form, amount: e.target.value })}
                  placeholder="Enter amount"
                  className="h-11 w-full rounded-xl border border-[#E8EDF0] px-4 text-sm outline-none focus:border-[#718B9B]"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold text-[#71818B]">Category</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="h-11 w-full rounded-xl border border-[#E8EDF0] px-4 text-sm outline-none focus:border-[#718B9B]"
                >
                  {["Food", "Transport", "Accommodation", "Shopping", "Other"].map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold text-[#71818B]">Trip</label>
                <select
                  value={form.trip}
                  onChange={(e) => setForm({ ...form, trip: e.target.value })}
                  className="h-11 w-full rounded-xl border border-[#E8EDF0] px-4 text-sm outline-none focus:border-[#718B9B]"
                >
                  <option>Paris Getaway</option>
                  <option>Bali Adventure</option>
                </select>
              </div>

              <div className="flex gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="h-11 flex-1 rounded-xl border border-[#E8EDF0] text-xs font-bold text-[#71818B]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-11 flex-1 rounded-xl bg-[#263D4E] text-xs font-bold text-white transition hover:bg-[#172936]"
                >
                  Save expense
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default BudgetExpenses;
