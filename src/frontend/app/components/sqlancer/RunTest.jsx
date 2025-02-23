'use client'
<<<<<<< HEAD
import {Box, Divider, Stack, Typography} from '@mui/joy';
import {useState, useEffect} from "react";
import TestStatistics from "@/app/components/sqlancer/outputs/TestStatistics";
=======

import SQLancerCLIInput from "components/sqlancer/SQLancerCLIInput";
import SQLancerCLIOutput from "components/sqlancer/SQLancerCLIOutput";
import {useState, useEffect} from "react";
import {Box, Divider, Stack, Typography} from '@mui/joy';
import TestStatistics from "components/sqlancer/TestStatistics";
>>>>>>> fac52312c63c2f250ef8deb05e75e46c9e1479c5
import SQLancerInput from "components/sqlancer/inputs/SQLancerInput";
import SQLancerCLIOutput from "@/app/components/sqlancer/outputs/SQLancerCLIOutput";

const RunTest = () => {
    const [output, setOutput] = useState("");
    const [latestOutput, setLatestOutput] = useState("");
    const [isRunning, setIsRunning] = useState(false);
    const [commandOptions, setCommandOptions] = useState({
        dbms: "",
        globalOptions: {},
        dbmsOptions: {}
    })
<<<<<<< HEAD

=======
>>>>>>> fac52312c63c2f250ef8deb05e75e46c9e1479c5
    useEffect(() => {
        // Only if we are running SQLancer then we will start the stream
        if (isRunning) {
            // Attach to the API
            const eventSource = new EventSource("/api/SQLancerRunner");
            
            // For any output
            eventSource.onmessage = (output) => {
                const result = JSON.parse(output.data);
                setOutput(prev => prev + "\n"  + result.result);
                setLatestOutput(result.result);
            };

            // For any errors that occure
            eventSource.onerror = (output) => {
                eventSource.close(); // Close on error
                if (output.data){
                    const error = JSON.parse(output.data);
                    setOutput(prev => prev + "\n"  + error.result);
                }
            };

            return () => eventSource.close();
        }
    }, [isRunning]);
    
    const toggleSQLancer = async() => {
        
        let request;

        // Give a request to stop SQLancer
        if (isRunning) {
            request = {request : false};
        } else { // Give a request to start SQLancer
            request = {request : true, args : (calculateCommand(commandOptions)).join(" ")};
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


            <SQLancerCLIInput onSubmit={toggleSQLancer}/>
            <SQLancerInput setDbmsInMain={setDbms}
                           changeGlobalOptions={changeGlobalOptions}
                           changeDbmsOptions={changeDbmsOptions}
                           runJava={toggleSQLancer}
                           commandOptions={commandOptions}
            />
            <Divider/>
            {/*<SQLancerCLIInput onSubmit={runJava}/>*/}
            <TestStatistics log={latestOutput}/>
            <SQLancerCLIOutput output={output}/>
        </Stack>
    )
}

export default RunTest;