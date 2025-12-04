const express = require("express");
const cors = require("cors");
require("dotenv").config();
const mongoose = require("mongoose");
const resumeRoute = require("./routes/resume");
const projectsRoute = require("./routes/projects");
const contactRoute = require("./routes/contact");
const DBConnection = require("./db/DBConnection");
const app = express();
app.use(
    cors({
        origin: "http://localhost:5173",
        credentials: true,
    })
);
app.use(express.json());
app.get("/", (req, res) => res.send("Hello World!"));
app.use("/api/resume", resumeRoute);
app.use("/api/projects", projectsRoute);
app.use("/api/contact", contactRoute);
const PORT = process.env.PORT || 5000;
const connetion = DBConnection();
connetion.then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
});
