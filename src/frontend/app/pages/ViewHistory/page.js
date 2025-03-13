'use client'

import React, {useEffect, useState} from "react";
import HistoryTable from "@/app/components/history/HistoryTable";
import {Autocomplete, Box, Stack} from "@mui/joy";
import {Typography} from "@mui/joy";


function createData(dbms, start_date_time, end_date_time, bugCount, filePath) {
    return {dbms, start_date_time, end_date_time, bugCount, filePath};
}

async function readDir(filePath) {
    const files = await fetch(`/api/DirectoryReader?path=${filePath}`)
        .then((res) => res.json())
        .catch((error) => console.error('Error fetching files:', error));
    return files;
}

async function init_rows() {
    var out = []
    const db_names = await readDir("public/data/");
    for (let db_name of db_names) {
        if (!db_name.endsWith(".json")) continue;
        const filePath = "/data/" + db_name;
        try {
            const response = await fetch(filePath);
            if (!response.ok) {
                throw new Error(`Failed to fetch ${filePath}`);
            }
            try {
                const bugInfo = await response.json();
                out.push(createData(bugInfo.dbms, bugInfo.start_date_time, bugInfo.end_date_time, bugInfo.bug_count.toString(), filePath));
            } catch (jsonError) {
                throw new Error(`Invalid JSON in ${filePath}: ${jsonError.message}`);
                continue;
            }
        } catch (error) {
            console.error("Error fetching files:", error);// Handle errors properly
        }

    }
    return out;
}



export default function Home() {

    const [rows, setRows] = useState([]);
    const [fromDate, setFromDate] = useState("");
    const [toDate, setToDate] = useState("");

    const [searchQuery, setSearchQuery] = useState("");

    const keys = ["dbms", "start_date_time", "filePath"];
    const searchOptions = [...new Set(keys.flatMap(key => rows.map(row => row[key])))];

    const searchedRows = rows.filter(row =>
        row.dbms.toLowerCase().includes(searchQuery.toLowerCase()) ||
        row.start_date_time.includes(searchQuery) ||
        row.filePath.toLowerCase().includes(searchQuery.toLowerCase())
    );

    useEffect(() => {
        async function fetchData() {
            const data = await init_rows();

            const sortedRows = data.sort((a, b) => new Date(a.start_date_time) > new Date(b.start_date_time) ? 1 : -1);
            setRows(sortedRows);
            setFromDate(sortedRows[0].start_date_time);
            setToDate(sortedRows.at(-1).end_date_time);
        }
        fetchData();
    }, []);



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
        </Box>
    );
}