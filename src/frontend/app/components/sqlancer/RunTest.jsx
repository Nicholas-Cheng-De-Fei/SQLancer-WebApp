'use client'
import { Box, Divider, Stack, Typography } from '@mui/joy';
import React, { useEffect, useState } from "react";
import TestStatistics from "@/app/components/sqlancer/outputs/TestStatistics";
import SQLancerInput from "components/sqlancer/inputs/SQLancerInput";
import SQLancerCLIOutput from "@/app/components/sqlancer/outputs/SQLancerCLIOutput";
import GraphStatistics from "@/app/components/sqlancer/outputs/GraphStatistics";

const RunTest = () => {
    const [output, setOutput] = useState("");
    const [latestOutput, setLatestOutput] = useState("");
    const [commandOptions, setCommandOptions] = useState({
        dbms: "",
        globalOptions: {},
        dbmsOptions: {}
    })

    const runJava = async () => {
        try {
            const response = await fetch(`http://localhost:5002/toggle-sqlancer`, {
                method: "POST",
                headers: {
                    'Content-Type': 'text/plain'
                },
                body: (calculateCommand(commandOptions)).join(" ")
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

    const setDbms = (dbms) => {
        setCommandOptions({ dbms: dbms, globalOptions: {}, dbmsOptions: {} });
    };

    const changeGlobalOptions = (name, value) => {
        setCommandOptions((prevOptions) => ({
            ...prevOptions,
            globalOptions: Object.fromEntries(
                Object.entries({ ...prevOptions.globalOptions, [name]: value })
                    .filter(([_, v]) => v !== "") // Remove key if value is empty
            )
        }));
    };

    const changeDbmsOptions = (name, value) => {
        setCommandOptions((prevOptions) => ({
            ...prevOptions,
            dbmsOptions: Object.fromEntries(
                Object.entries({ ...prevOptions.dbmsOptions, [name]: value })
                    .filter(([_, v]) => v !== "") // Remove key if value is empty
            )
        }));
    };


    const calculateCommand = (commandOptions) => {
        const { dbms, globalOptions, dbmsOptions } = commandOptions;

        if (!dbms) {
            return [];
        }

        const globalOptionsArray = Object.entries(globalOptions)
            .map(([key, value]) => [`--${key}`, value])
            .flat()

        const dbmsOptionsArray = Object.entries(dbmsOptions)
            .map(([key, value]) => [`--${key}`, value])
            .flat()

        return [...globalOptionsArray, dbms, ...dbmsOptionsArray];
    }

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

            <SQLancerInput setDbmsInMain={setDbms}
                changeGlobalOptions={changeGlobalOptions}
                changeDbmsOptions={changeDbmsOptions}
                runJava={runJava}
                commandOptions={commandOptions}
            />
            <Divider />
            {/*<SQLancerCLIInput onSubmit={runJava}/>*/}
            <TestStatistics log={latestOutput} />
            <Box sx={{ width: "70vw" }}>
                <GraphStatistics data={latestOutput} />
            </Box>
            <SQLancerCLIOutput output={output} />
        </Stack>
    )
}

export default RunTest;