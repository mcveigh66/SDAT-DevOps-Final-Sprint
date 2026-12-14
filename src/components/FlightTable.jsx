
function FlightTable({ flights }) {
  return (
    <table className="flight-table">
      <thead>
        <tr>
          <th>Flight</th>
          <th>Airline</th>
          <th>Aircraft</th>
          <th>From</th>
          <th>To</th>
          <th>Time</th>
          <th>Gate</th>
          <th>Status</th>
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
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default FlightTable;
