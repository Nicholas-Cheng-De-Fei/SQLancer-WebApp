'use client';

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import BugTable from "components/history/BugTable";

export default function Home() {
    return (
        <Suspense fallback={<div>Loading report...</div>}>
            <ViewReport />
        </Suspense>
    );
}

export function ViewReport() {
    const searchParams = useSearchParams();
    const filePath = searchParams.get("filePath");

    // figure out how to get the latest filePath

    const [data, setData] = useState({ bugs: [] });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!filePath) {
            setError("No file path provided.");
            setLoading(false);
            return;
        }

        const fetchBugs = async () => {
            try {
                const response = await fetch(filePath);
                if (!response.ok) throw new Error(`Failed to fetch data: ${response.statusText}`);

                const json = await response.json();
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
    }, [filePath]);

    if (loading) return <div>Loading bugs...</div>;
    if (error) return <div>Error: {error}</div>;

    return <BugTable data={data.bugs} />;
}
