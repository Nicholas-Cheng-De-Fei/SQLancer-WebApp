'use client'

import React, {useState, useEffect, Suspense} from "react";
import {useSearchParams} from "next/navigation";
import BugTable from "components/history/BugTable";
import SessionInformation from "components/history/SessionInformation";
import {Button, Snackbar, Stack, Typography} from "@mui/joy";
import Link from "next/link";
import SessionStatistics from "components/history/SessionStatistics";
import {downloadJSON, downloadPDF} from "@/app/utils/export";
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { UserAuthContext } from "@/app/contexts/userContext/UserContext";
import {addBugReport, retrieveBugReport} from "@/app/firebase/firestore";
import WarningIcon from "@mui/icons-material/Warning";
import CircularProgress from '@mui/joy/CircularProgress';
import AlertStack from "components/history/AlertStack";

const MISSING_REPORT_MSG = "The report is missing in Firestore! Upload the report to Firestore again.";

export default function Home() {
    return (
        <Suspense>
            <ViewReport/>
        </Suspense>
    )
}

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

    const [loading, setLoading] = useState(false);
    const [open, setOpen] = useState(false);
    const [alerts, setAlerts] = useState(new Set());
    const filePath = useSearchParams().get("filePath");
    const [isFound, setIsFound] = useState(false);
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

            if (json.hasOwnProperty("docId")) {
                const firestoreReport = await retrieveBugReport(json.dbms, json.docId);

                if (firestoreReport !== null) {
                    setData(firestoreReport);
                    setIsFound(true);
                } else {
                    setIsFound(false);
                    const missing_report_alert = new Set(alerts);
                    missing_report_alert.add(MISSING_REPORT_MSG);
                    setAlerts(missing_report_alert);
                }
            }
        } catch (error) {
            console.log(error);
        }
    }

    const handleClose = (event, reason) => {
        setOpen(false);
    };

    const handleUpload = async () => {
        setLoading(true);
        try {
            const { document: report, noAPIKey } = await addBugReport(userID, userName, data);
            await writeDir(filePath, data);
            setIsFound(true);
            if (noAPIKey) {
                setOpen(true);
            }
        } finally {
            setLoading(false);
        }
    };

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
                {
                    (() => {
                        if ((data.bug_count > 0 && isLoggedIn && isFound)) {
                            return <Link
                                    href={{
                                        pathname: "/pages/ViewUploadedReport",
                                        query: { docId: data.docId, dbms: data.dbms },
                                    }}
                                >
                                    <Button 
                                        variant="outlined" 
                                        startDecorator={<ArrowForwardIcon />}
                                    >
                                        Go to report
                                    </Button>
                                </Link>
                        } else if (data.bug_count > 0 && isLoggedIn) {
                            return <Button
                                onClick={handleUpload}
                                variant="outlined"
                                startDecorator={
                                    loading ? <CircularProgress size="sm" color="neutral"/> : <CloudUploadIcon/>
                                }
                                disabled={loading}
                            >
                                {loading ? 'Uploading…' : 'Upload to Firestore'}
                            </Button>
                        } else {
                            return null;
                        }
                    })()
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
            <SessionInformation data={data} filePath={filePath}/>
            <SessionStatistics data={data}/>
            <BugTable data={data}/>

            <Snackbar open={open} autoHideDuration={1500} onClose={handleClose} sx={{zIndex: Number.MAX_SAFE_INTEGER}}>
                <WarningIcon fontSize="inherit" />
                <Typography variant="body2" sx={{ paddingLeft: 1 }}>
                    AI Analysis was not done due to missing API Key
                </Typography>
            </Snackbar>
            <Stack
                direction={"row"}
                sx={{
                    bottom: '20px',
                    right: '20px',
                    position: 'fixed',
                    zIndex: (Number.MAX_SAFE_INTEGER / 2),
                }}
            >
                <AlertStack alerts={[...alerts]} setAlerts={setAlerts}/>
            </Stack>
        </Stack>
    );
}
