'use client';

import React, {useEffect, useState} from "react";
import BugTable from "components/history/BugTable";

const RealTimeBugReport = ( { filename } )  => {
    const [data, setData] = useState({ bugs: [] });
    const [error, setError] = useState(null);

    useEffect(() => {

        const fetchBugs = async () => {
            try {
                // For when SQLancer is not running
                if (filename.length === 0) {
                    return;
                }

                // Construct filepath and get json
                const latestResponseFilePath = "/data/" + filename;
                const response = await fetch(latestResponseFilePath);
                const json = await response.json();

                // Set data retrieved from json
                setData({ dbms: json.dbms, bugs: json.bugs ? json.bugs: []});

            } catch (error) {
                console.error("Error fetching data:", error);
                setError(error.message);
                setData({ bugs: [] });
            }
        };

        // Run fetchBugs every 5 seconds
        const intervalId = setInterval(fetchBugs, 5000);

        // Cleanup
        return () => clearInterval(intervalId);

    }, [filename]);

    return <BugTable data={data} />;
}

export default RealTimeBugReport;
