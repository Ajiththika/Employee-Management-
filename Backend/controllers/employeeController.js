import pool from "../models/employeeModel.js";

// GET ALL
export const getAllEmployees = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM employees");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET BY ID
export const getEmployeeById = async (req, res) => {
  const { id } = req.params;

  try {
    const [rows] = await pool.query("SELECT * FROM employees WHERE id = ?", [id]);
    const employee = rows[0];

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.json(employee);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// CREATE
export const createEmployee = async (req, res) => {
  const { name, course, roll_no } = req.body;

  if (!name || !course || !roll_no) {
    return res.status(400).json({ message: "All fields required" });
  }

  try {
    const [result] = await pool.query(
      "INSERT INTO employees (name, course, roll_no) VALUES (?, ?, ?)",
      [name, course, roll_no]
    );
    res.status(201).json({ id: result.insertId, name, course, roll_no });
  } catch (err) {
    if (err.code === "ER_DUP_ENTRY") {
      return res.status(400).json({ message: "Roll number already exists" });
    }
    res.status(500).json({ message: err.message });
  }
};

// PUT
export const updateEmployee = async (req, res) => {
  const { id } = req.params;
  const { name, course, roll_no } = req.body;

  if (!name || !course || !roll_no) {
    return res.status(400).json({ message: "All fields required" });
  }

  try {
    const [result] = await pool.query(
      "UPDATE employees SET name = ?, course = ?, roll_no = ? WHERE id = ?",
      [name, course, roll_no, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.json({ id, name, course, roll_no });
  } catch (err) {
    if (err.code === "ER_DUP_ENTRY") {
      return res.status(400).json({ message: "Roll number already exists" });
    }
    res.status(500).json({ message: err.message });
  }
};

// PATCH
export const patchEmployee = async (req, res) => {
  const { id } = req.params;
  const updates = req.body;

  if (Object.keys(updates).length === 0) {
    return res.status(400).json({ message: "No fields provided to update" });
  }

  const fields = [];
  const values = [];

  for (const [key, value] of Object.entries(updates)) {
    fields.push(`${key} = ?`);
    values.push(value);
  }

  values.push(id);

  try {
    const [result] = await pool.query(
      `UPDATE employees SET ${fields.join(", ")} WHERE id = ?`,
      values
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Employee not found" });
    }

    const [updatedRows] = await pool.query("SELECT * FROM employees WHERE id = ?", [id]);
    res.json(updatedRows[0]);
  } catch (err) {
    if (err.code === "ER_DUP_ENTRY") {
      return res.status(400).json({ message: "Roll number already exists" });
    }
    res.status(500).json({ message: err.message });
  }
};

// DELETE
export const deleteEmployee = async (req, res) => {
  const { id } = req.params;

  try {
    const [result] = await pool.query("DELETE FROM employees WHERE id = ?", [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.json({ message: "Employee deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
