require("dotenv").config();
const express = require("express");
const app = express();

const logger = require("./middlewares/logger");
app.use(logger);
app.use(express.json());

const employeesRoutes = require("./routes/employeeRoutes");
const authRoutes = require("./routes/authRoutes");

app.use("/employees", employeesRoutes);
app.use("/auth", authRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server Running: http://localhost:${PORT}`);
});

const userRoutes = require("./routes/userRoutes");
app.use("/users", userRoutes);