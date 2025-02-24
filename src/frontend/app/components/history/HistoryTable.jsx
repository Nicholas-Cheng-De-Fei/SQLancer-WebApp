'use client'
import React, {useState, useEffect} from "react";
import {Table, Button, Box, Autocomplete, TextField, Stack} from '@mui/joy';
import Link from "next/link";

function count(column) {
    return rows.reduce((acc, row) => row[column] == null ? acc : acc + 1, 0);
}

function search(rows, value) {
    return rows.filter((row) => Object.values.contains);
}

//row is a list of {id, dbms, datetime, bugCount, filePath }
export default function HistoryTable({rows}) {

    // const filenames = ["/data/logFiles/postgres/database3.json", "/data/logFiles/postgres/database9.json"]

    const filePath = "/data/logFiles/postgres/database.json";

    // const [searchQuery, setSearchQuery] = useState("");
    //
    // const searchOptions = [...new Set(rows.flatMap(row => [row.dbms, row.datetime, row.filePath]))];
    //
    // const searchedRows = rows.filter(row =>
    //     row.dbms.toLowerCase().includes(searchQuery.toLowerCase()) ||
    //     row.datetime.toLowerCase().includes(searchQuery.toLowerCase()) ||
    //     row.filePath.toLowerCase().includes(searchQuery.toLowerCase())
    // );


    return (
        <Box
            variant={"plain"}
            sx={{
                maxHeight: "60vh",
                overflow: "auto",
                margin: "auto"
            }}
        >

            {/*<Autocomplete*/}
            {/*    freeSolo // Allows free text input*/}
            {/*    options={searchOptions}*/}
            {/*    value={searchQuery}*/}
            {/*    onInputChange={(event, newValue) => setSearchQuery(newValue || "")}*/}
            {/*    sx={{*/}
            {/*        width: "20vw",*/}
            {/*    }} // Adjust width and spacing*/}
            {/*/>*/}


            <Table
                aria-label="table with sticky header"
                stickyHeader
                borderAxis="xBetween"
                size="lg"
                variant={"plain"}
            >
                <thead>
                <tr>
                    <th>Date Time</th>
                    <th>DBMS</th>
                    <th>Bugs found</th>
                    <th>File Path</th>
                    <th></th>
                    <th></th>
                </tr>
                </thead>
                <tbody>
                {rows.map((row, index) => (
                    <tr key={index}>
                        <td>{row.datetime}</td>
                        <td>{row.dbms}</td>
                        <td>{row.bugCount}</td>
                        <td>{row.filePath}</td>
                        <td></td>
                        <td>
                            <Button
                                variant={"soft"}
                                color={"neutral"}
                                sx={{
                                    borderRadius: "xl"
                                }}
                            >
                                <Link
                                    href={{
                                        pathname: "/pages/ViewReport", query: {filePath: row.filePath}
                                    }}
                                >
                                    View Bug Report
                                </Link>
                            </Button>

                        </td>
                    </tr>))}
                </tbody>
            </Table>

        </Box>
    );
}