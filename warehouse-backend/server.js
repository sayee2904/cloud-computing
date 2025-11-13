import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import inventoryRoutes from "./routes/inventory.routes.js";
import supplierRoutes from "./routes/suppliers.routes.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

connectDB();

// Routes
app.use("/api/inventory", inventoryRoutes);
app.use("/api/suppliers", supplierRoutes);

// Default route
app.get("/", (req, res) => {
  res.send("✅ Warehouse Backend Running on AWS!");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
