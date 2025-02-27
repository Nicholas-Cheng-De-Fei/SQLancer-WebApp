'use client'
import React from "react";
import { Box, Autocomplete, TextField } from "@mui/joy";

export default function FilterBar({options, filter}) {

    return (
        <Box
            variant={"plain"}
            sx={{
                maxHeight: "60vh",
                overflow: "auto",
                margin: "auto"
            }}
        >
            <Autocomplete
                options={options}
                value={filter}
                onChange={(event, newValue) => setFilter(newValue || "All")}
                renderInput={(params) => <TextField {...params} label="Search" />}
                sx={{
                    width: 300,
                    mb: 2
                }}
            />
        </Box>
    )
}