const { spawn } = require("child_process");
const path = require("path");

const runsqlDirectory = path.resolve(__dirname, "runsqlancer.js");
let SQLancerProcess = null // Store the executing SQLancer process

// This POST will handle the request to start or stop SQLancer
export async function POST(req) {

    let response;

    const input = await req.json();

    // The resquest is to start SQLancer
    if (input.request && !SQLancerProcess) {
        launchSQLancer(input.args);
        response = {message : "Starting SQLancer..."};
    } else { // The request is to stop SQLancer
        terminateSQLancer();
        response = {message : "Terminating SQLancer!"};
    }
    return Response.json(response);
}

// Function to launch SQLancer
async function launchSQLancer(args) {
    SQLancerProcess = await spawn("node", [runsqlDirectory, args]);
    console.log("Process is", SQLancerProcess.exitCode);
}

// Function to handle the termination of SQLancer
function terminateSQLancer() {
    SQLancerProcess.kill(SQLancerProcess.PID, "SIGINT");
    SQLancerProcess = null;
}