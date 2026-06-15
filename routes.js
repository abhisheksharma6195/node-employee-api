const express = require('express');
const app = express();

// Route 1 - Home Page
app.get("/", (req, resp) => {
    resp.send("Hello This is Home Page & Running on express server!");
});

// Route 2 About Page
app.get("/about", (req, resp) => {
    resp.send("This is About Page");
});

// Route 3 Contact Page
app.get("/contact", (req, resp) => {
    resp.send("This is a Contact Page.");
})

app.listen(3000, () => {
    console.log("Express Server Running on http://localhost:3000 ");
});