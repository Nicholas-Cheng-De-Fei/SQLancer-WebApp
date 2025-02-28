'use client'

import React, {useState, useEffect} from "react";
import {useSearchParams} from "next/navigation";
import BugTable from "components/history/BugTable";
import SessionInformation from "components/history/SessionInformation";
import {Stack} from "@mui/joy";
import TestStatistics from "components/sqlancer/outputs/TestStatistics";
import GraphStatistics from "components/sqlancer/outputs/GraphStatistics";
import SessionStatistics from "components/history/SessionStatistics";

export default function Home() {

    const filePath = useSearchParams().get("filePath");
    const [data, setData] = useState({
        "start_date_time": "1970/01/01 00:00:00",
        "dbms": "-",
        "version": "-",
        "end_date_time": "1970/01/01 00:00:00",
        "total_query_count": 0,
        "bug_count": 0,
        "executions": [],
        "bugs": []
    });

    const fetchBugs = async () => {
        try {
            const response = await fetch(filePath);
            const json = await response.json();
            setData(json);
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        async function fetchData() {
            try {
                fetchBugs();
            } catch (error) {
                console.error("Error fetching data:", error);
            }
        }
        fetchData();
    }, []);

    return (
        <Stack
            sx={{
                width:"70vw",
                margin: "0 auto",
                alignItems: "flexStart"
            }}
            spacing={2}
        >
            <SessionInformation data={data} filePath={filePath}/>
            <SessionStatistics data={data}/>
            <BugTable data={data}/>
        </Stack>
    );
}
