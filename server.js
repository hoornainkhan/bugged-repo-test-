const express = require("express");
const { connectDB } = require("./db");

function startServer() {
    const app = express();

    connectDB();

    app.get("/", (req, res) => {
        res.send("Hello");
    });

    app.listen(PORT, () => { // ❌ PORT not defined
        console.log("Server running");
    });
}

module.exports = { startServer };