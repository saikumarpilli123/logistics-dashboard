import React from "react";
import { Table, TableBody, TableCell, TableHead, TableRow, Paper } from "@mui/material";

const inventory = [
  { item: "Item A", quantity: 120, warehouse: "WH1" },
  { item: "Item B", quantity: 80, warehouse: "WH2" },
];

const Inventory = () => (
  <div style={{ padding: "20px" }}>
    <h2>Inventory</h2>
    <Paper>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Item</TableCell>
            <TableCell>Quantity</TableCell>
            <TableCell>Warehouse</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {inventory.map((row, i) => (
            <TableRow key={i}>
              <TableCell>{row.item}</TableCell>
              <TableCell>{row.quantity}</TableCell>
              <TableCell>{row.warehouse}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Paper>
  </div>
);

export default Inventory;
