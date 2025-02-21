'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { Select, Option, Box, Stack, Button, Typography } from '@mui/joy';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
);

const METRICS = {
    totalThroughput: { label: 'Total Queries', color: 'rgb(75, 192, 192)' },
    averageThroughput: { label: 'Queries per Second', color: 'rgb(255, 99, 132)' },
    successfulStatements: { label: 'Successful Statements %', color: 'rgb(54, 162, 235)' },
    dbs: { label: 'Databases per Second', color: 'rgb(255, 206, 86)' },
    threadsShutDown: { label: 'Threads Shut Down', color: 'rgb(153, 102, 255)' }
};

const TIME_SCALES = {
    seconds: {
        label: 'Time',
        format: (date) => `${String(date.getUTCHours()).padStart(2, '0')}:${String(date.getUTCMinutes()).padStart(2, '0')}:${String(date.getUTCSeconds()).padStart(2, '0')}`
    },
    fullDate: {
        label: 'Datetime',
        format: (date) => date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' })
    }
};


function GraphStatistics({ data }) {
    const [selectedMetric, setSelectedMetric] = useState('totalThroughput');
    const [parsedEntriesArray, setParsedEntriesArray] = useState([]);
    const [selectedTimeScale, setSelectedTimeScale] = useState('seconds'); // Default time scale
    const chartRef = useRef(null); // Create a reference for the chart instance

    useEffect(() => {
        // Dynamically import the plugin only in the client environment
        import('chartjs-plugin-zoom').then((zoomPlugin) => {
            ChartJS.register(zoomPlugin.default);
        });
    }, []);

    useEffect(() => {
        console.log(data);
        if (data['date'] != "-") {
            // TODO: Setting of past entries in one array
            const newEntry = data;
            if (newEntry) {
                setParsedEntriesArray(prevEntries => {
                    const isDuplicate = prevEntries.some(entry => entry.date?.getTime() === newEntry.date?.getTime()); // Check for duplicate dates
                    if (isDuplicate) {
                        console.log("Duplicate entry detected, not adding to chart.");
                        return prevEntries; // Return existing entries without adding duplicate
                    }
                    const updatedEntries = [...prevEntries, newEntry];
                    return updatedEntries.filter(entry => entry !== null);
                });
            }
        }
    }, [data]);

    // const parseLogEntry = (response) => {
    //     const regex = /\[(.*?)\] Executed (.*?) queries \((.*?) queries\/s; (.*?)\/s dbs, successful statements: (.*?)%\)\.(.*)Threads shut down: (.*?)\./;
    //     const match = response.match(regex);

    //     if (!match) {
    //         return null;
    //     }

    //     try {
    //         return {
    //             date: new Date(match[1]),
    //             totalThroughput: parseInt(match[2], 10),
    //             averageThroughput: parseFloat(match[3]),
    //             dbs: parseFloat(match[4]),
    //             successfulStatements: parseFloat(match[5]),
    //             threadsShutDown: parseInt(match[6], 10)
    //         };
    //     } catch (error) {
    //         console.error("Error parsing data:", error);
    //         return null;
    //     }
    // };

    console.log("Parsed Entries Array:", parsedEntriesArray);

    const chartData =
        parsedEntriesArray.length > 0
            ? {
                labels: parsedEntriesArray.map((entry, index) => {
                    if (entry && entry.date instanceof Date && !isNaN(entry.date)) {
                        const formatFunction = TIME_SCALES[selectedTimeScale]?.format; // Safely access format function
                        if (formatFunction) {
                            return formatFunction(entry.date); // Use selected time scale format
                        } else {
                            console.error(
                                `Format function for time scale "${selectedTimeScale}" is undefined.`,
                            );
                            return `Time Point ${index + 1}`; // Fallback label if format function is missing
                        }
                    } else {
                        return `Time Point ${index + 1}`;
                    }
                }),
                datasets: [
                    {
                        label: METRICS[selectedMetric].label,
                        data: parsedEntriesArray.map((entry) => entry?.[selectedMetric] || 0),
                        borderColor: METRICS[selectedMetric].color,
                    },
                ],
            }
            : null;


    const handleResetZoom = () => {
        if (chartRef && chartRef.current) {
            chartRef.current.resetZoom();
        }
    };

    const options = {
        responsive: true,
        plugins: {
            legend: { position: 'top' },
            title: {
                display: true,
                text: 'SQLancer Execution Metrics'
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                title: {
                    display: true,
                    text: METRICS[selectedMetric].label
                }
            },
            x: {
                title: {
                    display: true,
                    text: 'Time'
                }
            }
        }
        ,
        elements: {
            line: {
                tension: 0.5, // Adjust line curve (0 for straight lines)
                borderWidth: 2, // Customize line width
                fill: false, // Disable filling area under the line
            },
            point: {
                radius: 5, // Hide points on the line (or adjust radius)
                hitRadius: 10, // Adjust point hit radius for tooltip interaction
            }
        },
        transitions: {
            zoom: {
                animation: {
                    duration: 1000,
                    easing: 'easeOutCubic'
                }
            }
        },
        plugins: {
            zoom: {
                pan: { enabled: true },
                drag: { enabled: true, threshold: 0 },
                zoom: {
                    wheel: {
                        enabled: true
                    },
                    pinch: {
                        enabled: true
                    },
                    mode: 'xy',
                },
                limits: { // Zoom limits configuration
                    x: { min: 'original', max: 'original', minRange: 1 },   // Limit x axis zoom to original bounds
                    y: { min: 0, max: 'original' }      // Limit y axis zoom from 0 to original bounds
                }
            }
        }
    };

    return (
        <Stack>
            {chartData === null ? (
                // Can add a message here?
                <Typography level={"title-lg"} > 
                  
                </Typography>
            ) :
                (
                    <Stack spacing={2} direction={"row"} alignItems="center">
                        <Stack spacing={1} direction={"column"} alignItems="center">
                            <Typography level={"title-lg"}>
                                Values (Y-axis):
                            </Typography>
                            <Select
                                value={selectedMetric}
                                onChange={(_, newValue) => setSelectedMetric(newValue)}
                                sx={{ width: "12vw", marginRight: 2 }}
                            >
                                {Object.entries(METRICS).map(([key, { label }]) => (
                                    <Option key={key} value={key}>{label}</Option>
                                ))}
                            </Select>

                            <Typography level={"title-lg"}>
                                Time (X-axis):
                            </Typography>
                            <Select
                                value={selectedTimeScale}
                                onChange={(_, newValue) => setSelectedTimeScale(newValue)}
                                sx={{ width: "12vw", marginRight: 2 }}
                            >
                                {Object.entries(TIME_SCALES).map(([key, { label }]) => (
                                    <Option key={key} value={key}>{label}</Option>
                                ))}
                            </Select>
                            <Button onClick={handleResetZoom}>Reset Zoom</Button> {/* Reset Zoom button */}
                        </Stack>
                        <Box sx={{ width: "70vw", height: "50vh" }}>
                            <Line options={options} data={chartData} ref={chartRef} />
                            {/* Attach ref to Line component */}
                        </Box>
                    </Stack>
                )}


        </Stack>
    );
}

export default GraphStatistics;