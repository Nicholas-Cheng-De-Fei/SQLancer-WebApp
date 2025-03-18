"use client"

import {useSearchParams} from "next/navigation";
import React, {Suspense, useEffect, useState} from "react";
import {Divider, Stack} from "@mui/joy";
import SessionInformation from "components/history/SessionInformation";
import SessionStatisticsPDF from "components/pdf/SessionStatisticsPDF";
import BugTablePDF from "components/pdf/BugTablePDF";

export default function Home() {
    return (
        <Suspense>
            <PDFPage/>
        </Suspense>
    )
}

export function PDFPage() {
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
                margin: "0 auto",
            }}
            spacing={2}
        >
            <SessionInformation data={data} filePath={filePath}/>
            <SessionStatisticsPDF data={data}/>
            <BugTablePDF data={data}/>
        </Stack>
    );
}
