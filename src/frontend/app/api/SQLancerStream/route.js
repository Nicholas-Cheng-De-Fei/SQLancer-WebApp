const { spawn } = require("child_process");
const { EventSource } = require("undici");
const axios = require("axios");
const path = require("path");


// Define the file path where the jar file for SQLancer is located
const SQLancerJarPath = path.resolve(process.cwd(), "../../../../target/sqlancer-2.0.0.jar");

// Spring API URLs
const streamApiUrl = "http://localhost:8080/cli/stream";
const startApiUrl = "http://localhost:8080/cli/start";

// Store the process of SQLancer
let SQLancerStream = null;

// This POST will handle the request to start or stop the streaming of data from SQLancer
export async function POST(req) {

    let response;

    const input = await req.json();

    // The resquest is to start SQLancer steam
    if (input.request && !SQLancerStream) {
        await startProcess(input.args);
        response = {stream : SQLancerStream};
    } else { // The request is to stop SQLancer stream
        await stop();
        response = {message : "Stopping Stream!"};
    }

    return Response.json(response);
}

// Start SQLancer and Spring API stream
const startProcess = async (params) => {

    try {
        const args = ["-jar", SQLancerJarPath].concat(params.split(" "));
        SQLancerStream = spawn("java", args);
        await waitForApi(startApiUrl);

        startStreamListener();

        SQLancerStream.stderr.on("data", (data) => {
            console.error(`${data}`);
        });

    } catch (error) {
        console.error("Error starting process:", error);
    }
};

// Start listening to Spring API stream
const startStreamListener = () => {
    const eventSource = new EventSource(streamApiUrl);

    eventSource.onmessage = (event) => {
        console.log(event.data);
    };

    eventSource.onerror = (error) => {
        eventSource.close(); // Close on error
        if (error) {
            console.error("Stream connection error:", error);
        }
    };
    
    return () => eventSource.close();
};

// Start listening to Spring API stream
const stopStreamListner = () => {
    SQLancerStream.kill(SQLancerStream.PID, "SIGINT");
    SQLancerStream = null;
};

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Waits for Spring APIs to start by checking every 0.5s
const waitForApi = async (startApiUrl, timeout = 10000, interval = 500) => {

    const startTime = Date.now();

    // if 10s is exceeded, timeout
    while (Date.now() - startTime < timeout) {
        try {
            // attempt to start the API
            await axios.get(startApiUrl);
            //console.log(`Spring API is ready at ${startApiUrl}`);
            return true;
        } catch (error) {
            // API is not ready, wait and try again
            await delay(interval);
        }
    }

    // if 10s is exceeded
    throw new Error(`Timeout: Spring API not ready after ${timeout / 1000}s`);
};