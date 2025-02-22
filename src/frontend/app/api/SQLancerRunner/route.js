const { spawn } = require("child_process");
const path = require("path");

const runsqlDirectory = path.resolve(process.cwd(), "app/api/SQLancerRunner/runsqlancer.js");

let SQLancerProcess = null // Store the executing SQLancer process

// This POST will handle the request to start or stop SQLancer
export async function POST(req) {

    let response;

    const input = await req.json();

    // The resquest is to start SQLancer
    if (input.request && !SQLancerProcess) {
        await launchSQLancer(input.args);
        response = {message : "Starting SQLancer..."};
    } else { // The request is to stop SQLancer
        await terminateSQLancer();
        response = {message : "Terminating SQLancer!"};
    }

    return Response.json(response);
}

// Function to launch SQLancer
async function launchSQLancer(args) {
    SQLancerProcess = await spawn("node", [runsqlDirectory, args]);

    // Listen to outputs
    SQLancerProcess.stdout.on("data", (data) => {
        console.log(`Output: ${data}`);
    });

    SQLancerProcess.stderr.on("data", (data) => {
        console.error(`Error Output: ${data}`);
    });
}

// Function to handle the termination of SQLancer
function terminateSQLancer() {
    SQLancerProcess.kill(SQLancerProcess.pid, "SIGINT");
    SQLancerProcess = null;
}