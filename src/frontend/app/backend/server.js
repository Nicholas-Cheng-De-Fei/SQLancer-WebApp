const express = require("express");
const { spawn } = require("child_process");
const cors = require("cors");
const { detect } = require('detect-port');
require('dotenv').config();

const app = express();
let port = process.env.REACT_APP_BACKEND_API_PORT;

// Dynamically set the port
detect(port, "http://localhost:")
  .then(availablePort => {
    if (port == availablePort) {
      console.log(`port: ${port} was not occupied`);
    } else {
      console.log(`port: ${port} was occupied, try port: ${availablePort}`);
      port = availablePort;
      process.env.REACT_APP_BACKEND_API_PORT = port;
    }
    app.listen(port, () => {
      console.log(`API running on http://localhost:${port}`);
    });
  })
  .catch(err => {
    console.log(err);
  })

app.use(cors()); // Enable CORS to allow backend to communicate with frontend
app.use(express.json()); // Enable JSON parsing
app.use(express.text()); // Add text body parser middleware

let SQLancerProcess = null;

app.post("/start-SQLancer", async (request, result) => {
  // Ensure that SQLancer is not already running
  if (!SQLancerProcess) {
    const args = request.body || "--help"; // Default to help if empty
    SQLancerProcess = spawn("node", ["app/backend/runsqlancer.js", args]);
  }
  result.write("Starting SQLancer...")
  result.end();
});

app.get("/stop-SQLancer", async (request, result) => {
  // Ensure that SQLancer is already running
  if (SQLancerProcess) {
    SQLancerProcess.kill(SQLancerProcess.PID);
    SQLancerProcess = null;
    result.write("SQLancer has been terminated!");
    result.end();
  }
});

app.get("/stream-output", async (request, result) => {
  result.writeHead(200, {
    "Content-Type": "text/event-stream",
    "Cache-Control": "no-cache",
    "Connection": "keep-alive",
  });

  // Listen for stdout data from SQLancerProcess and send it to the frontend
  SQLancerProcess.stdout.on("data", (data) => {
    const message = {message: data.toString().trim()}; // Convert Buffer to string
    result.write(`data: ${JSON.stringify(message)}\n\n`)}
  );

  // Close connection properly when client disconnects
  request.on("close", () => {
      result.end();
      console.log("SSE connection closed");
  });
});
