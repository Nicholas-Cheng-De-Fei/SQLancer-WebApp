import React, { useEffect, useState } from "react";
import { GraphStatistics } from "components/sqlancer/outputs/GraphStatistics";

const GraphStatisticsFromLog = ({ data, showOptions= true }) => {
    const [parsedEntriesArray, setParsedEntriesArray] = useState([]);

    useEffect(() => {
        // console.log(data);
        if (data['execution_date_time'] != "-") {
            const newEntry = data;

            if (newEntry && Object.keys(newEntry).length !== 0) {
                setParsedEntriesArray(prevEntries => {
                    const isDuplicate = prevEntries
                        .some(entry => entry.execution_date_time?.getTime() === newEntry.execution_date_time?.getTime()); // Check for duplicate dates
                    if (isDuplicate) {
                        // console.log("Duplicate entry detected, not adding to chart.");
                        return prevEntries; // Return existing entries without adding duplicate
                    }
                    const updatedEntries = [...prevEntries, newEntry];
                    if (prevEntries.length > 0 && // There exist a previous graph
                        Math.abs(newEntry.execution_date_time - prevEntries[prevEntries.length - 1].execution_date_time) > 8000) {// Diff between last entry and current entry > 8 seconds
                        return [newEntry];
                    }
                    return updatedEntries.filter(entry => entry !== null);
                });
            }
        }
    }, [data]);

    // console.log(parsedEntriesArray)
    return (
        parsedEntriesArray.length > 0
            ? <GraphStatistics parsedEntriesArray={parsedEntriesArray} showOptions={showOptions} />
            : null
    )
}

export default GraphStatisticsFromLog;