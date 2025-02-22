import React, { useEffect, useState } from "react";
import { Chip, Stack } from "@mui/joy";
import dynamic from "next/dynamic";

const GraphStatistics = dynamic(() =>
    import("components/sqlancer/outputs/GraphStatistics"), {
    ssr: false,
});

const TestStatistics = (log) => {

    const thresholds = {
        "throughput": {
            "success": 1000,
            "failure": 500,
        },
        "statements": {
            "success": 90,
            "failure": 70,
        }
    }

    const [statistics, setStatistics] = useState({
        date: "-",
        total_query_count: "-",
        throughput: "-",
        throughputColor: "neutral",
        dbs: "-",
        success_percentage: "-",
        success_percentageColor: "neutral",
        thread_shut_down: "-"
    })

    const parseLog = (response) => {
        const regex = /\[(.*?)\] Executed (.*?) queries \((.*?) queries\/s; (.*?)\/s dbs, successful statements: (.*?)%\). Threads shut down: (.*?)\./;
        const match = response.log.match(regex);

        if (!match) {
            return statistics;
        }

        return {
            date: new Date(match[1]),
            total_query_count: parseInt(match[2], 10),
            throughput: parseFloat(match[3]),
            throughputColor: getThroughputColor(parseInt(match[3], 10)),
            dbs: parseFloat(match[4]),
            success_percentage: parseFloat(match[5]),
            success_percentageColor: getStatementsColor(parseInt(match[5], 10)),
            thread_shut_down: parseInt(match[6], 10)
        };
    }

    const getThroughputColor = (value) => {
        return value >= thresholds.throughput.success ? "success" : value >= thresholds.throughput.failure ? "warning" : "danger"
    }

    const getStatementsColor = (value) => {
        return value >= thresholds.statements.success ? "success" : value >= thresholds.statements.failure ? "warning" : "danger"
    }

    useEffect(() => {
        setStatistics(parseLog(log))
    }, [log])

    return (
        <Stack>
            <Stack
                direction={"row"}
                alignItems={"flex-start"}
                spacing={2}
                useFlexGap
                sx={{
                    width: "70vw",
                    flexWrap: "wrap"
                }}
            >
                <Chip
                    variant="solid"
                    color="neutral"
                >
                    {statistics.total_query_count} total queries
                </Chip>
                <Chip
                    variant="solid"
                    color={statistics.throughputColor}
                >
                    {statistics.throughput} queries/second
                </Chip>
                <Chip
                    variant="solid"
                    color={statistics.success_percentageColor}
                >
                    {statistics.success_percentage}% successful statements
                </Chip>
                <Chip
                    variant="solid"
                    color="neutral"
                >
                    {statistics.dbs}/s dbs
                </Chip>
                <Chip
                    variant="solid"
                    color="neutral"
                >
                    {statistics.thread_shut_down} shut down
                </Chip>
            </Stack>
            <Stack sx={{ marginTop: "0.5vw", width: "70vw" }}>
                <GraphStatistics data={parseLog(log, null)} />
            </Stack>
        </Stack>
    )
}

export default TestStatistics;