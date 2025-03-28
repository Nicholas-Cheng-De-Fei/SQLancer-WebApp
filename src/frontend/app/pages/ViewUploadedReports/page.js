'use client'

import React, {useEffect, useMemo, useState} from "react";
import ReportsTable from "@/app/components/onlinereports/ReportsTable";
import {Autocomplete, Box, Stack} from "@mui/joy";
import AlertStack from "components/history/AlertStack";
import {Typography} from "@mui/joy";
import { retrieveGlobalBugReports } from "@/app/firebase/firestore";

export default function Home() {

    const [alerts, setAlerts] = useState(new Set());
    const [rows, setRows] = useState([]);
    const [fromDate, setFromDate] = useState("");
    const [toDate, setToDate] = useState("");

    const [searchQuery, setSearchQuery] = useState("");

    const keys = ["username", "dbms", "version", "bug_count", "start_date_time", "is_resolve"];
    const searchOptions = [...new Set(keys.flatMap(key => rows.map(row => {
        if (key == "is_resolve") {
            if (row[key]) {
                return "Resolved"
            } else {
                return "Not resolved"
            }
        } else {
            return row[key].toString()
        }
    })))];

    const searchedRows = useMemo(() => {
        return rows.filter(row =>
            row.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
            row.dbms.toLowerCase().includes(searchQuery.toLowerCase()) ||
            row.start_date_time.includes(searchQuery) ||
            row.bug_count.toString().includes(searchQuery.toLowerCase()) ||
            (row.is_resolve && searchQuery == "Resolved") ||
            (!row.is_resolve && searchQuery == "Not resolved")
        );
    }, [rows, searchQuery]);

    useEffect(() => {
        async function fetchData() {
            const data = await init_rows();

            const sortedRows = data.sort((a, b) => {
                // Handle "N/A" cases first (push them to the bottom)
                if (a.start_date_time === "N/A" || a.end_date_time === "N/A") return 1;
                if (b.start_date_time === "N/A" || b.end_date_time === "N/A") return -1;

                // Convert to Date objects
                const dateA = new Date(a.start_date_time).getTime();
                const dateB = new Date(b.start_date_time).getTime();

                // Compare dates properly
                return dateB - dateA;
            });
            setRows(sortedRows);
            const filteredRows = sortedRows.filter(row => row.start_date_time !== "N/A" && row.end_date_time !== "N/A");
            setFromDate(filteredRows.at(-1)?.start_date_time);
            setToDate(filteredRows.at(0)?.end_date_time);
        }
        fetchData();
    }, []);

    async function init_rows() {
        // Fetch all reports
        const reports = await retrieveGlobalBugReports();

        return reports; // Filter out any null results
    }

    return (
        <Box
            sx={{
                backgroundColor: "transparent",
            }}
        >
            <Stack
                direction={"row"}
                spacing={3}
                sx={{
                    justifyContent: "space-between",
                    paddingBottom: "1vh"
                }}
            >
                <Stack
                    direction={"row"}
                    spacing={1}
                    sx={{
                        justifyContent: "flex-start",
                        alignItems: "center",
                    }}
                >
                    <Autocomplete
                        freeSolo // Allows free text input
                        options={searchOptions}
                        value={searchQuery}
                        onInputChange={(event, newValue) => setSearchQuery(newValue || "")}
                        placeholder={"Search..."}
                        sx={{
                            width: "20vw",
                        }}
                    />

                </Stack>

                <Stack
                    direction={"row"}
                    spacing={1}
                    sx={{
                        justifyContent: "flex-start",
                        alignItems: "center",
                    }}
                >
                    <Typography
                        level={"title-lg"}
                    >
                        From:
                    </Typography>
                    <Typography
                        level={"body-lg"}
                    >
                        {fromDate}
                    </Typography>
                    <Typography
                        level={"title-lg"}
                    >
                        To:
                    </Typography>
                    <Typography
                        level={"body-lg"}
                    >
                        {toDate}
                    </Typography>
                </Stack>
            </Stack>
            <ReportsTable rows={searchedRows}></ReportsTable>
            <Box
                sx = {{
                    height: "4px"
                }}

            />
            <Stack
                direction={"row"}
                sx={{
                    display: 'flex', // Make this Box a flex container
                    justifyContent: 'flex-end', // Align children to the right
                }}
            >
                <AlertStack alerts={[...alerts]} setAlerts={setAlerts} />
            </Stack>


        </Box>
    );
}