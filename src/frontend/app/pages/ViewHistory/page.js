'use client'

import React, {useEffect, useState} from "react";
import HistoryTable from "@/app/components/history/HistoryTable";
import {Autocomplete, Box, Stack} from "@mui/joy";
import {TextField, Typography} from "@mui/joy";


function createData(dbms, datetime, bugCount, filePath) {
    return {dbms, datetime, bugCount, filePath};
}

// will be using this for testing!
// const rows = [
//     createData("postgres", "2025-01-02", 2, "/data/logFiles/postgres/database.json"),
//     createData("duckdb", "2025-01-02", 1, "/data/logFiles/duckdb/database.json"),
//     createData("DB_With_Invalid_Path", "2025-01-02", 1, "/data/logFiles/errordb/database.json")
// ];

function sum(column) {
    return rows.reduce((acc, row) => acc + row[column], 0);
}

async function readDir(filePath) {
    const files = await fetch(`/api/DirectoryReader?path=${filePath}`)
        .then((res) => res.json())
        .catch((error) => console.error('Error fetching files:', error));
    return files;
}

async function init_rows() {
    var out = []
    const db_names = await readDir("public/data/logFiles");
    for (let db_name of db_names) {
        const filePath = "/data/logFiles/" + db_name + "/database.json";
        try {
            const response = await fetch(filePath);
            if (!response.ok) {
                throw new Error(`Failed to fetch ${filePath}`);
            }
            const bugInfo = await response.json();
            out.push(createData(db_name, "2025-01-02", bugInfo.bug_count, filePath));
        } catch (error) {
            console.error("Error fetching files:", error);
            out.push(createData(db_name, "2025-01-02", "N/A", filePath)); // Handle errors properly
        }

    }
    return out;
}



export default function Home() {
    const fromDate = "2025-01-02";
    const toDate = "2025-01-04";
    const [rows, setRows] = useState([]);

    const [searchQuery, setSearchQuery] = useState("");

    const searchOptions = [...new Set(rows.flatMap(row => [row.dbms, row.datetime, row.filePath]))];

    const searchedRows = rows.filter(row =>
        row.dbms.toLowerCase().includes(searchQuery.toLowerCase()) ||
        row.datetime.toLowerCase().includes(searchQuery.toLowerCase()) ||
        row.filePath.toLowerCase().includes(searchQuery.toLowerCase())
    );

    useEffect(() => {
        async function fetchData() {
            const data = await init_rows();
            setRows(data);
        }
        fetchData();
    }, []);

    return (
        <Box
            sx={{
                backgroundColor: "transparent",
                padding: "10vw"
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