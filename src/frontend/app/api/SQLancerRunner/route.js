import { response } from "express";

const { spawn } = require("child_process");
const { EventSource } = require("undici");
const axios = require("axios");
const path = require("path");

const runsqlDirectory = path.resolve(process.cwd(), "app/backend/runsqlancer.js");

// Define the file path where the jar file for SQLancer is located
const SQLancerJarPath = path.resolve(process.cwd(), "../../target/sqlancer-2.0.0.jar");

// Spring API URLs
const streamApiUrl = "http://localhost:8080/cli/stream";
const startApiUrl = "http://localhost:8080/cli/start";

let eventSource = null;

let SQLancerProcess = null // Store the executing SQLancer process

// This POST will handle the request to start or stop SQLancer
export async function POST(req) {

    let response;

    const input = await req.json();

    // The resquest is to start SQLancer
    if (input.request && !SQLancerProcess) {
        launchSQLancer(input.args);
        response = {message : "Starting SQLancer with arguments: " + input.args};
    } else { // The request is to stop SQLancer
        terminateSQLancer();
        response = {message : "Terminating SQLancer!"};
    }

    return Response.json(response);
}

// This GET will stream the output to the frontend
export async function GET() {

    if (SQLancerProcess) {
        // Ensure the stream is responding
        await waitForApi(startApiUrl);
        await startStreamListener();

        // Stream listener / writter
        const responseStream = new TransformStream();
        const writer = responseStream.writable.getWriter();
        const encoder = new TextEncoder();

        const headers = {
            'Content-Type': 'text/event-stream',
            'Cache-Control': 'no-cache, no-transform',
            'Connection': 'keep-alive',
        };

        eventSource.onmessage = (event) => {
            const jsonData = JSON.stringify({result: event.data});
            const result = `data: ${jsonData}\n\n`;
            writer.write(encoder.encode(result));
        };

        eventSource.onerror = (error) => {
            eventSource.close(); // Close on error
            writer.close(); // Close the writter
            if (error) {
                console.error("Stream connection error:", error);
            }
        };

        return new Response(responseStream.readable, {
            headers
        });
    } else {
        const response = {result : "SQLancer is not running"};
        return Response.json(response);
    }
}
  
// Function to launch SQLancer
async function launchSQLancer(args) {

    // Format the parameters to pass into SQLancer
    const parameters = ["-jar", SQLancerJarPath].concat(args.split(" "));
    SQLancerProcess = spawn("java", parameters);
}

// Function to handle the termination of SQLancer
async function terminateSQLancer() {
    // Ensure there is a process to kill
    if (SQLancerProcess) {
        eventSource.close();
        SQLancerProcess.kill(SQLancerProcess.PID, "SIGINT");
    }
    SQLancerProcess = null;
}

// Waits for Spring APIs to start by checking every 0.5s
async function waitForApi (startApiUrl, timeout = 10000, interval = 500) {

    const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

    const startTime = Date.now();

    // Give Spring 10 seconds to response
    while (Date.now() - startTime < timeout) {
        try {
            // Attempt to start the API
            await axios.get(startApiUrl);
            return true;
        } catch (error) {
            // API is not ready, wait and try again
            await delay(interval);
        }
    }

    // 10 Seconds has been exceeded
    throw new Error(`Timeout: Spring API not ready after ${timeout / 1000}s`);
};

// Add a listener to Spring API stream
async function startStreamListener () {
    // Attach the listener to spring
    eventSource = new EventSource(streamApiUrl);
};