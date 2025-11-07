import React, { useEffect, useState } from "react";

type Transaction = {
  id: number;
  amount: number;
  description: string;
  category: string;
  date: string; // dd/MM/yyyy or yyyy-MM-dd
};

function formatDate(dateStr: string) {
  if (!dateStr) return "";
  if (/^\d{2}\/\d{2}\/\d{4}$/.test(dateStr)) return dateStr;
  if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    const [year, month, day] = dateStr.split("-");
    return `${day}/${month}/${year}`;
  }
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return dateStr;
  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const year = d.getFullYear();
  return `${day}/${month}/${year}`;
}

function toInputDate(dateStr: string) {
  if (!dateStr) return "";
  if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return dateStr;
  if (/^\d{2}\/\d{2}\/\d{4}$/.test(dateStr)) {
    const [day, month, year] = dateStr.split("/");
    return `${year}-${month}-${day}`;
  }
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return "";
  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const year = d.getFullYear();
  return `${year}-${month}-${day}`;
}

const TransactionList = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [filter, setFilter] = useState("");
  const [sortBy, setSortBy] = useState<"id" | "amount" | "category" | "date">("date");
  const [sortAsc, setSortAsc] = useState(true);
  const [adding, setAdding] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editedTransaction, setEditedTransaction] = useState<Transaction | null>(null);

  // pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 5;

  const API_URL = "https://localhost:7146/api/Expenditures";

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error();
      const data = await res.json();
      setTransactions(data);
    } catch {
      alert("Failed to fetch transactions");
      //different model using package
    }
  };

  const handleAdd = () => {
    setAdding(true);
    setEditedTransaction({ id: 0, amount: 0, description: "", category: "", date: "" });
  };

  const handleEdit = (txn: Transaction) => {
    setEditingId(txn.id);
    setEditedTransaction({ ...txn });
  };

  const handleCancel = () => {
    setAdding(false);
    setEditingId(null);
    setEditedTransaction(null);
  };

  const handleInputChange = (field: keyof Transaction, value: any) => {
    if (!editedTransaction) return;
    setEditedTransaction({ ...editedTransaction, [field]: value });
  };

  function toBackendDate(dateStr: string) {
    if (!dateStr) return "";
    if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return dateStr;
    if (/^\d{2}\/\d{2}\/\d{4}$/.test(dateStr)) {
      const [day, month, year] = dateStr.split("/");
      return `${year}-${month}-${day}`;
    }
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return "";
    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const year = d.getFullYear();
    return `${year}-${month}-${day}`;
  }

  const handleSave = async () => {
    if (!editedTransaction) return;
    try {
      const toSend = { ...editedTransaction, date: toBackendDate(editedTransaction.date) };
      if (adding) {
        const res = await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(toSend),
        });
        if (!res.ok) throw new Error();
        alert("Transaction added");
      } else {
        const res = await fetch(`${API_URL}/${editedTransaction.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(toSend),
        });
        if (!res.ok) throw new Error();
        alert("Transaction updated");
      }
      fetchTransactions();
      handleCancel();
    } catch {
      alert("Failed to save transaction");
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Delete this transaction?")) return;
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error();
      alert("Transaction deleted");
      fetchTransactions();
    } catch {
      alert("Failed to delete transaction");
    }
  };

  // filter
  const filtered = transactions.filter(
    (t) =>
      t.description.toLowerCase().includes(filter.toLowerCase()) ||
      t.category.toLowerCase().includes(filter.toLowerCase()) ||
      String(t.amount).includes(filter) ||
      formatDate(t.date).includes(filter) ||
      String(t.id).includes(filter)
  );

  // sort
  const sortedTransactions = [...filtered].sort((a, b) => {
    let cmp = 0;
    if (sortBy === "id") cmp = a.id - b.id;
    else if (sortBy === "amount") cmp = a.amount - b.amount;
    else if (sortBy === "category") cmp = a.category.localeCompare(b.category);
    else if (sortBy === "date") {
      const [da, ma, ya] = formatDate(a.date).split("/");
      const [db, mb, yb] = formatDate(b.date).split("/");
      cmp = `${ya}${ma}${da}`.localeCompare(`${yb}${mb}${db}`);
    }
    return sortAsc ? cmp : -cmp;
  });

  // pagination
  const totalPages = Math.ceil(sortedTransactions.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const currentRows = sortedTransactions.slice(startIndex, startIndex + rowsPerPage);

  return (
    <div>
      <h3>Transaction List</h3>
      <input
        type="text"
        placeholder="Search transactions..."
        value={filter}
        onChange={(e) => {
          setFilter(e.target.value);
          setCurrentPage(1);
        }}
        style={{ minWidth: 220, marginBottom: 8 }}
      />
      <button onClick={handleAdd} style={{ marginBottom: 8, marginLeft: 12 }}>
        + Add Transaction
      </button>

      <div style={{ overflowX: "auto", maxWidth: "100%" }}>
        <table className="employee-table" style={{ minWidth: 700 }}>
          <thead>
            <tr>
              <th
                style={{ cursor: "pointer" }}
                onClick={() => {
                  if (sortBy === "id") setSortAsc(!sortAsc);
                  else {
                    setSortBy("id");
                    setSortAsc(true);
                  }
                }}
              >
                Id {sortBy === "id" ? (sortAsc ? "▲" : "▼") : ""}
              </th>
              <th
                style={{ cursor: "pointer" }}
                onClick={() => {
                  if (sortBy === "amount") setSortAsc(!sortAsc);
                  else {
                    setSortBy("amount");
                    setSortAsc(true);
                  }
                }}
              >
                Amount {sortBy === "amount" ? (sortAsc ? "▲" : "▼") : ""}
              </th>
              <th>Description</th>
              <th
                style={{ cursor: "pointer" }}
                onClick={() => {
                  if (sortBy === "category") setSortAsc(!sortAsc);
                  else {
                    setSortBy("category");
                    setSortAsc(true);
                  }
                }}
              >
                Category {sortBy === "category" ? (sortAsc ? "▲" : "▼") : ""}
              </th>
              <th
                style={{ cursor: "pointer" }}
                onClick={() => {
                  if (sortBy === "date") setSortAsc(!sortAsc);
                  else {
                    setSortBy("date");
                    setSortAsc(true);
                  }
                }}
              >
                Date {sortBy === "date" ? (sortAsc ? "▲" : "▼") : ""}
              </th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {adding && editedTransaction && (
              <tr>
                <td>(auto)</td>
                <td>
                  <input
                    type="number"
                    value={editedTransaction.amount}
                    onChange={(e) => handleInputChange("amount", Number(e.target.value))}
                  />
                </td>
                <td>
                  <input
                    value={editedTransaction.description}
                    onChange={(e) => handleInputChange("description", e.target.value)}
                  />
                </td>
                <td>
                  <input
                    value={editedTransaction.category}
                    onChange={(e) => handleInputChange("category", e.target.value)}
                  />
                </td>
                <td>
                  <input
                    type="date"
                    value={toInputDate(editedTransaction.date)}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (val) {
                        const [year, month, day] = val.split("-");
                        handleInputChange("date", `${day}/${month}/${year}`);
                      } else {
                        handleInputChange("date", "");
                      }
                    }}
                  />
                </td>
                <td>
                  <button onClick={handleSave}>Save</button>
                  <button onClick={handleCancel}>Cancel</button>
                </td>
              </tr>
            )}
            {currentRows.length === 0 ? (
              <tr>
                <td colSpan={6} style={{ textAlign: "center" }}>
                  No data
                </td>
              </tr>
            ) : (
              currentRows.map((txn) =>
                editingId === txn.id && editedTransaction ? (
                  <tr key={`edit-${txn.id}`}>
                    <td>{txn.id}</td>
                    <td>
                      <input
                        type="number"
                        value={editedTransaction.amount}
                        onChange={(e) => handleInputChange("amount", Number(e.target.value))}
                      />
                    </td>
                    <td>
                      <input
                        value={editedTransaction.description}
                        onChange={(e) => handleInputChange("description", e.target.value)}
                      />
                    </td>
                    <td>
                      <input
                        value={editedTransaction.category}
                        onChange={(e) => handleInputChange("category", e.target.value)}
                      />
                    </td>
                    <td>
                      <input
                        type="date"
                        value={toInputDate(editedTransaction.date)}
                        onChange={(e) => {
                          const val = e.target.value;
                          if (val) {
                            const [year, month, day] = val.split("-");
                            handleInputChange("date", `${day}/${month}/${year}`);
                          } else {
                            handleInputChange("date", "");
                          }
                        }}
                      />
                    </td>
                    <td>
                      <button onClick={handleSave}>Save</button>
                      <button onClick={handleCancel}>Cancel</button>
                    </td>
                  </tr>
                ) : (
                  <tr key={txn.id}>
                    <td>{txn.id}</td>
                    <td>{txn.amount}</td>
                    <td>{txn.description}</td>
                    <td>{txn.category}</td>
                    <td>{formatDate(txn.date)}</td>
                    <td>
                      <button onClick={() => handleEdit(txn)}>Edit</button>
                      <button onClick={() => handleDelete(txn.id)}>Delete</button>
                    </td>
                  </tr>
                )
              )
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination controls */}
      <div style={{ marginTop: 12 }}>
        <button onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))} disabled={currentPage === 1}>
          Prev
        </button>
        <span style={{ margin: "0 10px" }}>
          Page {currentPage} of {totalPages || 1}
        </span>
        <button
          onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
          disabled={currentPage === totalPages || totalPages === 0}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default TransactionList;
