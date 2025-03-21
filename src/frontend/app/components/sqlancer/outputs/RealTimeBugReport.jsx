'use client';

import React, {useEffect, useState} from "react";
import BugTable from "components/history/BugTable";

const RealTimeBugReport = ( { filename } )  => {
    const [data, setData] = useState({ bugs: [] });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {

        const fetchBugs = async () => {
            try {
                if (filename.length === 0) {
                    return;
                }

                const latestResponseFilePath = "/data/" + filename;
                const response = await fetch(latestResponseFilePath);
                const json = await response.json();

                setData({ dbms: json.dbms, bugs: json.bugs ? json.bugs: []});

            } catch (error) {
                console.error("Error fetching data:", error);
                setError(error.message);
                setData({ bugs: [] });
            } finally {
                setLoading(false);
            }
        };

        // Run fetchBugs every 5 seconds
        const intervalId = setInterval(fetchBugs, 5000);

        // Cleanup on unmount
        return () => clearInterval(intervalId);

    }, [filename]);

    if (loading) return <div>Loading bugs...</div>;
    if (error) return <div>Error: {error}</div>;

    return <BugTable data={data} />;
}

export default RealTimeBugReport;
