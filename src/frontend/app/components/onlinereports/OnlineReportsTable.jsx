'use client'
import React, {useState, useMemo} from "react";
import {Table, Button, Box, Typography} from '@mui/joy';
import Link from "next/link";
import TableHeader from "components/history/TableHeader";

export default function HistoryTable({rows}) {

    const [dbmsQuery, setDbmsQuery] = useState("");
    const [datetimeQuery, setDatetimeQuery] = useState("");
    const [resolvedQuery, setResolvedQuery] = useState("");
    const [bugCountQuery, setBugCountQuery] = useState("");
    const [versionQuery, setVersionQuery] = useState("");

    // Memoized filtered rows
    const searchedRows = useMemo(() => {
        return rows.filter(row =>
            (dbmsQuery === "" || row.dbms.toLowerCase().includes(dbmsQuery.toLowerCase())) &&
            (datetimeQuery === "" || row.start_date_time.includes(datetimeQuery)) &&
            (resolvedQuery === "" || row.resolved.toLowerCase().includes(resolvedQuery.toLowerCase())) &&
            (versionQuery === "" || row.version.toLowerCase().includes(versionQuery.toLowerCase())) &&
            (bugCountQuery === "" || row.bugCount.toString().includes(bugCountQuery))
        );
    }, [rows, dbmsQuery, datetimeQuery, resolvedQuery, bugCountQuery, versionQuery]);

    const dbms_options = useMemo(() => [...new Set(searchedRows.map(row => row.dbms))], [searchedRows]);
    const start_date_time_options = useMemo(() => [...new Set(searchedRows.map(row => row.start_date_time))], [searchedRows]);
    const bug_count_options = useMemo(() => [...new Set(searchedRows.map(row => row.bugCount))], [searchedRows]);
    const resolved_options = useMemo(() => [...new Set(searchedRows.map(row => row.resolved))], [searchedRows]);
    const version_options = useMemo(() => [...new Set(searchedRows.map(row => row.version))], [searchedRows]);

    return (
        <Box
            variant="plain"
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
                variant="plain"
            >
                <thead>
                <tr>
                    <TableHeader
                        name="Date Time"
                        options={start_date_time_options}
                        searchQuery={datetimeQuery}
                        setSearchQuery={setDatetimeQuery}
                    />
                    <TableHeader
                        name="DBMS"
                        options={dbms_options}
                        searchQuery={dbmsQuery}
                        setSearchQuery={setDbmsQuery}
                    />
                    <TableHeader
                        name="Version"
                        options={version_options}
                        searchQuery={versionQuery}
                        setSearchQuery={setVersionQuery}
                    />
                    <TableHeader
                        name="Bugs found"
                        options={bug_count_options}
                        searchQuery={bugCountQuery}
                        setSearchQuery={setBugCountQuery}
                    />
                    <TableHeader
                        name="Resolved"
                        options={resolved_options}
                        searchQuery={resolvedQuery}
                        setSearchQuery={setResolvedQuery}
                    />
                    <th></th>
                </tr>
                </thead>
                <tbody>
                {searchedRows.map((row, index) => (
                    <tr key={index}>
                        <td>{row.start_date_time}</td>
                        <td>{row.dbms}</td>
                        <td>{row.version}</td>
                        <td>{row.bugCount}</td>
                        <td>{row.filePath}</td>
                        <td>
                            {row.isCorrectFormat ? (
                                <Link
                                    href={{
                                        pathname: "/pages/ViewReport",
                                        query: {filePath: row.filePath},
                                    }}
                                    passHref
                                >
                                    <Button
                                        variant="soft"
                                        color="neutral"
                                        sx={{
                                            borderRadius: "xl",
                                        }}
                                    >
                                        View Session Report
                                    </Button>
                                </Link>
                            ) : (
                                <Button
                                    variant="soft"
                                    color="danger"
                                    sx={{
                                        borderRadius: "xl",
                                        cursor: "not-allowed",
                                        opacity: 0.5,
                                    }}
                                    disabled
                                >
                                    <Typography>Invalid File Format</Typography>
                                </Button>
                            )}
                        </td>
                    </tr>
                ))}
                </tbody>
            </Table>
        </Box>
    );
}
