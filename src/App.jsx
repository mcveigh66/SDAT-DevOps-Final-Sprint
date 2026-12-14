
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

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/arrivals" element={<Arrivals />} />
          <Route path="/departures" element={<Departures />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/airports" element={<Airports />} />
          <Route path="/airlines" element={<Airlines />} />
          <Route path="/aircraft" element={<Aircraft />} />
          <Route path="/gates" element={<Gates />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;

