const express = require('express');
const mysql = require("mysql2");
const app = express();


// JSON data parse karne ke liye - POST/PUT mein zaroori hai
app.use(express.json());

// Database connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",        // XAMPP mein default password blank hota hai
    database: "node_company"
});

// Connect karo
db.connect((err) => {
    if (err) {
        console.log("Database connection Issue!", err);
        return;
    }
    console.log("Database connected! ✅");
});


// Abhi database nahi hai toh array mein data rakhenge
let employees = [
    { id: 1, name: "Abhishek Sharma", dept: "Development", Salary: 50000 },
    { id: 2, name: "Rahul Sharma", dept: "Development", Salary: 55000 },
    { id: 3, name: "Vasudev Yadav", dept: "Frontend", Salary: 50000 },
    { id: 4, name: "Rohit Yadav", dept: "Designing", Salary: 25000 },
    { id: 5, name: "Priya", dept: "CS", Salary: 45000 }
];

// GET - Fetch All the Employees
app.get("/employees", (req, resp) => {
    db.query("SELECT * FROM employees", (err, results) => {
        if(err){
            return resp.status(500).json({ message: "Something went wrong in fatching employees!" });
        }
        resp.json(results);
    });
});

// Get - Fetch 1 employee by ID
app.get("/employees/:id", (req, resp) => {

    db.query("SELECT * FROM employees WHERE id = ? ",
        [req.params.id], (err, results) => {

            if(err){
                return resp.status(500).json({ message: "Something went wrong in fatching employee!" });
            }
            if(results.length === 0){
                return resp.status(404).json({ message: "Employee Not Found!" });
            }
            
            resp.json(results[0]);
    });

});

// POST - Add new employee
app.post("/employees", (req, resp) => {

    const { name, dept, salary } = req.body;

    db.query("INSERT INTO employees (name, dept, salary) VALUES (?, ?, ?)", 
        [name, dept, salary], (err, results) => {
            if (err) {
                return res.status(500).json({ message: "Something went wrong in Data INSERT!" });
            }

            resp.status(201).json({
                message: "Employee Add Successfully.",
                id: results.insertId
            });
        });

});

// PUT - Employee update
app.put("/employees/:id", (req, res) => {
    const { name, dept, salary } = req.body;
    
    db.query("UPDATE employees SET name=?, dept=?, salary=? WHERE id=?",
    [name, dept, salary, req.params.id], (err) => {
        if (err) {
            return res.status(500).json({ message: "Something went wrong In Employee updation!" });
        }
        res.json({ message: "Employee update Successfully." });
    });
});

// Delete - Delete employee by id
app.delete("/employees/:id", (req, res) => {
    db.query("DELETE FROM employees WHERE id = ?", 
    [req.params.id], (err) => {
        if (err) {
            return res.status(500).json({ message: "Something went wrong in Employee delete!" });
        }
        res.json({ message: "Employee delete Successfully." });
    });
});

// Run Server
app.listen(3000, () => {
    console.log("Server Running Success.");
});