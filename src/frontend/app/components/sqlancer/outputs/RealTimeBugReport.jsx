'use client';

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import BugTable from "components/history/BugTable";

export default function Home({ latestReportFileName }) {
    return (
        <Suspense fallback={<div>Loading report...</div>}>
            <ViewReport latestReportFileName={latestReportFileName}/>
        </Suspense>
    );
}

async function readDir() {

    const files = await fetch(`/api/DirectoryReader?path=${"public/data"}`)
        .then((res) => res.json())
        .catch((error) => console.error('Error fetching files:', error));
    return files;
}

export function ViewReport({latestReportFileName}) {
    //const searchParams = useSearchParams();
    //const filePath = searchParams.get("filePath");

    const [data, setData] = useState({ bugs: [] });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {

        // async function getLatestFilePath() {
        //     const files = await readDir();
        //
        //     const jsonFiles = files
        //         .filter(file => file.match(/^\d{4}-\d{2}-\d{2}T\d{2}-\d{2}-\d{2}\.json$/))
        //         .sort((a, b) => b.localeCompare(a)); // Sort in descending order
        //
        //
        //     return latestReportFilePath
        // }
        //
        // const latestReportFilePath = getLatestFilePath()

        const latestReportFilePath = "/data/" + latestReportFileName

        if (!latestReportFilePath) {
            setError("No file path provided.");
            setLoading(false);
            return;
        }

        const fetchBugs = async () => {
            try {
                console.log(latestReportFilePath)
                const responseFilePath = await latestReportFileName;
                console.log(responseFilePath)


                setData({ bugs: Array.isArray(json.bugs) ? json.bugs : [] });
            } catch (error) {
                console.error("Error fetching data:", error);
                setError(error.message);
                setData({ bugs: [] });
            } finally {
                setLoading(false);
            }
        };

        fetchBugs();
    }, [latestReportFileName]);

    if (loading) return <div>Loading bugs...</div>;
    if (error) return <div>Error: {error}</div>;

    return <BugTable data={data.bugs} />;
}
