
import { useState } from "react";

function Gates() {
  const [gates, setGates] = useState([
    {
      id: 1,
      gateNumber: "A1",
      terminal: "Terminal 1",
      airport: "St. John's International Airport",
      status: "Available",
    },
    {
      id: 2,
      gateNumber: "A2",
      terminal: "Terminal 1",
      airport: "St. John's International Airport",
      status: "Occupied",
    },
    {
      id: 3,
      gateNumber: "B1",
      terminal: "Terminal 2",
      airport: "Toronto Pearson International Airport",
      status: "Available",
    },
  ]);

  const [gateNumber, setGateNumber] = useState("");
  const [terminal, setTerminal] = useState("");
  const [airport, setAirport] = useState("");
  const [status, setStatus] = useState("Available");
  const [editingId, setEditingId] = useState(null);

  function clearForm() {
    setGateNumber("");
    setTerminal("");
    setAirport("");
    setStatus("Available");
    setEditingId(null);
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (
      !gateNumber.trim() ||
      !terminal.trim() ||
      !airport.trim()
    ) {
      alert("Please fill in all fields.");
      return;
    }

    const gateData = {
      gateNumber: gateNumber.trim().toUpperCase(),
      terminal: terminal.trim(),
      airport: airport.trim(),
      status,
    };

    if (editingId !== null) {
      setGates(
        gates.map((gate) =>
          gate.id === editingId
            ? { ...gate, ...gateData }
            : gate
        )
      );
    } else {
      setGates([
        ...gates,
        {
          id: Date.now(),
          ...gateData,
        },
      ]);
    }

    clearForm();
  }

  function handleEdit(gate) {
    setGateNumber(gate.gateNumber);
    setTerminal(gate.terminal);
    setAirport(gate.airport);
    setStatus(gate.status);
    setEditingId(gate.id);
  }

  function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this gate?"
    );

    if (confirmed) {
      setGates(gates.filter((gate) => gate.id !== id));

      if (editingId === id) {
        clearForm();
      }
    }
  }

  return (
    <div>
      <h1 className="page-title">Manage Gates</h1>

      <p className="page-description">
        Add, view, edit and delete airport gates.
      </p>

      <div className="dashboard-card">
        <h2>{editingId !== null ? "Edit Gate" : "Add New Gate"}</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <input
              type="text"
              placeholder="Gate Number (e.g. A1)"
              value={gateNumber}
              onChange={(event) => setGateNumber(event.target.value)}
            />

            <input
              type="text"
              placeholder="Terminal"
              value={terminal}
              onChange={(event) => setTerminal(event.target.value)}
            />

            <input
              type="text"
              placeholder="Airport Name"
              value={airport}
              onChange={(event) => setAirport(event.target.value)}
            />

            <select
              value={status}
              onChange={(event) => setStatus(event.target.value)}
            >
              <option value="Available">Available</option>
              <option value="Occupied">Occupied</option>
            </select>
          </div>

          <button type="submit">
            {editingId !== null ? "Save Changes" : "Add Gate"}
          </button>

          {editingId !== null && (
            <button type="button" onClick={clearForm}>
              Cancel
            </button>
          )}
        </form>
      </div>

      <div className="dashboard-card">
        <h2>Gate List</h2>

        <p>Total Gates: {gates.length}</p>

        <table className="flight-table">
          <thead>
            <tr>
              <th>Gate</th>
              <th>Terminal</th>
              <th>Airport</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {gates.map((gate) => (
              <tr key={gate.id}>
                <td>{gate.gateNumber}</td>
                <td>{gate.terminal}</td>
                <td>{gate.airport}</td>
                <td>{gate.status}</td>
                <td>
                  <button onClick={() => handleEdit(gate)}>
                    Edit
                  </button>

                  <button onClick={() => handleDelete(gate.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {gates.length === 0 && (
              <tr>
                <td colSpan="5">No gates have been added yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Gates;
