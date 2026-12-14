
import FlightTable from "../components/FlightTable";

function Arrivals({ flights }) {
  const arrivingFlights = flights.filter(
    (flight) => flight.arrival.includes("St. John's")
  );

  return (
    <div>
      <h1 className="page-title">Arriving Flights</h1>

      <p className="page-description">
        View flights arriving at St. John's International Airport.
      </p>

      <FlightTable flights={arrivingFlights} />
    </div>
  );
}

export default Arrivals;
