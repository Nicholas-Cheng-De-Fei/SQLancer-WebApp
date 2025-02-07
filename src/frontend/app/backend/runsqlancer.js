const { spawn } = require("child_process");
const path = require("path");
const axios = require("axios");
const EventSource = require('eventsource'); // Correct import for Node.js

let sqlancerProcess = null;

// Define Java file paths
const sqlancerPath = path.resolve(__dirname, "../../../../target/sqlancer-2.0.0.jar");

// Spring API URLs
const streamApiUrl = "http://localhost:8080/cli/stream";
const startApiUrl = "http://localhost:8080/cli/start";
const stopApiUrl = "http://localhost:8080/cli/stop";

// Start listening to WebFlux Sink Stream
const startStreamListener = () => {
    console.log("Connecting to Spring API Stream...");

    const eventSource = new EventSource(streamApiUrl);

    eventSource.onmessage = (event) => {
        console.log("Received data from stream:", event.data);
    };

    eventSource.onerror = (error) => {
        console.error("Stream connection error:", error);
        eventSource.close(); // Close on error
    };

    eventSource.onopen = () => {
        console.log("Connected to WebFlux Sink stream.");
    };
};

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Start SQLancer and WebFlux stream
const startProcess = async () => {
    try {
        console.log("Starting SQLancer...");

        sqlancerProcess = spawn("java", ["-jar", sqlancerPath, "--num-threads", "4", "sqlite3", "--oracle", "NoREC"]);

        console.log("Waiting 3 seconds after starting SQLancer...");
        await delay(3000);  // ⏳ Wait for 3 seconds

        // Start the WebFlux logging service
        await axios.get(startApiUrl);
        console.log("Logging started.");

        // Start streaming data
        startStreamListener();

        sqlancerProcess.stdout.on("data", (data) => {
            console.log(`SQLancer Output: ${data}`);
        });

        sqlancerProcess.stderr.on("data", (data) => {
            console.error(`SQLancer Error: ${data}`);
        });

        sqlancerProcess.on("close", async (code) => {
            console.log(`SQLancer has terminated with code ${code}`);
            try {
                await axios.get(stopApiUrl);
                console.log("Logging stopped.");
            } catch (error) {
                console.error("Error stopping logging:", error);
            }
        });

    } catch (error) {
        console.error("Error starting process:", error);
    }
};

// Run SQLancer and start stream
startProcess();