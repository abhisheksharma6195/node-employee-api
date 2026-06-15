// PHP mein: echo "Hello World";
// Node.js mein:
// console.log("Hello World!");

// Variables
    let name = "Rahul";
    let age = 25;

    // console.log(name);
    // console.log(age);

// Functions
    function greet(name){
        return "Hello " + name;
    }

    // console.log(greet("Rahul"));


    const greett = (name) => {
        return "Hello " + name;
    }

    // console.log(greett("Abhishek Sharma"));

    // short form
    const greets = (name) => "Hello " + name;

    // console.log(greets("Abhi"));


// Arrays & Objects

    // JS Array:
    const fruits = ['Apple', 'Banana', 'Orange', 'Kiwi'];
    // console.log(fruits[0]);
    // console.log(fruits);
    // console.log(fruits.length);

    // JS Objects:
    const user = {
        name: "Rahul",
        age: 28,
        city: "Jaipur"
    }
    // console.log(user);
    // console.log(user.name);
    // console.log(user.age);
    // console.log(user.city);

// 4. If/Else

    const ages = 17;
    if(ages >= 18){
        // console.log("Adult");
    }else{
        // console.log("Minor");
    }

// 🏋️ Practice Task
    const myprofile = {
        name: "Abhishek Sharma",
        Designation: "Development Manager",
        Age: 28,
        City: "Jaipur"
    };

    const showProfile = (profile) => {
        // console.log("Name: " + profile.name);
        // console.log("Designation: " + profile.Designation);
        // console.log("Age: " + profile.Age);
        // console.log("City: " + profile.City);
        // console.log(profile);
    }

    showProfile(myprofile);


// Yeh employee list hai tumhari company ki
    const employees = [
    { id: 1, name: "Abhishek", dept: "Development", salary: 50000 },
    { id: 2, name: "Rahul", dept: "Design", salary: 35000 },
    { id: 3, name: "Priya", dept: "Development", salary: 45000 },
    { id: 4, name: "Amit", dept: "Marketing", salary: 30000 },
    { id: 5, name: "Neha", dept: "Development", salary: 55000 },
    ];

    // Task 1: Sirf Development department ke employees filter karo
        const emps = employees.filter((emp) => emp.dept === "Design");
        console.log(emps);

    // Task 2: Sabki salary mein 10% increment karo (map use karo)
        // const doubled = employees.map((perc) => perc.salary * (1 + 10/100));
        // console.log(doubled);
        const doubled = employees.map((empl) => {
            return { ...empl, IncrementSalary: parseFloat((empl.salary * 1.10).toFixed(2)) };
        });
        console.log(doubled);
    // Task 3: ID 3 wala employee dhundo (find use karo)
        const emp = employees.find((e) => e.id === 5);
        console.log(emp);