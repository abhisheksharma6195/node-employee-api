const db = require('../config/db');

// get All Users
const getAllUsers = async (req, res) => {
    try{
        const [rows] = await db.query("SELECT id, name, email FROM users");
        res.json(rows);
    } catch (err) {
        res.status(500).json({ message: "Something Went Wrong" });
    }
};

module.exports = { getAllUsers };