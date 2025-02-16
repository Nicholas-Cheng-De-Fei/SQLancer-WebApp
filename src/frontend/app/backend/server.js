const express = require("express");
const { spawn } = require("child_process");
const cors = require("cors");
const { detect } = require('detect-port');

const app = express();
let port = 3000; // Set a default PORT

detect(port, "http://localhost:")
  .then(availablePort => {
    if (port == availablePort) {
      console.log(`port: ${port} was not occupied`);
    } else {
      console.log(`port: ${port} was occupied, try port: ${availablePort}`);
      port = availablePort;
    }
    app.listen(port, () => {
      console.log(`API running on http://localhost:${port}`);
    });
  })
  .catch(err => {
    console.log(err);
  })

console.log(port)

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

app.get("/api/get-port", (req, res) => { // Send the port number to the frontend
  res.json({ avaiilablePort: port });
});
