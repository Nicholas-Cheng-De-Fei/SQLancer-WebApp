import React, {useEffect, useState} from "react";
import {Chip, Stack} from "@mui/joy";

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

const getThroughputColor = (value) => {
    if (value === "-")
        return "neutral"
    return value >= thresholds.throughput.success
        ? "success"
        : value >= thresholds.throughput.failure
            ? "warning"
            : "danger"
}

const getStatementsColor = (value) => {
    if (value === "-")
        return "neutral"
    return value >= thresholds.statements.success
        ? "success"
        : value >= thresholds.statements.failure
            ? "warning" : "danger"
}

const displayValue = (item) => {
    return typeof item === "number" ? Math.round(item * 100) / 100 : item;
}


const TestStatistics = ({statistics, spacing = 3}) => {
    const [color, setColors] = useState({
        throughput: "neutral",
        success_percentage: "neutral",
    })

    useEffect(() => {
        setColors({
            throughput: getThroughputColor(statistics.throughput),
            success_percentage: getStatementsColor(statistics.success_percentage)
        });
    }, [statistics])

    return (
        <Stack
            direction={"row"}
            justifyContent={"flexStart"}
            spacing={spacing}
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
                {displayValue(statistics.total_query_count)} total queries
            </Chip>
            {
                statistics.throughput &&
                (<Chip
                    variant="solid"
                    color={color.throughput}
                >
                    {displayValue(statistics.throughput)} queries/second
                </Chip>)
            }
            <Chip
                variant="solid"
                color={color.success_percentage}
            >
                {displayValue(statistics.success_percentage)}% successful statements
            </Chip>
            <Chip
                variant="solid"
                color="neutral"
            >
                {displayValue(statistics.dbs)}/s dbs
            </Chip>
            <Chip
                variant="solid"
                color="neutral"
            >
                {displayValue(statistics.thread_shut_down_count)} shut down
            </Chip>
        </Stack>
    )
}

export default TestStatistics;