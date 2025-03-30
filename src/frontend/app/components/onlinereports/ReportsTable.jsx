'use client'
import React, {useState, useMemo} from "react";
import {Table, Button, Box} from '@mui/joy';
import Link from "next/link";
import TableHeader from "components/history/TableHeader";
import CheckBoxIcon from '@mui/icons-material/CheckBox';
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';

export default function ReportsTable({rows}) {

    const [authorQuery, setAuthorQuery] = useState("");
    const [dbmsQuery, setDbmsQuery] = useState("");
    const [datetimeQuery, setDatetimeQuery] = useState("");
    const [resolvedQuery, setResolvedQuery] = useState("");
    const [bugCountQuery, setBugCountQuery] = useState("");
    const [versionQuery, setVersionQuery] = useState("");

    // Memoized filtered rows
    const searchedRows = useMemo(() => {
        const resolve = resolvedQuery == "Resolved" ? "true" : resolvedQuery == "" ? "" : "false";
        return rows.filter(row =>
            (authorQuery === "" || row.username.toLowerCase().includes(authorQuery.toLowerCase())) &&
            (dbmsQuery === "" || row.dbms.toLowerCase().includes(dbmsQuery.toLowerCase())) &&
            (datetimeQuery === "" || row.start_date_time.includes(datetimeQuery)) &&
            (resolve === "" || row.is_resolve.toString().toLowerCase().includes(resolve)) &&
            (versionQuery === "" || row.version.toLowerCase().includes(versionQuery.toLowerCase())) &&
            (bugCountQuery === "" || row.bug_count.toString().includes(bugCountQuery))
        );
    }, [rows, authorQuery, dbmsQuery, datetimeQuery, resolvedQuery, bugCountQuery, versionQuery]);

    const author_options = useMemo(() => [...new Set(searchedRows.map(row => row.username))], [searchedRows]);
    const dbms_options = useMemo(() => [...new Set(searchedRows.map(row => row.dbms))], [searchedRows]);
    const start_date_time_options = useMemo(() => [...new Set(searchedRows.map(row => row.start_date_time))], [searchedRows]);
    const bug_count_options = useMemo(() => [...new Set(searchedRows.map(row => row.bug_count.toString()))], [searchedRows]);
    const resolved_options = useMemo(() => [...new Set(searchedRows.map(row => row.is_resolve ? "Resolved" : "Not resolved"))], [searchedRows]);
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
                        name="Posted By"
                        options={author_options}
                        searchQuery={authorQuery}
                        setSearchQuery={setAuthorQuery}
                    />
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
                        <td>{row.username}</td>
                        <td>{row.start_date_time}</td>
                        <td>{row.dbms}</td>
                        <td>{row.version}</td>
                        <td>{row.bug_count}</td>
                        <td>{row.is_resolve ? <CheckBoxIcon/> : <CheckBoxOutlineBlankIcon/> }</td>
                        <td>
                            <Link
                                href={{
                                    pathname: "/pages/ViewUploadedReport",
                                    query: {docId: row.docId, dbms: row.dbms},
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
                        </td>
                    </tr>
                ))}
                </tbody>
            </Table>
        </Box>
    );
}
