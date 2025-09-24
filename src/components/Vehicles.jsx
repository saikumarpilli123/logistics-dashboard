import React, { useEffect, useState } from "react";
import { Table, TableBody, TableCell, TableHead, TableRow, Button, Paper, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import "../index.css";
const Vehicles = () => {
  const navigate = useNavigate();
  const [vehicles, setVehicles] = useState([]);
  const [drivers, setDrivers] = useState([]);

  const fetchData = () => {
    const driversRes = [
      { id: 1, name: "Ramesh Kumar" },
      { id: 2, name: "Sita Devi" },
      { id: 3, name: "Amit Sharma" },
      { id: 4, name: "Pooja Singh" },
    ];
    const vehiclesRes = [
      { id: 1, number: "DL1AB1234", driverId: 1, lat: 28.6139, lng: 77.209, status: "Active" },
      { id: 2, number: "DL2XY5678", driverId: 2, lat: 28.620, lng: 77.215, status: "Active" },
      { id: 3, number: "MH12CD4321", driverId: 3, lat: 28.625, lng: 77.220, status: "Inactive" },
      { id: 4, number: "KA05EF9876", driverId: 4, lat: 28.630, lng: 77.225, status: "Active" },
    ];

    setDrivers(driversRes);
    setVehicles(vehiclesRes);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleTrack = (vehicle) => {
    navigate(`/track/${vehicle.id}`);
  };

  return (
    <div style={{ padding: "20px" }}>
      <Typography variant="h4" gutterBottom>Vehicles & Drivers</Typography>

      <Paper>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Vehicle Number</TableCell>
              <TableCell>Driver Name</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {vehicles.map((v) => {
              const driver = drivers.find(d => d.id === v.driverId);
              return (
                <TableRow key={v.id} className="row ">
                  <TableCell>{v.number}</TableCell>
                  <TableCell>{driver?.name || "N/A"}</TableCell>
                  <TableCell>{v.status}</TableCell>
                  <TableCell>
                    <Button
                      variant="contained"
                      color="primary"
                      onClick={() => handleTrack(v)}
                      disabled={v.status !== "Active"}
                    >
                      Track Live
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </Paper>
    </div>
  );
};

export default Vehicles;
