'use client'

import React, { useState, useEffect } from "react";
import BugReport from "@/app/components/history/BugReport";
import { useSearchParams } from "next/navigation";


export default function Home(filePaths) {

    const searchParams = useSearchParams();
    const filePath = searchParams.get("filePath");

    const [rows, setRows] = useState([]);
    
    const filenames = ["/data/logFiles/postgres/database3.json", "/data/logFiles/postgres/database9.json"]

    const fetchJsonFiles = async () => {
        const jsonPromises = filenames.map((file) =>
            fetch(file).then((res) => res.json())
    
        );
        const jsonFiles = await Promise.all(jsonPromises);
        setRows(jsonFiles);
    };

    const fetchFile = async () => {
        try {
            const response = await fetch(filePath);
            const json = await response.json();
            setRows(json.bugs)
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        async function fetchData() {
            try {
                fetchFile();
            } catch (error) {
                console.error("Error fetching data:", error);
            }
        }

        fetchData();

    }, []);

    function count(column) {
        return rows.reduce((acc, row) => row[column] == null ? acc : acc + 1, 0);
    }

    return (
        <div>
        {filePath} //for testing purposes, remove after done
        <BugReport rows={rows}></BugReport>
        </div>
    );
}
