'use client'
import {Box, Stack, Typography} from '@mui/joy';
import SQLancerCLIInput from "components/sqlancer/SQLancerCLIInput";
import SQLancerCLIOutput from "components/sqlancer/SQLancerCLIOutput";
import {useState, useEffect} from "react";
import TestStatistics from "components/sqlancer/TestStatistics";

const RunTest = () => {
    const [output, setOutput] = useState("");
    const [latestOutput, setLatestOutput] = useState("");
    const [isRunning, setIsRunning] = useState(false);

    // const runJava = async (args) => {
    //     try {
    //         const response = await fetch(`http://localhost:5002/toggle-sqlancer`, {
    //             method: "POST",
    //             headers: {
    //                 'Content-Type': 'text/plain'
    //             },
    //             body: args
    //         });

    //         // Stream the response to capture real-time output
    //         const reader = response.body.getReader();
    //         const decoder = new TextDecoder();
    //         let done = false;

    //         while (!done) {
    //             const { value, done: doneReading } = await reader.read();
    //             done = doneReading;

    //             // Update state with new ouput from the process
    //             // setOutput((prev) => prev + decoder.decode(value, { stream: true }));

    //             setOutput((prev) => {
    //                 const latestAddition = decoder.decode(value, { stream: true });
    //                 setLatestOutput(latestAddition); // Store only the latest addition
    //                 return prev + latestAddition;  // Append to full output
    //             });
    //         }
    //     } catch (error) {
    //         console.error("An error has occured: ", error);
    //     }
    // };

    useEffect(() => {
        if (isRunning) {
            const eventSource = new EventSource("http://localhost:5002/stream-output");
            
            eventSource.onmessage = (event) => {
                const data = JSON.parse(event.data);
                setLatestOutput(data.message); // Store only the latest addition
                console.log(data.message);
                setOutput(prev => prev + "\n" + data.message);
            };

            eventSource.onerror = (error) => {
                console.error("Stream connection error:", error);
                eventSource.close(); // Close on error
            };

            return () => eventSource.close();
        }
    }, [isRunning]);

    const toggleSQLancer = async (args) => {
        let response;
        if (!isRunning) { // Ensure that we do not run another instance of SQLancer if it is already running
            response = await fetch(`http://localhost:5002/start-SQLancer`,
                {
                    method: "POST",
                    headers: {
                    'Content-Type': 'text/plain'
                    },
                    body: args
                }
            );
            setOutput(prev => prev + "\n" + "Starting SQLancer...");
        } else {
            response = await fetch(`http://localhost:5002/stop-SQLancer`,
                {
                    method: "GET",
                }
            );
            setOutput(prev => prev + "\n" + "Terminating SQLancer");
        }
        setIsRunning(!isRunning);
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

            <SQLancerCLIInput onSubmit={toggleSQLancer}/>
            <TestStatistics log={latestOutput}/>
            <SQLancerCLIOutput output={output}/>
        </Stack>
    )
}

export default RunTest;