'use client'
import * as React from 'react';
import {Stack, Typography} from '@mui/joy';
import SQLancerCLIInput from "components/sqlancer/SQLancerCLIInput";
import SQLancerCLIOutput from "components/sqlancer/SQLancerCLIOutput";
import {useState} from "react";


const RunTest = () => {

    const [output, setOutput] = useState("");

    const runJava = async () => {
        try {
            const response = await fetch("http://localhost:5000/run-java");
            const data = await response.json();
            setOutput(data.output);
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