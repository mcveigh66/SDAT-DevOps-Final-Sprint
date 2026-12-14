
import FlightTable from "../components/FlightTable";

function Arrivals() {
  const flights = [
    {
      id: 1,
      number: "AC123",
      airline: "Air Canada",
      aircraft: "Boeing 737",
      time: "10:30 AM",
      gate: "A1",
      status: "On Time"
    },
    {
      id: 2,
      number: "WS456",
      airline: "WestJet",
      aircraft: "Boeing 737",
      time: "11:45 AM",
      gate: "A2",
      status: "Delayed"
    }
  ];

  return (
    <div>
      <h1 className="page-title">Arriving Flights</h1>

      <p className="page-description">
        View flights arriving at the airport.
      </p>

      <FlightTable flights={flights} />
    </div>
  );
}

export default Arrivals;
