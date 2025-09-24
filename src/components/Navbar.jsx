import React from "react";
import { AppBar, Toolbar, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";

const Navbar = () => (
  <AppBar position="static">
    <Toolbar className="bg-fuchsia-600">
      <Typography variant="h6" style={{ flexGrow: 1 }}>
        Logistics Dashboard
      </Typography>
      <Button color="inherit" component={Link} to="/">Dashboard</Button>
      <Button color="inherit" component={Link} to="/vehicles">Vehicles</Button>
      <Button color="inherit" component={Link} to="/inventory">Inventory</Button>
      <Button color="inherit" component={Link} to="/delivery">Delivery</Button>
    </Toolbar>
  </AppBar>
);

export default Navbar;
