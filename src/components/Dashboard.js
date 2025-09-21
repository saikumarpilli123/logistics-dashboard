import React from "react";
import { Card, CardContent, Typography, Grid } from "@mui/material";

const Dashboard = () => (
  <div style={{ padding: "20px" }}>
    <Typography variant="h4" gutterBottom>Dashboard</Typography>
    <Grid container spacing={2}>
      {["Total Vehicles", "Active Deliveries", "Pending Stock"].map((title, i) => (
        <Grid item xs={12} sm={6} md={3} key={i}>
          <Card>
            <CardContent>
              <Typography color="textSecondary">{title}</Typography>
              <Typography variant="h5">{Math.floor(Math.random() * 100)}</Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  </div>
);

export default Dashboard;
