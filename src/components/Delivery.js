import React from "react";
import { List, ListItem, ListItemText, Paper } from "@mui/material";

const deliveries = [
  { id: 1, name: "Order 101", status: "Pending" },
  { id: 2, name: "Order 102", status: "Delivered" },
];

const Delivery = () => (
  <div style={{ padding: "20px" }}>
    <h2>Delivery/Dispatch</h2>
    <Paper>
      <List>
        {deliveries.map(d => (
          <ListItem key={d.id}>
            <ListItemText primary={d.name} secondary={`Status: ${d.status}`} />
          </ListItem>
        ))}
      </List>
    </Paper>
  </div>
);

export default Delivery;
