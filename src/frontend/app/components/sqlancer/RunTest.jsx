'use client'

import SQLancerCLIInput from "components/sqlancer/SQLancerCLIInput";
import SQLancerCLIOutput from "components/sqlancer/SQLancerCLIOutput";
import {useState, useEffect} from "react";
import {Box, Divider, Stack, Typography} from '@mui/joy';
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
                           runJava={runJava}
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