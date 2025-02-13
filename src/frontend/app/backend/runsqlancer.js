const { spawn } = require("child_process");
const path = require("path");
const axios = require("axios");
const { EventSource } = require("undici");

let sqlancerProcess = null;

// Define Java file paths
const sqlancerPath = path.resolve(
  __dirname,
  "../../../../target/sqlancer-2.0.0.jar"
);

// Spring API URLs
const streamApiUrl = "http://localhost:8080/cli/stream";
const startApiUrl = "http://localhost:8080/cli/start";

// Start listening to Spring API stream
const startStreamListener = () => {
  // console.log("Connecting to Spring API Stream...");

  const eventSource = new EventSource(streamApiUrl);

  eventSource.onmessage = (event) => {
    console.log(event.data);
  };

  eventSource.onerror = (error) => {
    console.error("Stream connection error:", error);
    eventSource.close(); // Close on error
  };

  // eventSource.onopen = () => {
  //     console.log("Connected to Spring API Stream.");
  // };
};

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Start SQLancer and Spring API stream
const startProcess = async (params) => {
  try {
    console.log("Starting SQLancer...");

    const args = ["-jar", sqlancerPath].concat(params.split(" "));
  
    sqlancerProcess = spawn("java", args);
    // console.log("Starting Spring API...");
    await delay(5000); // wait for 5 seconds

    // Start the stream
    await axios.get(startApiUrl);

    // Start streaming data
    startStreamListener();

    sqlancerProcess.stderr.on("data", (data) => {
      console.error(`${data}`);
    });
  } catch (error) {
    console.error("Error starting process:", error);
  }
};

// Get parameters from command line arguments
const params = process.argv[2]; // first 2 is path then val is by char
// console.log(params);

// Run SQLancer and start stream
startProcess(params);
