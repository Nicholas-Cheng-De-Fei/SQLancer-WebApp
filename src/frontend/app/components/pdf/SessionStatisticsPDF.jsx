import TestStatistics from "components/sqlancer/outputs/TestStatistics";
import GraphStatistics from "components/sqlancer/outputs/GraphStatistics";
import React from "react";
import {Box, Divider, Stack, Typography} from "@mui/joy";

const SessionStatistics = ({ data }) => {
    return (
        <Stack
            direction={"column"}
            spacing={1}
        >
            {data.executions.length > 0
                ? <TestStatistics statistics={data.executions[data.executions.length - 1]}
                                  spacing={1}/>
                : ""}

            <Divider/>

            <Typography level={"h1"}>
                Graphs
            </Typography>

            <Box
                sx={{breakInside: "avoid"}}>
                <Typography level={"h2"}>
                    Total Query Count
                </Typography>
                <GraphStatistics parsedEntriesArray={data.executions}
                                 showOptions={false}
                                 selectedMetricDefault={"total_query_count"}
                />
            </Box>

            <Box
                sx={{breakInside: "avoid"}}>
                <Typography level={"h2"}>
                    Throughput
                </Typography>
                <GraphStatistics parsedEntriesArray={data.executions}
                                 showOptions={false}
                                 selectedMetricDefault={"throughput"}
                />
            </Box>

            <Box
                sx={{breakInside: "avoid"}}>
                <Typography level={"h2"}>
                    Success Percentage
                </Typography>
                <GraphStatistics parsedEntriesArray={data.executions}
                                 showOptions={false}
                                 selectedMetricDefault={"success_percentage"}
                />
            </Box>

            <Box
                sx={{breakInside: "avoid"}}>
                <Typography level={"h2"}>
                    Databases per Second
                </Typography>
                <GraphStatistics parsedEntriesArray={data.executions}
                                 showOptions={false}
                                 selectedMetricDefault={"dbs"}
                />
            </Box>

            <Box
                sx={{breakInside: "avoid"}}>
                <Typography level={"h2"}>
                    Thread Shut Down Count
                </Typography>
                <GraphStatistics parsedEntriesArray={data.executions}
                                 showOptions={false}
                                 selectedMetricDefault={"thread_shut_down_count"}
                                 sx = {{pageBreakAfter: "always"}}
                />
            </Box>

        </Stack>
    )
}

export default SessionStatistics;