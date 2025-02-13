'use client'

import {React, useState } from "react";
import Table from '@mui/joy/Table';
import Typography from '@mui/joy/Typography';
import Sheet from '@mui/joy/Sheet';
import HistoryTable from "@/app/components/history/HistoryTable";



function createData( id, dbms, datetime, bugCount, filePath) {
  return { id, dbms, datetime, bugCount, filePath };
}

const rows = [
  createData('1', "postgres", "2025-01-02", 2, "/data/logFiles/postgres/database.json"),
  createData('2', "duckdb", "2025-01-02", 1, "/data/logFiles/duckdb/database.json")
];

function sum(column) {
  return rows.reduce((acc, row) => acc + row[column], 0);
}


export default function Home() {
  const fromDate = "2025-01-02";
  const toDate = "2025-01-04";
  const bugCount = 5; 
  

  return (
    <div>
      <Sheet sx={{variant:"plain", backgroundColor:"transparent"}}>
        <Table
          aria-label="Timestamp"
          borderAxis="none"
          size="lg"
          sx={{display:"flex", justifyContent:"end",  backgroundColor:"transparent"}}
          
        >
          <thead >
            <tr>
              <th style={{ backgroundColor: 'transparent' }}>From: </th>
              <th style={{ backgroundColor: 'transparent' }}>{fromDate}</th>
              <th style={{ backgroundColor: 'transparent' }}>To: </th>
              <th style={{ backgroundColor: 'transparent' }}>{toDate}</th>
            </tr>
          </thead>
        </Table>
      </Sheet>
      
      <HistoryTable rows={rows}></HistoryTable>
    </div>
  );
}