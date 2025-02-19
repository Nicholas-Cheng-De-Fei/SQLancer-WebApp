const express = require("express");
const { spawn } = require("child_process");
const cors = require("cors");

const app = express();
const PORT = 5002; // Port for Express server, can change if needed

app.use(cors()); // Enable CORS to allow backend to communicate with frontend
app.use(express.json()); // Enable JSON parsing
app.use(express.text()); // Add text body parser middleware

let SQLancerProcess = null;

// app.post("/toggle-sqlancer", async (request, result) => {
//   // Terminate process if it is already running
//   if (isRunning) {
//     isRunning = false;
//     SQLancerProcess.kill(SQLancerProcess.PID);
//     return;
//   } else {
//     // Start the process
//     const args = request.body || "--help"; // Default to help if empty
//     SQLancerProcess = spawn("node", ["app/backend/runsqlancer.js", args]);

//     isRunning = true;

//     // Stream Java output to frontend
//     SQLancerProcess.stdout.on("data", (data) => {
//       result.write(data); // Send data to frontend in real-time
//     });

//     // Stream Java output to frontend
//     SQLancerProcess.stderr.on("data", (data) => {
//       console.log(`SQLancer: ${data}`);
//     });

//     // If the process finishes execution
//     SQLancerProcess.on("exit", () => {
//       result.write("SQLancer has terminated\n");
//       isRunning = false;
//     });
//   }
// });

app.post("/start-SQLancer", async (request, result) => {
  // Ensure that SQLancer is not already running
  if (!SQLancerProcess) {
    const args = request.body || "--help"; // Default to help if empty
    SQLancerProcess = spawn("node", ["app/backend/runsqlancer.js", args]);
  }
  result.send("Starting SQLancer...");
});

app.get("/stop-SQLancer", async (request, result) => {
  // Ensure that SQLancer is already running
  if (SQLancerProcess) {
    SQLancerProcess.kill(SQLancerProcess.PID, "SIGINT");
  }
  result.send("SQLancer has been terminated!");
});

app.get("/stream-output", async (request, result) => {
  result.writeHead(200, {
    "Content-Type": "text/event-stream",
    "Cache-Control": "no-cache",
    "Connection": "keep-alive",
  });

  const sendData = () => {
    const data = { message: "Hello, world!" };
    console.log("Sending SSE:", data);
    result.write(`data: ${JSON.stringify(data)}\n\n`); // SSE format
  };
  
  const interval = setInterval(sendData, 1000); // Send every second

  // Close connection properly when client disconnects
  request.on("close", () => {
      clearInterval(interval);
      result.end();
      console.log("SSE connection closed");
  });

  // Send first message immediately
  sendData();
});

app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});
