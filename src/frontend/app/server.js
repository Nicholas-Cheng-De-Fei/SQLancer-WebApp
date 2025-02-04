const express = require("express");
const { exec } = require("child_process");
const path = require("path");
const cors = require("cors"); // Allow frontend to communicate with backend

const app = express();
const PORT = 5000; // Change this if needed

app.use(cors()); // Enable CORS for React frontend

// Define Java paths
const javaFilePath = path.resolve(__dirname, "../../HelloWorld.java");
const javaClassPath = path.resolve(__dirname, "../../");

app.get("/run-java", (req, res) => {
    // Step 1: Compile the Java file
    exec(`javac "${javaFilePath}"`, (error, stdout, stderr) => {
        if (error) {
            return res.json({ error: `Compilation error: ${error.message}` });
        }
        if (stderr) {
            console.error(`Compilation stderr: ${stderr}`);
        }

        console.log("Compilation successful.");

        // Step 2: Run the Java program and capture output
        const runProcess = exec(`java -cp "${javaClassPath}" HelloWorld`);

        let output = "";

        runProcess.stdout.on("data", (data) => {
            output += data;
        });

        runProcess.stderr.on("data", (data) => {
            output += `Error: ${data}`;
        });

        runProcess.on("close", (code) => {
            res.json({ output: output.trim() });
        });
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});