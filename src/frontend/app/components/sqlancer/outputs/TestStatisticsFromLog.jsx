import React, {useEffect, useState} from "react";
import TestStatistics from "components/sqlancer/outputs/TestStatistics";
import {Stack} from "@mui/joy";
import dynamic from "next/dynamic";

const GraphStatistics = dynamic(() =>
    import("components/sqlancer/outputs/GraphStatisticsFromLog"), {
    ssr: false,
});

const blankStatistic = {
    execution_date_time: "-",
    total_query_count: "-",
    throughput: "-",
    dbs: "-",
    success_percentage: "-",
    thread_shut_down_count: "-"
}

const parseLog = (response) => {

    if (!response || !response.log)
        return blankStatistic;

    const regex = /\[(.*?)\] Executed (.*?) queries \((.*?) queries\/s; (.*?)\/s dbs, successful statements: (.*?)%\). Threads shut down: (.?).+/;

    const match = response.log.match(regex);

    if (!match) {
        return blankStatistic;
    }

    return {
        execution_date_time: new Date(match[1]),
        total_query_count: parseInt(match[2], 10),
        throughput: parseFloat(match[3]),
        dbs: parseFloat(match[4]),
        success_percentage: parseFloat(match[5]),
        thread_shut_down_count: parseInt(match[6], 10)
    };
}

const TestStatisticsFromLog = (log) => {

    const [statistics, setStatistics] = useState({})
    //console.log(statistics)
    useEffect(() => {
        setStatistics(parseLog(log))
    }, [log])

    return (
        <Stack>
            <TestStatistics statistics={statistics}/>
            <GraphStatistics data={statistics} />
        </Stack>
    )
}

export default TestStatisticsFromLog;