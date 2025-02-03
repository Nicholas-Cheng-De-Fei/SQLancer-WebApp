'use client'
import * as React from 'react';
import {Stack, Typography} from '@mui/joy';
import SQLancerCLIInput from "components/sqlancer/SQLancerCLIInput";
import SQLancerCLIOutput from "components/sqlancer/SQLancerCLIOutput";

const RunTest = () => {
    return (
        <Stack
            direction={"column"}
            spacing={3}
            sx={{
                justifyContent: "center",
                alignItems: "center"
            }}
        >
            <Typography level={"h1"}>
                Run test now:
            </Typography>
            <SQLancerCLIInput />
            <SQLancerCLIOutput />
        </Stack>
    )
}

export default RunTest;