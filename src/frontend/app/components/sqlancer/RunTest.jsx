'use client'
import {Box, Stack, Typography} from '@mui/joy';
import SQLancerCLIInput from "components/sqlancer/SQLancerCLIInput";
import SQLancerCLIOutput from "components/sqlancer/SQLancerCLIOutput";
import {useState, useEffect} from "react";
import TestStatistics from "components/sqlancer/TestStatistics";

const RunTest = () => {
    const [output, setOutput] = useState("");
    const [latestOutput, setLatestOutput] = useState("");
    const [port, setPort] = useState(null); // Store the port number server.js is using

    useEffect(() => {
        const fetchPort = async () => {
          const response = await fetch('/api/get-port');
          console.log(response)
          const data = await response.json();
          setPort(data.avaiilablePort);
        };
    
        fetchPort();
    }, []);

    console.log("Port: ", port);

    const runJava = async (args) => {
        try {
            const response = await fetch(`http://localhost:${port}/toggle-sqlancer`, {
                method: "POST",
                headers: {
                    'Content-Type': 'text/plain'
                },
                body: args
            });

            // Stream the response to capture real-time output
            const reader = response.body.getReader();
            const decoder = new TextDecoder();
            let done = false;

            while (!done) {
                const { value, done: doneReading } = await reader.read();
                done = doneReading;

                // Update state with new ouput from the process
                // setOutput((prev) => prev + decoder.decode(value, { stream: true }));

                setOutput((prev) => {
                    const latestAddition = decoder.decode(value, { stream: true });
                    setLatestOutput(latestAddition); // Store only the latest addition
                    return prev + latestAddition;  // Append to full output
                });
            }
        } catch (error) {
            console.error("An error has occured: ", error);
        }
    };

    return (
        <Stack
            direction={"column"}
            spacing={3}
            sx={{
                justifyContent: "center",
                alignItems: "center",
            }}
        >
            <Box
                sx={{
                    width: "70vw"
                }}
            >
                <Typography
                    level={"bigHeading"}
                    sx={{
                        selfAlign: "flexStart"
                    }}
                >
                    Run test now
                </Typography>
            </Box>

            <SQLancerCLIInput onSubmit={runJava}/>
            <TestStatistics log={latestOutput}/>
            <SQLancerCLIOutput output={output}/>
        </Stack>
    )
}

export default RunTest;