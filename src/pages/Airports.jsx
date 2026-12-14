
import { useState } from "react";

function Airports() {
  const [airports, setAirports] = useState([
    {
      id: 1,
      name: "St. John's International Airport",
      code: "YYT",
      city: "St. John's",
      country: "Canada",
    },
    {
      id: 2,
      name: "Toronto Pearson International Airport",
      code: "YYZ",
      city: "Toronto",
      country: "Canada",
    },
    {
      id: 3,
      name: "Vancouver International Airport",
      code: "YVR",
      city: "Vancouver",
      country: "Canada",
    },
  ]);

  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");
  const [editingId, setEditingId] = useState(null);

  function handleSubmit(event) {
    event.preventDefault();

    if (!name.trim() || !code.trim() || !city.trim() || !country.trim()) {
      alert("Please fill in all fields.");
      return;
    }

    const airportData = {
      name: name.trim(),
      code: code.trim().toUpperCase(),
      city: city.trim(),
      country: country.trim(),
    };

    if (editingId !== null) {
      setAirports(
        airports.map((airport) =>
          airport.id === editingId
            ? { ...airport, ...airportData }
            : airport
        )
      );
      setEditingId(null);
    } else {
      const newAirport = {
        id: Date.now(),
        ...airportData,
      };

      setAirports([...airports, newAirport]);
    }

    clearForm();
  }

  function handleEdit(airport) {
    setName(airport.name);
    setCode(airport.code);
    setCity(airport.city);
    setCountry(airport.country);
    setEditingId(airport.id);
  }

  function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this airport?"
    );

    if (confirmed) {
      setAirports(airports.filter((airport) => airport.id !== id));

      if (editingId === id) {
        clearForm();
      }
    }
  }

  function clearForm() {
    setName("");
    setCode("");
    setCity("");
    setCountry("");
    setEditingId(null);
  }

  return (
    <div>
      <h1 className="page-title">Manage Airports</h1>
      <p className="page-description">
        Add, view, edit and delete airports in the system.
      </p>

      <div className="dashboard-card">
        <h2>{editingId !== null ? "Edit Airport" : "Add New Airport"}</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <input
              type="text"
              placeholder="Airport Name"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />

            <input
              type="text"
              placeholder="Airport Code (e.g. YYT)"
              value={code}
              onChange={(event) => setCode(event.target.value)}
            />

            <input
              type="text"
              placeholder="City"
              value={city}
              onChange={(event) => setCity(event.target.value)}
            />

            <input
              type="text"
              placeholder="Country"
              value={country}
              onChange={(event) => setCountry(event.target.value)}
            />
          </div>

          <button type="submit">
            {editingId !== null ? "Save Changes" : "Add Airport"}
          </button>

          {editingId !== null && (
            <button type="button" onClick={clearForm}>
              Cancel
            </button>
          )}
        </form>
      </div>

      <div className="dashboard-card">
        <h2>Airport List</h2>

        <p>Total Airports: {airports.length}</p>

        <table className="flight-table">
          <thead>
            <tr>
              <th>Airport Name</th>
              <th>Code</th>
              <th>City</th>
              <th>Country</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {airports.map((airport) => (
              <tr key={airport.id}>
                <td>{airport.name}</td>
                <td>{airport.code}</td>
                <td>{airport.city}</td>
                <td>{airport.country}</td>
                <td>
                  <button onClick={() => handleEdit(airport)}>
                    Edit
                  </button>

                  <button onClick={() => handleDelete(airport.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {airports.length === 0 && (
              <tr>
                <td colSpan="5">No airports have been added yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Airports;
