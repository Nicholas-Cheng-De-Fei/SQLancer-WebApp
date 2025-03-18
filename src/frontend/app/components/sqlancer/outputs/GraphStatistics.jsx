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
    total_query_count: { label: 'Total Query Count', color: 'rgb(75, 192, 192)' },
    throughput: { label: 'Throughput (queries/s)', color: 'rgb(255, 99, 132)' },
    success_percentage: { label: 'Successful Statements (%)', color: 'rgb(54, 162, 235)' },
    dbs: { label: 'Databases per Second', color: 'rgb(255, 206, 86)' },
    thread_shut_down_count: { label: 'Threads Shut Down', color: 'rgb(153, 102, 255)' }
};

const TIME_SCALES = {
    seconds: {
        label: "Time",
        format: (date) =>
            `${String(date.getHours()).padStart(2, "0")}:${String(
                date.getMinutes()
            ).padStart(2, "0")}:${String(date.getSeconds()).padStart(2, "0")}`,
    },
    fullDate: {
        label: "Datetime",
        format: (date) =>
            date.toLocaleDateString("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                hour12: false, // Disable 12-hour format
            }),
    },
};


export const GraphStatistics = ({ parsedEntriesArray, showOptions = true, selectedMetricDefault = ""}) => {
    const [selectedMetric, setSelectedMetric] = useState('total_query_count');
    const [selectedTimeScale, setSelectedTimeScale] = useState('seconds'); // Default time scale
    const chartRef = useRef(null); // Create a reference for the chart instance

    useEffect(() => {
        // Dynamically import the plugin only in the client environment
        import('chartjs-plugin-zoom').then((zoomPlugin) => {
            ChartJS.register(zoomPlugin.default);
        });
    }, []);

    useEffect(() => {
        if (!showOptions) {
            setSelectedMetric(selectedMetricDefault);
        }
    }, []);

    // console.log("Parsed Entries Array:", parsedEntriesArray);

    const chartData =
        parsedEntriesArray.length > 0
            ? {
                labels: parsedEntriesArray.map((entry, index) => {
                    if (entry && new Date(entry.execution_date_time) instanceof Date) {
                        const formatFunction = TIME_SCALES[selectedTimeScale]?.format; // Safely access format function

                        if (formatFunction) {
                            return formatFunction(new Date(entry.execution_date_time)); // Use selected time scale format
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
            },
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
        },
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
    };

    return (
        <Stack sx={{ maxWidth: "70vw" }}>
            {chartData === null ? (
                // Can add a message here?
                <Typography level={"title-lg"} >

                </Typography>
            ) :
                (
                    <Stack spacing={2} direction={"row"} alignItems="center">
                        {showOptions ? <Stack spacing={1} direction={"column"} alignItems="center">
                            <Typography level={"title-lg"}>
                                Values (Y-axis):
                            </Typography>
                            <Select
                                value={selectedMetric}
                                onChange={(_, newValue) => setSelectedMetric(newValue)}
                                sx={{width: "12vw", marginRight: 2}}
                            >
                                {Object.entries(METRICS).map(([key, {label}]) => (
                                    <Option key={key} value={key}>{label}</Option>
                                ))}
                            </Select>

                            <Typography level={"title-lg"}>
                                Time (X-axis):
                            </Typography>
                            <Select
                                value={selectedTimeScale}
                                onChange={(_, newValue) => setSelectedTimeScale(newValue)}
                                sx={{width: "12vw", marginRight: 2}}
                            >
                                {Object.entries(TIME_SCALES).map(([key, {label}]) => (
                                    <Option key={key} value={key}>{label}</Option>
                                ))}
                            </Select>
                            <Button onClick={handleResetZoom}>Reset Zoom</Button> {/* Reset Zoom button */}
                        </Stack> : <div/>}
                        <Box sx={{ width: "70vw"}}>
                            <Line options={options} data={chartData} ref={chartRef} />
                            {/* Attach ref to Line component */}
                        </Box>
                    </Stack>
                )}


        </Stack>
    );
}

export default GraphStatistics;

