'use client'

import {React} from "react";
import Typography from '@mui/joy/Typography';
import HistoryTable from "@/app/components/history/HistoryTable";
import {Box, Stack} from "@mui/joy";


function createData(dbms, datetime, bugCount, filePath) {
    return {dbms, datetime, bugCount, filePath};
}

const rows = [
    createData("postgres", "2025-01-02", 2, "/data/logFiles/postgres/database.json"),
    createData("duckdb", "2025-01-02", 1, "/data/logFiles/duckdb/database.json"),
    createData("DB_With_Invalid_Path", "2025-01-02", 1, "/data/logFiles/errordb/database.json")
];

function sum(column) {
    return rows.reduce((acc, row) => acc + row[column], 0);
}


export default function Home() {
    const fromDate = "2025-01-02";
    const toDate = "2025-01-04";
    const bugCount = 5;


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
                    justifyContent: "flex-end",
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
                        To:
                    </Typography>
                    <Typography
                        level={"body-lg"}
                    >
                        {toDate}
                    </Typography>
                </Stack>
            </Stack>

            <HistoryTable rows={rows}></HistoryTable>
        </Box>
    );
}