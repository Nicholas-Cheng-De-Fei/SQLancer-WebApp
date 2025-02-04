'use client'
import * as React from 'react';
import {Stack, Typography} from '@mui/joy';
import SQLancerCLIInput from "components/sqlancer/SQLancerCLIInput";
import SQLancerCLIOutput from "components/sqlancer/SQLancerCLIOutput";
import {useState} from "react";


const RunTest = () => {

    const [output, setOutput] = useState("");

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
            <SQLancerCLIInput onSubmit={getOutput}/>
            <SQLancerCLIOutput output={output}/>
        </Stack>
    )
}

export default RunTest;