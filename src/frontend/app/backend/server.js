const express = require("express");
const { spawn } = require("child_process");
const path = require("path");
const cors = require("cors");

const app = express();
const PORT = 5000; // Port for Express server, can change if needed

app.use(cors()); // Enable CORS to allow backend to communicate with frontend
app.use(express.json()); // Enable JSON parsing

let SQLancerProcess = null;
let isRunning = false;

app.post("/toggle-sqlancer", async (request, result) => {

    if (isRunning) {
        isRunning = false;
        SQLancerProcess.kill(SQLancerProcess.PID);
        return;
    } else {
        const {input} = request.body;
        console.log(request.body);
        SQLancerProcess = spawn("node", ["app/backend/runsqlancer.js", request.body]);

        isRunning = true;

        // Stream Java output to frontend
        SQLancerProcess.stdout.on("data", (data) => {
            result.write(data); // Send data to frontend in real-time
        });

        // Stream Java output to frontend
        SQLancerProcess.stderr.on("data", (data) => {
            result.write(`Error: ${data}`);
            isRunning = false;
        });

        // If the process finishes execution
        SQLancerProcess.on("exit", () => {
            console.log("Process has terminated");
            isRunning = false;
        });
    }
});

app.listen(PORT, () => {
    console.log(`API running on http://localhost:${PORT}`);
});