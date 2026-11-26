
const express = require("express");

const app = express();

const PORT = 3000;

// Set EJS as template engine
app.set("view engine", "ejs");

// Middleware to read form data
app.use(express.urlencoded({ extended: true }));

// Sample users data
let users = [
    { name: "Rahul", email: "rahul@gmail.com" },
    { name: "Priya", email: "priya@gmail.com" }
];

// Route 1: GET Home
app.get("/", (req, res) => {
    res.render("home");
});

// Route 2: GET About
app.get("/about", (req, res) => {
    res.render("about");
});

// Route 3: GET Contact
app.get("/contact", (req, res) => {
    res.render("contact");
});

// Route 4: POST Contact
app.post("/contact", (req, res) => {

    const name = req.body.name;

    res.render("contact", {
        message: "Thank you " + name + "! Your message was submitted."
    });

});

// Route 5: GET Users
app.get("/users", (req, res) => {
    res.render("users", { users: users });
});

// Route 6: POST Users
app.post("/users", (req, res) => {

    const newUser = {
        name: req.body.name,
        email: req.body.email
    };

    users.push(newUser);

    res.render("users", { users: users });

});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
