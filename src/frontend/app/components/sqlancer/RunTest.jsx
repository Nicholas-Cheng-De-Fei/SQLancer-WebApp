'use client'
import {Box, Divider, Stack, Typography} from '@mui/joy';
import {useState, useEffect} from "react";
import TestStatistics from "components/sqlancer/TestStatistics";
import SQLancerInput from "components/sqlancer/inputs/SQLancerInput";
import SQLancerCLIOutput from "components/sqlancer/SQLancerCLIOutput";

const RunTest = () => {
    const [output, setOutput] = useState("");
    const [latestOutput, setLatestOutput] = useState("");
    const [isRunning, setIsRunning] = useState(false);
    const [commandOptions, setCommandOptions] = useState({
        dbms: "",
        globalOptions: {},
        dbmsOptions: {}
    })

    const toggleSQLancer = async() => {
        
        let request;

        // Give a request to stop SQLancer
        if (isRunning) {
            request = {request : false};
        } else { // Give a request to start SQLancer
            request = {request : true, args : (calculateCommand(commandOptions)).join(" ")};
        }

        setIsRunning(!isRunning);

        const response = await fetch('/api/SQLancerRunner', {
            method: "POST",
            body: JSON.stringify(request)
        })

        response.json()
        .then((data) => setOutput(data.message));

        // // Stream the response to capture real-time output
        // const reader = response.body.getReader();
        // const decoder = new TextDecoder();
        // let done = false;

        // while (!done) {
        //     const { value, done: doneReading } = await reader.read();
        //     done = doneReading;

        //     setOutput((prev) => {
        //         const latestAddition = decoder.decode(value, { stream: true });
        //         setLatestOutput(latestAddition); // Store only the latest addition
        //         return prev + latestAddition;  // Append to full output
        //     });
        // }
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
                           runJava={toggleSQLancer}
                           commandOptions={commandOptions}
            />
            <Divider/>
            <TestStatistics log={latestOutput}/>
            <SQLancerCLIOutput output={output}/>
        </Stack>
    )
}

export default RunTest;