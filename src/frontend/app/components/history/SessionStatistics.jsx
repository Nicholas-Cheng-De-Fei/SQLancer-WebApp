import TestStatistics from "components/sqlancer/outputs/TestStatistics";
import GraphStatistics from "components/sqlancer/outputs/GraphStatistics";
import React from "react";
import {Box} from "@mui/joy";

const SessionStatistics = ({ data }) => {
    return (
        <Box>
            {data.executions.length > 0
                ? <TestStatistics statistics={data.executions[data.executions.length - 1]}/>
                : ""}
            <GraphStatistics parsedEntriesArray={data.executions}/>
        </Box>
    )
}

export default SessionStatistics;