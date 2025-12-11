import express from "express";
import cors from "cors";
import { db } from "./dbConnection.js";

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 8080;

app.listen(PORT, () => {
  console.info(`Server is running on port ${PORT}`);
});

app.get("/", (req, res) => {
  res.json({ message: "Welcome to my root route. GET comfy!" });
});

app.get("/superheroes", async (req, res) => {
  const superheroes = await db.query(
    "SELECT name, alias, marvel_dc FROM superheroes"
  );
  res.json(superheroes.rows);
});
