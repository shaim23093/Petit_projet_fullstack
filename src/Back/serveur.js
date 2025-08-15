// src/Back/serveur.js
import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());

const dataPath = path.join(__dirname, "characters.json");


const readData = () => JSON.parse(fs.readFileSync(dataPath, "utf8"));
const writeData = (data) => fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));


app.get("/characters", (req, res) => {
  const characters = readData();
  res.json(characters);
});


app.post("/characters", (req, res) => {
  const characters = readData();
  const newChar = { id: Date.now(), ...req.body };
  characters.push(newChar);
  writeData(characters);
  res.status(201).json(newChar);
});


app.get("/characters/:id", (req, res) => {
  const characters = readData();
  const char = characters.find(c => c.id == req.params.id);
  if (!char) return res.status(404).json({ error: "Character not found" });
  res.json(char);
});


app.put("/characters/:id", (req, res) => {
  const characters = readData();
  const index = characters.findIndex(c => c.id == req.params.id);
  if (index === -1) return res.status(404).json({ error: "Character not found" });
  characters[index] = { ...characters[index], ...req.body };
  writeData(characters);
  res.json(characters[index]);
});


app.delete("/characters/:id", (req, res) => {
  let characters = readData();
  const index = characters.findIndex(c => c.id == req.params.id);
  if (index === -1) return res.status(404).json({ error: "Character not found" });
  const deleted = characters.splice(index, 1);
  writeData(characters);
  res.json(deleted[0]);
});

app.listen(5000, () => console.log("🚀 Backend running on http://localhost:5000"));
