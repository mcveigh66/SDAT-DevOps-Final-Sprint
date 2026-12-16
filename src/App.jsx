import { useState, useEffect } from "react";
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

import {
  getFlights,
  getAirlines,
  getAircraft,
  getAirports,
  getGates,
} from "./services/api";

import "./App.css";

function App() {
  const [flights, setFlights] = useState([]);
  const [airlines, setAirlines] = useState([]);
  const [aircraft, setAircraft] = useState([]);
  const [airports, setAirports] = useState([]);
  const [gates, setGates] = useState([]);

  useEffect(() => {
    async function loadData() {
      try {
        const [
          flightData,
          airlineData,
          aircraftData,
          airportData,
          gateData,
        ] = await Promise.all([
          getFlights(),
          getAirlines(),
          getAircraft(),
          getAirports(),
          getGates(),
        ]);

        const formattedFlights = flightData.map((flight) => ({
          id: flight.id,
          flightNumber: flight.flightNumber,
          airline: flight.airline?.name || "",
          airlineId: flight.airline?.id || "",
          aircraft: flight.aircraft?.model || "",
          aircraftId: flight.aircraft?.id || "",
          departure: `${flight.departureAirport?.city || ""} (${flight.departureAirport?.code || ""})`,
          departureAirportId: flight.departureAirport?.id || "",
          arrival: `${flight.arrivalAirport?.city || ""} (${flight.arrivalAirport?.code || ""})`,
          arrivalAirportId: flight.arrivalAirport?.id || "",
          departureDate: flight.departureTime
            ? flight.departureTime.substring(0, 10)
            : "",
          time: flight.departureTime
            ? flight.departureTime.substring(11, 16)
            : "",
          gate: flight.gate?.gateNumber || "",
          gateId: flight.gate?.id || "",
          status: flight.status,
        }));

        setFlights(formattedFlights);
        setAirlines(airlineData);
        setAircraft(aircraftData);
        setAirports(airportData);
        setGates(gateData);
      } catch (error) {
        console.error("Failed to load airport data:", error);
      }
    }

    loadData();
  }, []);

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
                airlines={airlines}
                aircraft={aircraft}
                airports={airports}
                gates={gates}
              />
            }
          />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
