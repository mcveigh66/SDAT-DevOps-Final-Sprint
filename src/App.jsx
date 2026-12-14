
import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Arrivals from "./pages/Arrivals";
import Departures from "./pages/Departures";
import Admin from "./pages/Admin";
import Airports from "./pages/Airports";
import Airlines from "./pages/Airlines";
import Aircraft from "./pages/Aircraft";
import Gates from "./pages/Gates";
import Flights from "./pages/Flights";

import "./App.css";

function App() {
  const [flights, setFlights] = useState([
    {
      id: 1,
      flightNumber: "AC123",
      airline: "Air Canada",
      aircraft: "Boeing 737-800",
      departure: "St. John's (YYT)",
      arrival: "Toronto (YYZ)",
      time: "10:30",
      gate: "A1",
      status: "On Time",
    },
    {
      id: 2,
      flightNumber: "WS456",
      airline: "WestJet",
      aircraft: "Boeing 737-800",
      departure: "Toronto (YYZ)",
      arrival: "St. John's (YYT)",
      time: "11:45",
      gate: "A2",
      status: "Delayed",
    },
    {
      id: 3,
      flightNumber: "PD789",
      airline: "Porter Airlines",
      aircraft: "Embraer E195-E2",
      departure: "St. John's (YYT)",
      arrival: "Ottawa (YOW)",
      time: "12:15",
      gate: "B1",
      status: "Boarding",
    },
  ]);

  return (
    <BrowserRouter>
      <Navbar />

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />

          <Route
            path="/arrivals"
            element={<Arrivals flights={flights} />}
          />

          <Route
            path="/departures"
            element={<Departures flights={flights} />}
          />

          <Route path="/admin" element={<Admin />} />
          <Route path="/airports" element={<Airports />} />
          <Route path="/airlines" element={<Airlines />} />
          <Route path="/aircraft" element={<Aircraft />} />
          <Route path="/gates" element={<Gates />} />

          <Route
            path="/flights"
            element={
              <Flights
                flights={flights}
                setFlights={setFlights}
              />
            }
          />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
