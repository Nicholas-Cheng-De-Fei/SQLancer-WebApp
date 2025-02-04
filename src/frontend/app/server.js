const express = require("express");
const { exec } = require("child_process");
const path = require("path");
const cors = require("cors");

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

        // Step 2: Run the Java program and stream output
        const runProcess = exec(`java -cp "${javaClassPath}" HelloWorld`);

        res.setHeader('Content-Type', 'text/plain'); // Set content type to text for streaming

        // Pipe the Java process stdout to the HTTP response in real-time
        runProcess.stdout.on("data", (data) => {
            console.log(`Java Output: ${data}`);
            res.write(data); // Send the output to the frontend as it's generated
        });

        // Capture and send Java errors
        runProcess.stderr.on("data", (data) => {
            console.error(`Java Error: ${data}`);
            res.write(data); // Send error to frontend in real-time
        });

        runProcess.on("close", (code) => {
            console.log(`Java process exited with code ${code}`);
            res.end(); // Close the response when the process finishes
        });
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
