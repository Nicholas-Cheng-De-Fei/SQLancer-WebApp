const express = require("express");
const { exec } = require("child_process");
const path = require("path");
const cors = require("cors");

const app = express();
const PORT = 5000; // Change this if needed

app.use(cors()); // Enable CORS for React frontend

let javaProcess = null;
let isRunning = false;

// Define Java file paths
const javaFilePath = path.resolve(__dirname, "../../target/sqlancer-2.0.0.jar");

app.post("/toggle-java", async (req, res) => {
    if (isRunning) {
        console.log("Terminating Java process...");
        if (javaProcess) {
            javaProcess.kill("SIGKILL"); // Forcefully terminate the process
        }
        javaProcess = null;
        isRunning = false;
        return res.json({ message: "Java process stopped." });
    }

    // Start the Java process
    console.log("Starting Java process...");
    javaProcess = exec(`java -jar "${javaFilePath}" sqlite3`);

    isRunning = true;
    res.setHeader("Content-Type", "text/plain");

    // Stream Java output to frontend
    javaProcess.stdout.on("data", (data) => {
        console.log(`Java Output: ${data}`);
        res.write(data); // Send data to frontend in real-time
    });

    javaProcess.stderr.on("data", (data) => {
        console.error(`Java Error: ${data}`);
        res.write(data);
    });

    javaProcess.on("close", (code) => {
        console.log(`Java process exited with code ${code}`);
        isRunning = false;
        res.end(); // End response when process stops
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
