'use client'

import {useState, Suspense, useEffect} from "react";
import BugTable from "components/history/BugTable";
import {useSearchParams} from "next/navigation";
import {Alert, Button, Stack, Snackbar} from "@mui/joy";
import SessionInformation from "components/history/SessionInformation";
import SessionStatistics from "components/history/SessionStatistics";
import { updateReportStatus,retrieveBugReport } from "@/app/firebase/firestore";
import { UserAuthContext } from "@/app/contexts/userContext/UserContext";
import DoneIcon from '@mui/icons-material/Done';
import CloseIcon from '@mui/icons-material/Close';
import WarningIcon from '@mui/icons-material/Warning';
import Comments from "@/app/components/onlinereports/Comments";

export default function Home() {
    return (
        <Suspense>
            <ViewUploadedReport/>
        </Suspense>
    )
}

export function ViewUploadedReport() {

    const { userID, isLoggedIn } = UserAuthContext();
    
    const docID = useSearchParams().get("docId");
    const dbms = useSearchParams().get("dbms");

    const [open, setOpen] = useState(false);
    const [data, setData] = useState({
        "username": "-",
        "start_date_time": "1970/01/01 00:00:00",
        "dbms": "-",
        "version": "-",
        "end_date_time": "1970/01/01 00:00:00",
        "total_query_count": 0,
        "bug_count": 0,
        "executions": [],
        "bugs": [],
        "is_resolve" : false
    });
    const [resolved, setResolved] = useState(false);

    useEffect(() => {
        async function fetchData() {
            try {
                const report = await retrieveBugReport(dbms, docID);
                setData(report);
                setResolved(report.is_resolve);
            } catch (error) {
                console.error("Error fetching data:", error);
            }
        }
        fetchData();
    }, []);
    
    async function updateResolveStatus() {
        await updateReportStatus(dbms, docID, !data.is_resolve);
        setData(prevData => ({
            ...prevData,
            is_resolve: !prevData.is_resolve
        }));
        setResolved(prevResolved => !prevResolved);
        setOpen(true);
    }
  
    const handleClose = (event, reason) => {
  
      setOpen(false);
    };

    return (
        <Stack
            sx={{
                width:"70vw",
                margin: "0 auto",
                alignItems: "flexStart"
            }}
            spacing={2}
        >
            {isLoggedIn && userID == data.uid ? 
                <Stack
                    direction={"row"}
                    spacing={2}
                    sx={{
                        justifyContent: "flex-end"
                    }}
                >
                    {resolved ? 
                        <Button 
                        onClick={() => updateResolveStatus()}
                        variant="outlined"
                        startDecorator={<CloseIcon/>}
                        >
                            Unresolve
                        </Button>
                        : 
                        <Button 
                            onClick={() => updateResolveStatus()}
                            variant="outlined"
                            startDecorator={<DoneIcon/>}
                        >
                            Resolve
                        </Button>
                    }
                </Stack> 
            : null
            }
            <SessionInformation data={data} filePath={"Uploaded by: " + data.username}/>
            <SessionStatistics data={data}/>
            <BugTable data={data}/>
            <Comments data={data}/>
            <Snackbar 
                open={open} 
                autoHideDuration={4000} 
                onClose={handleClose}
            >
                <Alert
                    onClose={handleClose}
                    severity="success"
                    variant="filled"
                    sx={{ 
                        width: '100%',
                        textAlign: 'center',
                    }}
                >
                    <WarningIcon fontSize="inherit" />
                    Resolve status has been updated!
                </Alert>
            </Snackbar>
        </Stack>
    );
}
