
import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "http://127.0.0.1:5000/api/expenses";
const categories = ["Food", "Travel", "Shopping", "Bills", "Other"];

function formatDate(date) {
  if (!date) return "";
  const parsedDate = new Date(date);
  return Number.isNaN(parsedDate.getTime()) ? date : parsedDate.toISOString().slice(0, 10);
}

async function getResponseError(response, fallback) {
  try {
    const body = await response.json();
    return body.message || fallback;
  } catch {
    return fallback;
  }
}

function App() {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");
  const [loadFailed, setLoadFailed] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadExpenses() {
      setLoading(true);
      setError("");
      setLoadFailed(false);

      try {
        const response = await fetch(API_URL, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(await getResponseError(response, "Unable to load expenses."));
        }

        const data = await response.json();
        if (!Array.isArray(data)) {
          throw new Error("The expenses API returned an invalid response.");
        }
        setExpenses(data);
      } catch (requestError) {
        if (requestError.name !== "AbortError") {
          setError(requestError.message || "Unable to load expenses.");
          setLoadFailed(true);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadExpenses();
    return () => controller.abort();
  }, [reloadKey]);

  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const noExpenseData = expenses.length === 0;
  const summaryUnavailable = noExpenseData && (loading || loadFailed);
  const categoryTotals = expenses.reduce((totals, expense) => {
    totals[expense.category] = (totals[expense.category] || 0) + expense.amount;
    return totals;
  }, {});

  async function addExpense(e) {
    e.preventDefault();
    const numericAmount = Number(amount);

    if (!title.trim() || !Number.isFinite(numericAmount) || numericAmount <= 0) {
      setError("Enter an expense name and an amount greater than zero.");
      return;
    }

    setSaving(true);
    setError("");

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          amount: numericAmount,
          category,
          date: new Date().toISOString().slice(0, 10)
        })
      });

      if (!response.ok) {
        throw new Error(await getResponseError(response, "Unable to add expense."));
      }

      const newExpense = await response.json();
      setExpenses((currentExpenses) => [newExpense, ...currentExpenses]);
      setTitle("");
      setAmount("");
    } catch (requestError) {
      setError(requestError.message || "Unable to add expense.");
    } finally {
      setSaving(false);
    }
  }

  async function deleteExpense(id) {
    setDeletingId(id);
    setError("");

    try {
      const response = await fetch(`${API_URL}/${encodeURIComponent(id)}`, {
        method: "DELETE"
      });

      if (!response.ok) {
        throw new Error(await getResponseError(response, "Unable to delete expense."));
      }

      setExpenses((currentExpenses) => currentExpenses.filter((expense) => expense._id !== id));
    } catch (requestError) {
      setError(requestError.message || "Unable to delete expense.");
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>SpendWise.</h2>
        <p className="menu-label">MENU</p>
        <div className="nav active">▦ Dashboard</div>
        <div className="nav">↔ Transactions</div>
        <div className="nav">◷ Reports</div>
        <div className="nav">⚙ Settings</div>
        <div className="sidebar-bottom">Personal Finance Manager</div>
      </aside>

      <main className="main">
        {error && (
          <div className="error-message" role="alert">
            <span>{error}</span>
            {loadFailed && <button onClick={() => setReloadKey((key) => key + 1)}>Retry</button>}
          </div>
        )}
        <header className="topbar">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome back! Here's your financial overview.</p>
          </div>
          <div className="profile">U</div>
        </header>

        <section className="stats">
          <div className="stat-card">
            <p>Total Expenses</p>
            <h2>{summaryUnavailable ? (loading ? "Loading..." : "—") : `₹${total.toLocaleString("en-IN")}`}</h2>
            <span>Across all transactions</span>
          </div>
          <div className="stat-card">
            <p>Transactions</p>
            <h2>{summaryUnavailable ? (loading ? "Loading..." : "—") : expenses.length}</h2>
            <span>Total recorded expenses</span>
          </div>
          <div className="stat-card">
            <p>Average Expense</p>
            <h2>
              {summaryUnavailable
                ? (loading ? "Loading..." : "—")
                : `₹${expenses.length ? Math.round(total / expenses.length).toLocaleString("en-IN") : 0}`}
            </h2>
            <span>Per transaction</span>
          </div>
        </section>

        <section className="category-summary panel">
          <h2>Expenses by Category</h2>
          <div className="category-totals">
            {categories.map((item) => (
              <div className="category-total" key={item}>
                <span>{item}</span>
                <strong>
                  {summaryUnavailable
                    ? (loading ? "Loading..." : "—")
                    : `₹${(categoryTotals[item] || 0).toLocaleString("en-IN")}`}
                </strong>
              </div>
            ))}
          </div>
        </section>

        <section className="content-grid">
          <div className="panel">
            <h2>Add New Expense</h2>
            <form onSubmit={addExpense}>
              <label>Expense Name</label>
              <input
                type="text"
                placeholder="e.g. Grocery shopping"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />

              <label>Amount (₹)</label>
              <input
                type="number"
                min="0.01"
                step="0.01"
                placeholder="Enter amount"
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />

              <label>Category</label>
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                {categories.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>

              <button type="submit" disabled={saving || loading || loadFailed}>
                {saving ? "Adding..." : "+ Add Expense"}
              </button>
            </form>
          </div>

          <div className="panel">
            <h2>Recent Transactions</h2>
            {loading ? (
              <p role="status">Loading expenses...</p>
            ) : loadFailed && expenses.length === 0 ? (
              <p>Expenses could not be loaded.</p>
            ) : expenses.length === 0 ? (
              <p>No expenses recorded yet.</p>
            ) : (
              <div className="transactions">
                {expenses.map((expense) => (
                  <div className="transaction" key={expense._id}>
                    <div className="transaction-info">
                      <strong>{expense.title}</strong>
                      <span>{expense.category} · {formatDate(expense.date)}</span>
                    </div>
                    <div className="transaction-action">
                      <strong>₹{expense.amount.toLocaleString("en-IN")}</strong>
                      <button
                        className="delete-btn"
                        onClick={() => deleteExpense(expense._id)}
                        disabled={deletingId !== null}
                        aria-label={`Delete ${expense.title}`}
                      >
                        {deletingId === expense._id ? "Deleting..." : "Delete"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
