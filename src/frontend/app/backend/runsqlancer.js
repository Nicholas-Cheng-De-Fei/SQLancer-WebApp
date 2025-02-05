const { spawn } = require("child_process");
const path = require("path");

let javaProcess = null;
const input = process.argv[2];

// Define Java file paths
const javaFilePath = path.resolve(__dirname, "HelloWorld.java");

// Start the Java process
console.log("Starting SQLancer");
javaProcess = spawn("java", [`${javaFilePath}`, input]);

// Stream Java output to frontend
javaProcess.stdout.on("data", (data) => {
    process.stdout.write(data); // Send output back to the main APIe
});

javaProcess.stderr.on("data", (data) => {
    process.stdout.write(`Error: ${data}`);
});

javaProcess.on("close", (code) => {
    process.stdout.write(`Process has terminated`);
});