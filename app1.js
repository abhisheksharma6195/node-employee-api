// "import" math.js
    const math = require("./math");

    // console.log(math.add(45, 5));
    // console.log(math.multiply(50, 500));

// import fileSystem
const fs = require('fs');

// write in file
    // fs.writeFileSync("test.txt", "Hello! This is the First File in the nodeJS.");
    // console.log("Files Created Successfully.");

// Read The File
    // const data = fs.readFileSync("test.txt", "utf8");
    // console.log(data);

// Append karo - purana content rehega, naya add hoga
    // fs.appendFileSync("test.txt", "\n This is Second Line");
    // console.log("Content Added Successfully");
    // const data1 = fs.readFileSync("test.txt", "utf8");
    // console.log(data1);

// Delete File
    // fs.unlinkSync("tst.txt");
    // console.log("File Deleted Successfully.");


// Practice Task
    const employees = [
        { id: 1, name: "Abhishek", dept: "Development", salary: 50000 },
        { id: 2, name: "Rahul", dept: "Design", salary: 35000 },
        { id: 3, name: "Priya", dept: "Development", salary: 45000 },
        { id: 4, name: "Amit", dept: "Marketing", salary: 30000 },
        { id: 5, name: "Neha", dept: "Development", salary: 55000 },
    ];

    // Object ko string mein convert karna hoga file mein likhne ke liye
    const data = JSON.stringify(employees, null, 2);

    // fs.writeFileSync("employees.txt", data);

    // Read employees file
    const emps = fs.readFileSync("employees.txt", "utf8");
    console.log(emps);
    console.log(...emps);