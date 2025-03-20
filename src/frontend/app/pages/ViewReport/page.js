'use client'

import React, {useState, useEffect, Suspense} from "react";
import {useSearchParams} from "next/navigation";
import BugTable from "components/history/BugTable";
import SessionInformation from "components/history/SessionInformation";
import {Button, Stack, Modal, Box, Typography} from "@mui/joy";
import SessionStatistics from "components/history/SessionStatistics";
import {downloadJSON, downloadPDF} from "@/app/utils/export";
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import { UserAuthContext } from "@/app/contexts/userContext";
import {addBugReport} from "@/app/firebase/firestore";

export default function Home() {
    return (
        <Suspense>
            <ViewReport/>
        </Suspense>
    )
}

export function ViewReport() {

    const [open, setOpen] = useState(false);
    const [modalContent, setModalContent] = useState("");
    const handleOpen = (content) => {
        setModalContent(content);
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
        setModalContent("");
    };

    const filePath = useSearchParams().get("filePath");
    const { userID, userName, isLoggedIn } = UserAuthContext();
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
                {(data.bug_count > 0 && isLoggedIn)?
                    <Button onClick={async () => {
                        const message = addBugReport(userID, userName, data);
                        handleOpen(await message);
                    }}
                            variant="outlined"
                            startDecorator={<CloudUploadIcon/>}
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
            <SessionInformation data={data} filePath={filePath}/>
            <SessionStatistics data={data}/>
            <BugTable data={data}/>

            <Modal open={open} onClose={handleClose}>
                <Box
                    sx={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        width: 500,
                        padding: 2,
                        backgroundColor: 'white',
                        borderRadius: 1,
                    }}
                >
                    <Typography level="h5">{modalContent}</Typography>
                    <Button onClick={handleClose} color="danger" sx={{ mt: 2 }}>
                        Close
                    </Button>
                </Box>
            </Modal>

        </Stack>
    );
}
