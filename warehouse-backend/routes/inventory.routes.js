import express from "express";
import Inventory from "../models/inventory.model.js";

const router = express.Router();

// Get all items
router.get("/", async (req, res) => {
  try {
    const items = await Inventory.find();
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: "Error fetching inventory", error });
  }
});

// Add new item
router.post("/", async (req, res) => {
  try {
    const { name, stock, status } = req.body;
    const newItem = new Inventory({ name, stock, status });
    await newItem.save();
    res.status(201).json(newItem);
  } catch (error) {
    res.status(500).json({ message: "Error adding inventory item", error });
  }
});

export default router;
