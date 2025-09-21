import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import Vehicles from "./components/Vehicles";
import Inventory from "./components/Inventory";
import Delivery from "./components/Delivery";
import TrackVehicle from "./components/TrackVehicle"; 

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/vehicles" element={<Vehicles />} />
        <Route path="/inventory" element={<Inventory />} />
        <Route path="/delivery" element={<Delivery />} />
        <Route path="/track/:id" element={<TrackVehicle />} /> 
      </Routes>
    </Router>
  );
}

export default App;
