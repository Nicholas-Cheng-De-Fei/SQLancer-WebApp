'use client'

import React, {useState, useEffect, Suspense} from "react";
import {useSearchParams} from "next/navigation";
import BugTable from "components/history/BugTable";
import SessionInformation from "components/history/SessionInformation";
import {Button, Stack} from "@mui/joy";
import SessionStatistics from "components/history/SessionStatistics";
import {downloadJSON, downloadPDF} from "@/app/utils/export";
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import {UserAuthContext} from "@/app/contexts/userContext";
import {addBugReport, retrieveBugReport} from "@/app/firebase/firestore";

export default function Home() {
    return (
        <Suspense>
            <ViewReport/>
        </Suspense>
    )
}

export const FIRESTORE_NOT_FOUND_MSG = "Firestore report not found! Please upload to Firestore again.";

export function ViewReport() {
    async function writeDir(filePath, data) {
        try {
            const response = await fetch(`/api/DirectoryWriter?path=${'/public' + filePath}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });

            if (!response.ok) {
                throw new Error(`Failed to write to ${filePath}`);
            }

            return await response.json();
        } catch (error) {
            console.error('Error writing files:', error);
            return null;
        }
    }

    const filePath = useSearchParams().get("filePath");
    const [firestorePath, setFirestorePath] = useState("");
    const {userID, userName, isLoggedIn} = UserAuthContext();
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

            if (json.hasOwnProperty("report_id")) {
                const firestoreReport = await retrieveBugReport(json.dbms, json.report_id);

                if (firestoreReport) {
                    setFirestorePath(firestoreReport.ref.path);
                    setData(firestoreReport.data());
                } else {
                    setFirestorePath(FIRESTORE_NOT_FOUND_MSG);
                }
            }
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
                width: "70vw",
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
                {(data.bug_count > 0 && isLoggedIn) ?
                    <Button onClick={async () => {
                        const document = await addBugReport(userID, userName, data);
                        setFirestorePath(document.path);
                        await writeDir(filePath, data);
                    }}
                            variant="outlined"
                            startDecorator={<CloudUploadIcon/>}
                            disabled={!(firestorePath === "" || firestorePath === FIRESTORE_NOT_FOUND_MSG)}
                    >
                        Upload to Firestore
                    </Button>
                    : null
                }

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
            <SessionInformation data={data} filePath={filePath} firestorePath={firestorePath}/>
            <SessionStatistics data={data}/>
            <BugTable data={data}/>
        </Stack>
    );
}
