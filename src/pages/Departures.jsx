 
import FlightTable from "../components/FlightTable";

function Departures() {
  const flights = [
    {
      id: 1,
      number: "PD789",
      airline: "Porter Airlines",
      aircraft: "Embraer E195",
      time: "12:15 PM",
      gate: "B1",
      status: "Boarding"
    },
    {
      id: 2,
      number: "AC321",
      airline: "Air Canada",
      aircraft: "Airbus A320",
      time: "1:30 PM",
      gate: "B2",
      status: "On Time"
    }
  ];

  return (
    <div>
      <h1 className="page-title">Departing Flights</h1>

      <p className="page-description">
        View flights leaving the airport.
      </p>

      <FlightTable flights={flights} />
    </div>
  );
}

export default Departures;
