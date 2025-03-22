'use client'
import {useEffect, useState} from "react";
import {Box, Divider, Stack, Typography} from '@mui/joy';
import TestStatisticsFromLog from "@/app/components/sqlancer/outputs/TestStatisticsFromLog";
import SQLancerInput from "components/sqlancer/inputs/SQLancerInput";
import SQLancerCLIOutput from "@/app/components/sqlancer/outputs/SQLancerCLIOutput";
import RealTimeBugReport from "@/app/components/sqlancer/outputs/RealTimeBugReport";
import {useTestOptions} from "@/app/contexts/testOptionsContext";

const RunTest = () => {

    const [output, setOutput] = useState("");
    const [latestOutput, setLatestOutput] = useState("");
    const [filename, setFilename] = useState("");
    const [isRunning, setIsRunning] = useState(false);
    const { commandOptions, setCommandOptions, resetOptions } = useTestOptions();


    useEffect(() => {
        // Only if we are running SQLancer then we will start the stream
        if (isRunning) {

            // Attach to the API
            const eventSource = new EventSource("/api/SQLancerRunner");

            // For any output
            eventSource.onmessage = (output) => {
                const result = JSON.parse(output.data);

                // Extract json filename if present
                const prefix = "Filename: ";
                if (result.result.startsWith(prefix)) {
                    setFilename(result.result.substring(prefix.length).trim());
                    return; // Prevent adding this line to CLI output
                }

                setOutput(prev => prev + "\n" + result.result);
                setLatestOutput(result.result);
            };

            // For any errors that occur
            eventSource.onerror = (output) => {
                eventSource.close(); // Close on error
                if (output.data) {
                    const error = JSON.parse(output.data);
                    setOutput(prev => prev + "\n" + error.result);
                }
            };

            return () => eventSource.close();
        }
    }, [isRunning]);

    const toggleSQLancer = async () => {

        let request;

        // Give a request to stop SQLancer
        if (isRunning) {
            request = {request: false};
        } else { // Give a request to start SQLancer
            request = {request: true, args: (calculateCommand(commandOptions)).join(" ")};
        }

        const response = await fetch('/api/SQLancerRunner', {
            method: "POST",
            body: JSON.stringify(request)
        })

        // Update the boolean flag
        setIsRunning(!isRunning);

        // Display the output to the user
        response.json()
            .then((data) => setOutput(prev => prev + "\n" + data.message));
    };

    const setDbms = (dbms) => {
        setCommandOptions((prevOptions) => ({
            ...prevOptions, // Preserve existing options
            dbms: dbms,     // Update only the dbms field
            // You can also keep the current globalOptions and dbmsOptions
        }));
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
        const {dbms, globalOptions, dbmsOptions} = commandOptions;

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
                alignItems: "flexStart",
                display: "flex"
            }}
        >
            <Box>
                <Typography
                    level={"bigHeading"}
                    sx={{
                        selfAlign: "flexStart"
                    }}
                >
                    {isRunning ? "Running test:" : "Run test now:"}
                </Typography>
            </Box>


            <SQLancerInput setDbmsInMain={setDbms}
                           changeGlobalOptions={changeGlobalOptions}
                           changeDbmsOptions={changeDbmsOptions}
                           runJava={toggleSQLancer}
                           reset0ptions={resetOptions}
                           commandOptions={commandOptions}
            />
            <Divider/>
            <TestStatisticsFromLog log={latestOutput}/>
            <RealTimeBugReport filename={filename}/>
            <SQLancerCLIOutput output={output}/>
        </Stack>
    )
}

export default RunTest;