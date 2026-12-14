
import { useState } from "react";

function Airlines() {
  const [airlines, setAirlines] = useState([
    {
      id: 1,
      name: "Air Canada",
      code: "AC",
      country: "Canada",
    },
    {
      id: 2,
      name: "WestJet",
      code: "WS",
      country: "Canada",
    },
    {
      id: 3,
      name: "Porter Airlines",
      code: "PD",
      country: "Canada",
    },
  ]);

  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [country, setCountry] = useState("");
  const [editingId, setEditingId] = useState(null);

  function clearForm() {
    setName("");
    setCode("");
    setCountry("");
    setEditingId(null);
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!name.trim() || !code.trim() || !country.trim()) {
      alert("Please fill in all fields.");
      return;
    }

    const airlineData = {
      name: name.trim(),
      code: code.trim().toUpperCase(),
      country: country.trim(),
    };

    if (editingId !== null) {
      setAirlines(
        airlines.map((airline) =>
          airline.id === editingId
            ? { ...airline, ...airlineData }
            : airline
        )
      );
    } else {
      setAirlines([
        ...airlines,
        {
          id: Date.now(),
          ...airlineData,
        },
      ]);
    }

    clearForm();
  }

  function handleEdit(airline) {
    setName(airline.name);
    setCode(airline.code);
    setCountry(airline.country);
    setEditingId(airline.id);
  }

  function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this airline?"
    );

    if (confirmed) {
      setAirlines(
        airlines.filter((airline) => airline.id !== id)
      );

      if (editingId === id) {
        clearForm();
      }
    }
  }

  return (
    <div>
      <h1 className="page-title">Manage Airlines</h1>

      <p className="page-description">
        Add, view, edit and delete airlines in the system.
      </p>

      <div className="dashboard-card">
        <h2>{editingId !== null ? "Edit Airline" : "Add New Airline"}</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <input
              type="text"
              placeholder="Airline Name"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />

            <input
              type="text"
              placeholder="Airline Code (e.g. AC)"
              value={code}
              onChange={(event) => setCode(event.target.value)}
            />

            <input
              type="text"
              placeholder="Country"
              value={country}
              onChange={(event) => setCountry(event.target.value)}
            />
          </div>

          <button type="submit">
            {editingId !== null ? "Save Changes" : "Add Airline"}
          </button>

          {editingId !== null && (
            <button type="button" onClick={clearForm}>
              Cancel
            </button>
          )}
        </form>
      </div>

      <div className="dashboard-card">
        <h2>Airline List</h2>

        <p>Total Airlines: {airlines.length}</p>

        <table className="flight-table">
          <thead>
            <tr>
              <th>Airline Name</th>
              <th>Code</th>
              <th>Country</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {airlines.map((airline) => (
              <tr key={airline.id}>
                <td>{airline.name}</td>
                <td>{airline.code}</td>
                <td>{airline.country}</td>
                <td>
                  <button onClick={() => handleEdit(airline)}>
                    Edit
                  </button>

                  <button onClick={() => handleDelete(airline.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {airlines.length === 0 && (
              <tr>
                <td colSpan="4">No airlines have been added yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Airlines;
