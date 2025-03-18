'use client'

import React, {useState, useEffect, Suspense} from "react";
import {useSearchParams} from "next/navigation";
import BugTable from "components/history/BugTable";
import SessionInformation from "components/history/SessionInformation";
import {Button, Stack} from "@mui/joy";
import SessionStatistics from "components/history/SessionStatistics";
import {downloadJSON, downloadPDF} from "@/app/utils/export";
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';

export default function Home() {
    return (
        <Suspense>
            <ViewReport/>
        </Suspense>
    )
}

export function ViewReport() {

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
            <Stack
                direction={"row"}
                spacing={2}
                sx={{
                    justifyContent: "flex-end"
                }}
            >
                <Button onClick={() =>
                    downloadPDF(`/pdf?filePath=${encodeURIComponent(filePath)}`)}
                        variant="outlined"
                        startDecorator={<PictureAsPdfIcon/>}
                >
                    Export as PDF
                </Button>

                <Button onClick={() =>
                    downloadJSON(filePath)}
                        variant="outlined"
                        startDecorator={<PictureAsPdfIcon/>}
                >
                    Export as JSON
                </Button>
            </Stack>
            <SessionInformation data={data} filePath={filePath}/>
            <SessionStatistics data={data}/>
            <BugTable data={data}/>
        </Stack>
    );
}
