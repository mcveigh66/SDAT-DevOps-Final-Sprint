
import { useState } from "react";

function Aircraft() {
  const [aircraft, setAircraft] = useState([
    {
      id: 1,
      model: "Boeing 737-800",
      registration: "C-GWSZ",
      airline: "WestJet",
      capacity: 174,
    },
    {
      id: 2,
      model: "Airbus A320",
      registration: "C-FDQV",
      airline: "Air Canada",
      capacity: 180,
    },
    {
      id: 3,
      model: "Embraer E195-E2",
      registration: "C-GKQX",
      airline: "Porter Airlines",
      capacity: 132,
    },
  ]);

  const [model, setModel] = useState("");
  const [registration, setRegistration] = useState("");
  const [airline, setAirline] = useState("");
  const [capacity, setCapacity] = useState("");
  const [editingId, setEditingId] = useState(null);

  function clearForm() {
    setModel("");
    setRegistration("");
    setAirline("");
    setCapacity("");
    setEditingId(null);
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (
      !model.trim() ||
      !registration.trim() ||
      !airline.trim() ||
      !capacity
    ) {
      alert("Please fill in all fields.");
      return;
    }

    if (Number(capacity) <= 0 || !Number.isInteger(Number(capacity))) {
      alert("Please enter a valid seating capacity.");
      return;
    }

    const aircraftData = {
      model: model.trim(),
      registration: registration.trim().toUpperCase(),
      airline: airline.trim(),
      capacity: Number(capacity),
    };

    if (editingId !== null) {
      setAircraft(
        aircraft.map((plane) =>
          plane.id === editingId
            ? { ...plane, ...aircraftData }
            : plane
        )
      );
    } else {
      setAircraft([
        ...aircraft,
        {
          id: Date.now(),
          ...aircraftData,
        },
      ]);
    }

    clearForm();
  }

  function handleEdit(plane) {
    setModel(plane.model);
    setRegistration(plane.registration);
    setAirline(plane.airline);
    setCapacity(String(plane.capacity));
    setEditingId(plane.id);
  }

  function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this aircraft?"
    );

    if (confirmed) {
      setAircraft(
        aircraft.filter((plane) => plane.id !== id)
      );

      if (editingId === id) {
        clearForm();
      }
    }
  }

  return (
    <div>
      <h1 className="page-title">Manage Aircraft</h1>

      <p className="page-description">
        Add, view, edit and delete aircraft in the system.
      </p>

      <div className="dashboard-card">
        <h2>{editingId !== null ? "Edit Aircraft" : "Add New Aircraft"}</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <input
              type="text"
              placeholder="Aircraft Model"
              value={model}
              onChange={(event) => setModel(event.target.value)}
            />

            <input
              type="text"
              placeholder="Registration Number"
              value={registration}
              onChange={(event) => setRegistration(event.target.value)}
            />

            <input
              type="text"
              placeholder="Airline"
              value={airline}
              onChange={(event) => setAirline(event.target.value)}
            />

            <input
              type="number"
              placeholder="Seating Capacity"
              min="1"
              step="1"
              value={capacity}
              onChange={(event) => setCapacity(event.target.value)}
            />
          </div>

          <button type="submit">
            {editingId !== null ? "Save Changes" : "Add Aircraft"}
          </button>

          {editingId !== null && (
            <button type="button" onClick={clearForm}>
              Cancel
            </button>
          )}
        </form>
      </div>

      <div className="dashboard-card">
        <h2>Aircraft List</h2>

        <p>Total Aircraft: {aircraft.length}</p>

        <table className="flight-table">
          <thead>
            <tr>
              <th>Model</th>
              <th>Registration</th>
              <th>Airline</th>
              <th>Capacity</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {aircraft.map((plane) => (
              <tr key={plane.id}>
                <td>{plane.model}</td>
                <td>{plane.registration}</td>
                <td>{plane.airline}</td>
                <td>{plane.capacity}</td>
                <td>
                  <button onClick={() => handleEdit(plane)}>
                    Edit
                  </button>

                  <button onClick={() => handleDelete(plane.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {aircraft.length === 0 && (
              <tr>
                <td colSpan="5">No aircraft have been added yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Aircraft;
