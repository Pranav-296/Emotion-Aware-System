const express = require("express");
const app = express();

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

app.post("/login", (req, res) => {
    const { username, password } = req.body;

    if (username === "user" && password === "1234") {
        res.redirect("/dashboard.html");
    } else {
        res.send("Invalid login");
    }
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
