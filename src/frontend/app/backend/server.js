const express = require("express");
const { spawn } = require("child_process");
const path = require("path");
const cors = require("cors");
//const { stopStreamListener } = require("./runsqlancer");

const app = express();
const PORT = 5002; // Port for Express server, can change if needed

app.use(cors()); // Enable CORS to allow backend to communicate with frontend
app.use(express.json()); // Enable JSON parsing
app.use(express.text()); // Add text body parser middleware

let SQLancerProcess = null;
let isRunning = false;

app.post("/toggle-sqlancer", async (request, result) => {
  // Terminate process if it is already running
  if (isRunning) {
    isRunning = false;
    SQLancerProcess.kill(SQLancerProcess.PID);
    //stopStreamListener(); - NIC I WANT TO ADD THE LINE HERE OR SMTH
    return;
  } else {
    // Start the process
    const args = request.body || "--help"; // Default to help if empty
    SQLancerProcess = spawn("node", ["app/backend/runsqlancer.js", args]);

    isRunning = true;

    // Stream Java output to frontend
    SQLancerProcess.stdout.on("data", (data) => {
      result.write(data); // Send data to frontend in real-time
    });

    // Stream Java output to frontend
    SQLancerProcess.stderr.on("data", (data) => {
      console.log(`SQLancer: ${data}`);
    });

    // If the process finishes execution
    SQLancerProcess.on("exit", () => {
      result.write("SQLancer has terminated\n");
      isRunning = false;
    });
  }
});

app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});
