'use client'
import React, {useState} from "react";
import {Sheet, Table, Button} from '@mui/joy';
import Link from "next/link";


//row is a list of {id, dbms, datetime, bugCount, filePath }
export default function HistoryTable({rows}) {

    // const filenames = ["/data/logFiles/postgres/database3.json", "/data/logFiles/postgres/database9.json"]

    const filePath = "/data/logFiles/postgres/database.json";
    

    function count(column) {
        return rows.reduce((acc, row) => row[column] == null ? acc : acc + 1, 0);
    }

    return (
        <Sheet sx={{ height:500, width:"80%", overflow:"auto", margin:"auto"}}>
            <Table
            aria-label="table with sticky header"
            stickyHeader
            stickyFooter
            borderAxis="none"
            size="lg"
            stripe={"odd"}

            >
            <thead>
                <tr>
                <th>DBMS</th>
                <th>Date Time</th>
                <th>Bugs found</th>
                <th>File Path</th>
                <th></th>
                <th></th>
                </tr>
            </thead>
            <tbody>
                {rows.map((row) => (
                <tr key={row.id}>
                    <td>{row.dbms}</td>
                    <td>{row.datetime}</td>
                    <td>{row.bugCount}</td>
                    <td>{row.filePath}</td>
                    <td></td>
                    <td>
                        <Button 
                        style={{ background: '#FFB74D', borderRadius: 18}} 
                        >
                            <Link 
                            href={{
                                pathname : "/pages/ErrorDisplay",
                                query : {filePath: row.filePath}
                            }}
                            >
                                View Bug Report
                            </Link>
                        </Button>
                        
                    </td>
                </tr>
                ))}
            </tbody>
            <tfoot>
                <tr>
                <th scope="row">Count non-null</th>
                <td>{rows.length}</td>
                <td>{count('bugCount')}</td>
                <td>{count('filePath')}</td>
                <td></td>
                <td></td>
                </tr>
                <tr>
                <td colSpan={6} style={{ textAlign: 'center' }}>
                    {rows.length} report
                </td>
                </tr>
            </tfoot>
            </Table>
        </Sheet>
    );
}


