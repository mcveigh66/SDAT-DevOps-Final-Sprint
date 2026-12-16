
import { useState } from "react";

import {
  addFlight,
  updateFlight,
  deleteFlight,
} from "../services/api";

function Flights({
  flights,
  setFlights,
  airlines,
  aircraft,
  airports,
  gates,
}) {
  const [flightNumber, setFlightNumber] = useState("");
  const [airlineId, setAirlineId] = useState("");
  const [aircraftId, setAircraftId] = useState("");
  const [departureAirportId, setDepartureAirportId] = useState("");
  const [arrivalAirportId, setArrivalAirportId] = useState("");
  const [departureDate, setDepartureDate] = useState("");
  const [time, setTime] = useState("");
  const [gateId, setGateId] = useState("");
  const [status, setStatus] = useState("On Time");
  const [editingId, setEditingId] = useState(null);

  function clearForm() {
    setFlightNumber("");
    setAirlineId("");
    setAircraftId("");
    setDepartureAirportId("");
    setArrivalAirportId("");
    setDepartureDate("");
    setTime("");
    setGateId("");
    setStatus("On Time");
    setEditingId(null);
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (
      !flightNumber.trim() ||
      !airlineId ||
      !aircraftId ||
      !departureAirportId ||
      !arrivalAirportId ||
      !departureDate ||
      !time ||
      !gateId
    ) {
      alert("Please fill in all fields.");
      return;
    }

    if (departureAirportId === arrivalAirportId) {
      alert("Departure and arrival airports must be different.");
      return;
    }

    const flightData = {
      flightNumber: flightNumber.trim().toUpperCase(),
      airline: { id: Number(airlineId) },
      aircraft: { id: Number(aircraftId) },
      departureAirport: { id: Number(departureAirportId) },
      arrivalAirport: { id: Number(arrivalAirportId) },
      gate: { id: Number(gateId) },
      departureTime: `${departureDate}T${time}:00`,
      status,
    };

    try {
      if (editingId !== null) {
        await updateFlight(editingId, flightData);
      } else {
        await addFlight(flightData);
      }

      const response = await fetch("http://localhost:8080/api/flights");

      if (!response.ok) {
        throw new Error("Could not refresh flights");
      }

      const updatedFlights = await response.json();

      const formattedFlights = updatedFlights.map((flight) => ({
        id: flight.id,
        flightNumber: flight.flightNumber,
        airline: flight.airline?.name || "",
        aircraft: flight.aircraft?.model || "",
        departure: `${flight.departureAirport?.city || ""} (${flight.departureAirport?.code || ""})`,
        arrival: `${flight.arrivalAirport?.city || ""} (${flight.arrivalAirport?.code || ""})`,
        time: flight.departureTime
          ? flight.departureTime.substring(11, 16)
          : "",
        gate: flight.gate?.gateNumber || "",
        status: flight.status,
      }));

      setFlights(formattedFlights);
      clearForm();

      alert(editingId !== null ? "Flight updated!" : "Flight added!");
    } catch (error) {
      console.error(error);
      alert("Something went wrong. Could not save the flight.");
    }
  }

  function handleEdit(flight) {
    setFlightNumber(flight.flightNumber);
    setAirlineId(String(flight.airlineId || ""));
    setAircraftId(String(flight.aircraftId || ""));
    setDepartureAirportId(String(flight.departureAirportId || ""));
    setArrivalAirportId(String(flight.arrivalAirportId || ""));
    setDepartureDate(flight.departureDate || "");
    setTime(flight.time);
    setGateId(String(flight.gateId || ""));
    setStatus(flight.status);
    setEditingId(flight.id);
  }

  async function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this flight?"
    );

    if (!confirmed) {
      return;
    }

    try {
      await deleteFlight(id);

      setFlights((currentFlights) =>
        currentFlights.filter((flight) => flight.id !== id)
      );

      if (editingId === id) {
        clearForm();
      }

      alert("Flight deleted!");
    } catch (error) {
      console.error(error);
      alert("Could not delete flight.");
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

            <select
              value={airlineId}
              onChange={(event) => setAirlineId(event.target.value)}
            >
              <option value="">Select Airline</option>
              {airlines.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>

            <select
              value={aircraftId}
              onChange={(event) => setAircraftId(event.target.value)}
            >
              <option value="">Select Aircraft</option>
              {aircraft.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.model} ({item.registration || "No registration"})
                </option>
              ))}
            </select>

            <select
              value={departureAirportId}
              onChange={(event) => setDepartureAirportId(event.target.value)}
            >
              <option value="">Select Departure Airport</option>
              {airports.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.city} ({item.code})
                </option>
              ))}
            </select>

            <select
              value={arrivalAirportId}
              onChange={(event) => setArrivalAirportId(event.target.value)}
            >
              <option value="">Select Arrival Airport</option>
              {airports.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.city} ({item.code})
                </option>
              ))}
            </select>

            <input
              type="date"
              value={departureDate}
              onChange={(event) => setDepartureDate(event.target.value)}
            />

            <input
              type="time"
              value={time}
              onChange={(event) => setTime(event.target.value)}
            />

            <select
              value={gateId}
              onChange={(event) => setGateId(event.target.value)}
            >
              <option value="">Select Gate</option>
              {gates.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.gateNumber} - {item.terminal}
                </option>
              ))}
            </select>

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
