// require("dotenv").config();
// const express = require("express");
// const app = express();
// const port = process.env.PORT ?? 0;

// const { Pool } = require("pg");
// const pool = new Pool({
//   connectionString: process.env.DATABASE_URL,
// });

// app.use(express.json());

// app.listen(port, () => console.log(`Listening on port ${port}...`));

// app.get("/api/courses", async (req, res) => {
//   const result = await pool.query("SELECT * FROM courses ORDER BY id");
//   res.send(result.rows);
// });

// app.get("/api/courses/:id", async (req, res) => {
//   const result = await pool.query("SELECT * FROM courses WHERE id = $1", [
//     parseInt(req.params.id),
//   ]);

//   if (result.rows.length === 0)
//     return res.status(404).send("the course with the given id was not found");

//   res.send(result.rows[0]);
// });

// app.post("/api/courses", async (req, res) => {
//   const result = await pool.query(
//     "INSERT INTO courses (name) VALUES ($1) RETURNING *",
//     [req.body.name],
//   );
//   res.send(result.rows[0]);
// });

// app.delete("/api/courses/:id", async (req, res) => {
//   const result = await pool.query(
//     "DELETE FROM courses WHERE id = $1 RETURNING *",
//     [parseInt(req.params.id)],
//   );

//   if (result.rows.length === 0)
//     return res.status(404).send("the course with the given id was not found");

//   res.send(result.rows[0]);
// });

// app.patch("/api/courses/:id", async (req, res) => {
//   if (!req.body.name) return res.status(400).send("bad request");

//   const result = await pool.query(
//     "UPDATE courses SET name = $1 WHERE id = $2 RETURNING *",
//     [req.body.name, parseInt(req.params.id)],
//   );

//   if (result.rows.length === 0)
//     return res.status(404).send("the course with the given id was not found");

//   res.send(result.rows[0]);
// });
