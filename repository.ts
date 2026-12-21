import { Pool } from "pg";

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

export const getById = async (id: number) => {
  const result = await pool.query("SELECT * FROM courses WHERE id = $1", [id]);

  return result;
};

export const getAll = async () => {
  const result = await pool.query("SELECT * FROM courses ORDER BY id");

  return result;
};

export const newCourse = async (name: string) => {
  const result = await pool.query(
    "INSERT INTO courses (name) VALUES ($1) RETURNING *",
    [name],
  );

  return result;
};

export const deleteCourse = async (id: number) => {
  const result = await pool.query(
    "DELETE FROM courses WHERE id = $1 RETURNING *",
    [id],
  );

  return result;
};

export const updateName = async (name: string, id: number) => {
  const result = await pool.query(
    "UPDATE courses SET name = $1 WHERE id = $2 RETURNING *",
    [name, id],
  );

  return result;
};
