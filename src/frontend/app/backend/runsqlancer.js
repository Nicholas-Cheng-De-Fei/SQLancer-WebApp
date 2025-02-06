const { spawn } = require("child_process");
const path = require("path");

let sqlancerProcess = null;

// Define Java file paths
const sqlancerPath = path.resolve(__dirname, "../../../../target/sqlancer-2.0.0.jar");

// Start the process process
console.log("Starting SQLancer");
// Using a sample input to run SQLancer for now
sqlancerProcess = spawn("java", ["-jar", `${sqlancerPath}`, "--num-threads", "4", "sqlite3", "--oracle", "NoREC"]);

// Stream Java output to frontend
sqlancerProcess.stdout.on("data", (data) => {
    process.stdout.write(data); // Send output back to the main APIe
});

sqlancerProcess.stderr.on("data", (data) => {
    process.stdout.write(`Error: ${data}`);
});

sqlancerProcess.on("close", (code) => {
    process.stdout.write(`SQLancer has terminated`);
});