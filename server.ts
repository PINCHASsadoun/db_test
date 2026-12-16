import "dotenv/config";
import express from "express";
import { Pool } from "pg";

const app = express();
const port = Number(process.env.PORT) || 3000;
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

app.use(express.json());

app.get("/api/courses", async (req, res) => {
  const result = await pool.query("SELECT * FROM courses ORDER BY id");
  res.send(result.rows);
});

app.get("/api/courses/:id", async (req, res) => {
  const result = await pool.query("SELECT * FROM courses WHERE id = $1", [
    Number(req.params.id),
  ]);
  if (result.rows.length === 0) {
    return res.status(404).send("the course with the given id was not found");
  }
  res.send(result.rows[0]);
});

app.post("/api/courses", async (req, res) => {
  const result = await pool.query(
    "INSERT INTO courses (name) VALUES ($1) RETURNING *",
    [req.body.name],
  );
  res.send(result.rows[0]);
});

app.delete("/api/courses/:id", async (req, res) => {
  const result = await pool.query(
    "DELETE FROM courses WHERE id = $1 RETURNING *",
    [Number(req.params.id)],
  );
  if (result.rows.length === 0) {
    return res.status(404).send("the course with the given id was not found");
  }
  res.send(result.rows[0]);
});

app.patch("/api/courses/:id", async (req, res) => {
  if (!req.body.name) return res.status(400).send("bad request");
  const result = await pool.query(
    "UPDATE courses SET name = $1 WHERE id = $2 RETURNING *",
    [req.body.name, Number(req.params.id)],
  );
  if (result.rows.length === 0) {
    return res.status(404).send("the course with the given id was not found");
  }
  res.send(result.rows[0]);
});

app.listen(port, () => console.log(`Listening on port ${port}...`));
