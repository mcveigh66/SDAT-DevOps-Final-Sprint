
import { useState } from "react";

function Flights({ flights, setFlights }) {
  const [flightNumber, setFlightNumber] = useState("");
  const [airline, setAirline] = useState("");
  const [aircraft, setAircraft] = useState("");
  const [departure, setDeparture] = useState("");
  const [arrival, setArrival] = useState("");
  const [time, setTime] = useState("");
  const [gate, setGate] = useState("");
  const [status, setStatus] = useState("On Time");
  const [editingId, setEditingId] = useState(null);

  function clearForm() {
    setFlightNumber("");
    setAirline("");
    setAircraft("");
    setDeparture("");
    setArrival("");
    setTime("");
    setGate("");
    setStatus("On Time");
    setEditingId(null);
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (
      !flightNumber.trim() ||
      !airline.trim() ||
      !aircraft.trim() ||
      !departure.trim() ||
      !arrival.trim() ||
      !time ||
      !gate.trim()
    ) {
      alert("Please fill in all fields.");
      return;
    }

    if (departure.trim().toLowerCase() === arrival.trim().toLowerCase()) {
      alert("Departure and arrival airports must be different.");
      return;
    }

    const flightData = {
      flightNumber: flightNumber.trim().toUpperCase(),
      airline: airline.trim(),
      aircraft: aircraft.trim(),
      departure: departure.trim(),
      arrival: arrival.trim(),
      time,
      gate: gate.trim().toUpperCase(),
      status,
    };

    if (editingId !== null) {
      setFlights((currentFlights) =>
        currentFlights.map((flight) =>
          flight.id === editingId
            ? { ...flight, ...flightData }
            : flight
        )
      );
    } else {
      setFlights((currentFlights) => [
        ...currentFlights,
        {
          id: Date.now(),
          ...flightData,
        },
      ]);
    }

    clearForm();
  }

  function handleEdit(flight) {
    setFlightNumber(flight.flightNumber);
    setAirline(flight.airline);
    setAircraft(flight.aircraft);
    setDeparture(flight.departure);
    setArrival(flight.arrival);
    setTime(flight.time);
    setGate(flight.gate);
    setStatus(flight.status);
    setEditingId(flight.id);
  }

  function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this flight?"
    );

    if (confirmed) {
      setFlights((currentFlights) =>
        currentFlights.filter((flight) => flight.id !== id)
      );

      if (editingId === id) {
        clearForm();
      }
    }
  }

  return (
    <div>
      <h1 className="page-title">Manage Flights</h1>

      <p className="page-description">
        Add, view, edit and delete airport flights.
      </p>

      <div className="dashboard-card">
        <h2>{editingId !== null ? "Edit Flight" : "Add New Flight"}</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <input
              type="text"
              placeholder="Flight Number (e.g. AC123)"
              value={flightNumber}
              onChange={(event) => setFlightNumber(event.target.value)}
            />

            <input
              type="text"
              placeholder="Airline"
              value={airline}
              onChange={(event) => setAirline(event.target.value)}
            />

            <input
              type="text"
              placeholder="Aircraft Model"
              value={aircraft}
              onChange={(event) => setAircraft(event.target.value)}
            />

            <input
              type="text"
              placeholder="Departure Airport"
              value={departure}
              onChange={(event) => setDeparture(event.target.value)}
            />

            <input
              type="text"
              placeholder="Arrival Airport"
              value={arrival}
              onChange={(event) => setArrival(event.target.value)}
            />

            <input
              type="time"
              value={time}
              onChange={(event) => setTime(event.target.value)}
            />

            <input
              type="text"
              placeholder="Gate (e.g. A1)"
              value={gate}
              onChange={(event) => setGate(event.target.value)}
            />

            <select
              value={status}
              onChange={(event) => setStatus(event.target.value)}
            >
              <option value="On Time">On Time</option>
              <option value="Delayed">Delayed</option>
              <option value="Boarding">Boarding</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>

          <button type="submit">
            {editingId !== null ? "Save Changes" : "Add Flight"}
          </button>

          {editingId !== null && (
            <button type="button" onClick={clearForm}>
              Cancel
            </button>
          )}
        </form>
      </div>

      <div className="dashboard-card">
        <h2>Flight List</h2>

        <p>Total Flights: {flights.length}</p>

        <table className="flight-table">
          <thead>
            <tr>
              <th>Flight</th>
              <th>Airline</th>
              <th>Aircraft</th>
              <th>Departure</th>
              <th>Arrival</th>
              <th>Time</th>
              <th>Gate</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {flights.map((flight) => (
              <tr key={flight.id}>
                <td>{flight.flightNumber}</td>
                <td>{flight.airline}</td>
                <td>{flight.aircraft}</td>
                <td>{flight.departure}</td>
                <td>{flight.arrival}</td>
                <td>{flight.time}</td>
                <td>{flight.gate}</td>
                <td>{flight.status}</td>
                <td>
                  <button onClick={() => handleEdit(flight)}>
                    Edit
                  </button>

                  <button onClick={() => handleDelete(flight.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {flights.length === 0 && (
              <tr>
                <td colSpan="9">No flights have been added yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Flights;
