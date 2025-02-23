const { spawn } = require("child_process");
const path = require("path");

const runsqlDirectory = path.resolve(process.cwd(), "app/backend/runsqlancer.js");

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

// This GET will stream the output to the frontend
export async function GET() {

    // Stream listener / writter
    const responseStream = new TransformStream();
    const writer = responseStream.writable.getWriter();
    const encoder = new TextEncoder();

    const headers = {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache, no-transform',
        'Connection': 'keep-alive',
    };

    // Handle outputs
    SQLancerProcess.stdout.on("data", (data) => {
        // Each chunk of data will be stored in a JSON format and sent to the frontend
        const jsonData = JSON.stringify({result: data.toString().trim()});
        const result = `data: ${jsonData}\n\n`;
        writer.write(encoder.encode(result));
    });

    // TODO: Need to disable TomCat warnings or any warnings from spring API
    // Handle errors
    // SQLancerProcess.stderr.on("data", (data) => {
    //     const jsonData = JSON.stringify({result: data.toString().trim()});
    //     const error = `data: ${jsonData}\n\n`;
    //     writer.write(encoder.encode(error));
    // });

    // Handle process exit
    SQLancerProcess.on("close", (code) => {
        writer.close();
    });

    SQLancerProcess.on("error", (error) => {
        writer.close();
    });

    // Return response immediately, while stream continues to stay open
    return new Response(responseStream.readable, {
        headers
    });
}
  
// Function to launch SQLancer
async function launchSQLancer(args) {
    SQLancerProcess = await spawn("node", [runsqlDirectory, args]);
}

// Function to handle the termination of SQLancer
function terminateSQLancer() {
    SQLancerProcess.kill(SQLancerProcess.PID, "SIGINT");
    SQLancerProcess = null;
}