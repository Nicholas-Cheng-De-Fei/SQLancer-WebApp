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

//row is a list of {id, dbms, start_date_time, start_date_time, bugCount, filePath }
export default function HistoryTable({rows}) {

    return (
        <Box
            variant={"plain"}
            sx={{
                maxHeight: "60vh",
                overflow: "auto",
                margin: "auto"
            }}
        >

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
                        <td>{row.start_date_time}</td>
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
                                    View Session Report
                                </Link>
                            </Button>

                        </td>
                    </tr>))}
                </tbody>
            </Table>

        </Box>
    );
}