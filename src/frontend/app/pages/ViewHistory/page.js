'use client'

import React, {useEffect, useMemo, useState} from "react";
import HistoryTable from "components/history/HistoryTable";
import {Autocomplete, Box, Button, Stack} from "@mui/joy";
import AlertStack from "components/history/AlertStack";
import {Typography} from "@mui/joy";

function createData(dbms, start_date_time, end_date_time, bugCount, filePath, version) {
    return {dbms, start_date_time, end_date_time, bugCount, filePath, version, isCorrectFormat: true};
}

async function readDir(filePath) {
    const files = await fetch(`/api/DirectoryReader?path=${filePath}`)
        .then((res) => res.json())
        .catch((error) => console.error('Error fetching files:', error));
    return files;
}

function checkDataFormat(bugInfo) {
    return (
        bugInfo &&
        typeof bugInfo.dbms === "string" &&
        typeof bugInfo.start_date_time === "string" &&
        typeof bugInfo.end_date_time === "string" &&
        Number.isInteger(bugInfo.bug_count)
    );
}

function createDummyData(filePath) {
    const row = createData("N/A", "N/A", "N/A", "N/A", filePath, "N/A");
    row.isCorrectFormat = false;
    return row;
}


export default function Home() {

    const [alerts, setAlerts] = useState(new Set());
    const [rows, setRows] = useState([]);
    const [fromDate, setFromDate] = useState("");
    const [toDate, setToDate] = useState("");

    const [searchQuery, setSearchQuery] = useState("");

    const keys = ["dbms", "version", "bugCount", "filePath", "start_date_time"];
    const searchOptions = [...new Set(keys.flatMap(key => rows.map(row => row[key])))];

    const searchedRows = useMemo(() => {
        return rows.filter(row =>
            row.dbms.toLowerCase().includes(searchQuery.toLowerCase()) ||
            row.version.toLowerCase().includes(searchQuery.toLowerCase()) ||
            row.bugCount.toString().includes(searchQuery) ||
            row.start_date_time.includes(searchQuery) ||
            row.filePath.toLowerCase().includes(searchQuery.toLowerCase())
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

    async function add_row(record) {
        const filePath = "/data/" + record;

        try {
            const response = await fetch(filePath);
            if (!response.ok) throw new Error(`Failed to fetch ${filePath}`);

            const bugInfo = await response.json();
            if (!checkDataFormat(bugInfo)) {
                // setAlerts(prevAlerts => [...prevAlerts, `Invalid format in ${filePath}`]);
                alerts.add(`Invalid format in ${filePath}`);
                return createDummyData(filePath);
            }

            return createData(
                bugInfo.dbms,
                bugInfo.start_date_time,
                bugInfo.end_date_time,
                bugInfo.bug_count.toString(),
                filePath,
                bugInfo.version
            );
        } catch (error) {
            // setAlerts(prevAlerts => [...prevAlerts, `Error processing file: ${filePath}, ${error.message}`]);
            alerts.add(`Error processing file: ${filePath}, ${error.message}`);
            return createDummyData(filePath);
        }
    }

    async function init_rows() {
        const records = await readDir("public/data/");
        const jsonRecords = records.filter(record => record.endsWith(".json"));

        const out = await Promise.all(jsonRecords.map(record => add_row(record)));
        return out.filter(row => row !== null); // Filter out any null results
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
            <HistoryTable rows={searchedRows}></HistoryTable>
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