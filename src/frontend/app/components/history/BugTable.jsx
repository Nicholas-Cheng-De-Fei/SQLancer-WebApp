'use client'

import BugReport from "@/app/components/history/BugReport";
import {Autocomplete, Box, Stack, Typography} from "@mui/joy";
import {useState} from "react";

export default function BugTable({ data }) {

    const [searchQuery, setSearchQuery] = useState("");

    const getSearchOptions = (rows) => {
        return [...new Set(rows.flatMap(row => [row.version, row.severity.toString(), row.title]))]
    }

    const rows = data.bugs;
    const searchOptions = getSearchOptions(rows);

    return (
        <Box
            sx={{
                backgroundColor: "transparent",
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
                        onInputChange={(event, newValue) =>
                            setSearchQuery(newValue || "")}
                        placeholder={"Search..."}
                        sx={{
                            width: "20vw",
                        }}
                    />

                </Stack>

                <BugReport rows={rows}></BugReport>
            </Stack>

        </Box>
    );
}
