import React, { useEffect, useState } from "react";
import { Card, Chip, Divider, Stack, Typography } from "@mui/joy";
import GraphStatistics from "@/app/components/sqlancer/outputs/GraphStatistics";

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
        totalThroughput: "-",
        averageThroughput: "-",
        averageThroughputColor: "neutral",
        dbs: "-",
        successfulStatements: "-",
        successfulStatementsColor: "neutral",
        threadsShutDown: "-"
    })

    const parseLog = (response) => {
        const regex = /\[(.*?)\] Executed (.*?) queries \((.*?) queries\/s; (.*?)\/s dbs, successful statements: (.*?)%\). Threads shut down: (.*?)\./;
        const match = response.log.match(regex);

        if (!match) {
            return {
                date: "-",
                totalThroughput: "-",
                averageThroughput: "-",
                averageThroughputColor: "neutral",
                dbs: "-",
                successfulStatements: "-",
                successfulStatementsColor: "neutral",
                threadsShutDown: "-"
            };
        }

        return {
            date: new Date(match[1]),
            totalThroughput: parseInt(match[2], 10),
            averageThroughput: parseFloat(match[3]),
            averageThroughputColor: getThroughputColor(parseInt(match[3], 10)),
            dbs: parseFloat(match[4]),
            successfulStatements: parseFloat(match[5]),
            successfulStatementsColor: getStatementsColor(parseInt(match[5], 10)),
            threadsShutDown: parseInt(match[6], 10)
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
                    {statistics.totalThroughput} total queries
                </Chip>
                <Chip
                    variant="solid"
                    color={statistics.averageThroughputColor}
                >
                    {statistics.averageThroughput} queries/second
                </Chip>
                <Chip
                    variant="solid"
                    color={statistics.successfulStatementsColor}
                >
                    {statistics.successfulStatements}% successful statements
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
                    {statistics.threadsShutDown} shut down
                </Chip>
            </Stack>
            <Stack sx={{marginTop:"0.5vw", width: "70vw" }}>
                <GraphStatistics data={parseLog(log, null)} />
            </Stack>
        </Stack>
    )
}

export default TestStatistics;