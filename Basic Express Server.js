const express = require("express");
const app = express();

app.get("/", (req, res) => res.send("Home"));
app.get("/about", (req, res) => res.send("About Page"));

app.listen(1221212121221212121212, () => console.log("Server running"));
