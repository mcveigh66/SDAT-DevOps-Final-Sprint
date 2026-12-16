
import FlightTable from "../components/FlightTable";

function Departures({ flights }) {
  const departingFlights = flights.filter(
    (flight) => flight.departure && flight.departure.trim() !== ""
  );

  return (
    <div>
      <h1 className="page-title">Departing Flights</h1>

      <p className="page-description">
        View flights leaving St. John's International Airport.
      </p>

      <FlightTable flights={departingFlights} />
    </div>
  );
}

export default Departures;
