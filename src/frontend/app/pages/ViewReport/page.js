'use client'

import React, {useState, useEffect} from "react";
import BugReport from "@/app/components/history/BugReport";
import {useSearchParams} from "next/navigation";
import {Autocomplete, Box, Stack, Typography} from "@mui/joy";


export default function Home() {

    const searchParams = useSearchParams();
    const filePath = searchParams.get("filePath");

    const [rows, setRows] = useState([]);
    const [data, setData] = useState({});

    const [searchQuery, setSearchQuery] = useState("");

    const searchOptions = [...new Set(rows.flatMap(row => [row.version, row.severity.toString(), row.title]))];

    const searchedRows = rows.filter(row =>
        row.version.toLowerCase().includes(searchQuery.toLowerCase()) ||
        row.severity.toString().includes(searchQuery) ||
        row.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

    //const filenames = ["/data/logFiles/postgres/database3.json", "/data/logFiles/postgres/database9.json"]

    const fetchBugs = async () => {
        try {
            const response = await fetch(filePath);
            const json = await response.json();
            setData(json);
            setRows(json.bugs);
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
        <Box
            sx={{
                backgroundColor: "transparent",
                padding: "10vw"
            }}
        >
            <Stack
                direction={"column"}
                spacing={1}
            >
                <Stack
                    direction="row"
                    spacing={2}
                    justifyContent={"space-between"}
                >

                    <Typography level="h4" sx={{mb: 2}}>
                        Errors from {data.dbms}
                    </Typography>

                    <Autocomplete
                        freeSolo // Allows free text input
                        options={searchOptions}
                        value={searchQuery.toString()}
                        onInputChange={(event, newValue) => setSearchQuery(newValue || "")}
                        placeholder={"Search..."}
                        sx={{
                            width: "20vw",
                        }}
                    />

                </Stack>

                <BugReport rows={searchedRows}></BugReport>
            </Stack>

        </Box>
    );
}
