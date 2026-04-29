import express from "express";
import cors from "cors";
import connectDB from "./database/databaseConnection.ts";
import addProduct from './routes/productRoutes.ts';

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

connectDB();

app.get("/", (req, res) => {
  res.status(200).json({ message: "Hello From Node" });
});

app.listen(port, () => {
  console.log(`Server is running at ${port}`);
});

app.use('/api', addProduct);