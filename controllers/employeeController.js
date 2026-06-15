const db = require("../config/db");

// Get All Employees
const getAllEmployees = async (req, res) => {
    try {
        const [rows] = await db.query("SELECT * FROM employees");
        res.json(rows);
    } catch (err) {
        res.status(500).json({ message: "Something went wrong!" });
    }
};

// Get Employee by ID
const getEmployeeById = async (req, res) => {
    try {
        const [rows] = await db.query("SELECT * FROM employees WHERE id = ?", [req.params.id]);
        if (rows.length === 0) {
            return res.status(404).json({ message: "Employee not found!" });
        }
        res.json(rows[0]);
    } catch (err) {
        res.status(500).json({ message: "Something went wrong!" });
    }
};

// Create Employee
const createEmployee = async (req, res) => {
    try {
        const { name, dept, salary } = req.body;
        const [result] = await db.query(
            "INSERT INTO employees (name, dept, salary) VALUES (?, ?, ?)",
            [name, dept, salary]
        );
        res.status(201).json({ message: "Employee created successfully!", id: result.insertId });
    } catch (err) {
        res.status(500).json({ message: "Something went wrong!" });
    }
};

// Update Employee
const updateEmployee = async (req, res) => {
    try {
        const { name, dept, salary } = req.body;
        await db.query(
            "UPDATE employees SET name=?, dept=?, salary=? WHERE id=?",
            [name, dept, salary, req.params.id]
        );
        res.json({ message: "Employee updated successfully!" });
    } catch (err) {
        res.status(500).json({ message: "Something went wrong!" });
    }
};

// Delete Employee
const deleteEmployee = async (req, res) => {
    try {
        await db.query("DELETE FROM employees WHERE id = ?", [req.params.id]);
        res.json({ message: "Employee deleted successfully!" });
    } catch (err) {
        res.status(500).json({ message: "Something went wrong!" });
    }
};

module.exports = {
    getAllEmployees,
    getEmployeeById,
    createEmployee,
    updateEmployee,
    deleteEmployee
};