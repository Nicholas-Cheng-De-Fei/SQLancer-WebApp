'use client'
import {Stack, Typography} from '@mui/joy';
import SQLancerCLIInput from "components/sqlancer/SQLancerCLIInput";
import SQLancerCLIOutput from "components/sqlancer/SQLancerCLIOutput";
import React, {useState} from "react";


const RunTest = () => {

    const [output, setOutput] = useState("");

    const runJava = async () => {
        try {
            const response = await fetch("http://localhost:5000/toggle-java", {
                method: "POST",
            });

            // Stream the response to capture real-time output
            const reader = response.body.getReader();
            const decoder = new TextDecoder();
            let done = false;
            let output = "";

            while (!done) {
                const { value, done: doneReading } = await reader.read();
                done = doneReading;
                output += decoder.decode(value, { stream: true });

                // Update state with the new data
                setOutput((prev) => prev + decoder.decode(value, { stream: true }));
            }
        } catch (error) {
            console.error("Error fetching Java output:", error);
            setOutput("Error running Java program.");
        }
    };

    const getOutput = (result) => {
        setOutput(result)
    }

    return (
        <Stack
            direction={"column"}
            spacing={3}
            sx={{
                justifyContent: "center",
                alignItems: "center"
            }}
        >
            <Typography
                level={"bigHeading"}
                sx={{
                    fontFamily: "display"
                }}
            >
                Run test now:
            </Typography>
            <SQLancerCLIInput onSubmit={runJava}/>
            <SQLancerCLIOutput output={output}/>
        </Stack>
    )
}

export default RunTest;