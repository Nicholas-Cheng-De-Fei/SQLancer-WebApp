"use client";

import { Select, Option, Stack, Input, Chip } from "@mui/joy";
import { useEffect } from "react";
import { useTestOptions } from "@/app/contexts/testOptionsContext";
import options from "data/options/dbmsOptions.json";

const SQLancerDatabaseInput = ({ setDbmsInMain }) => {
    const dbmsList = Object.keys(options);

    // Get test options context
    const { commandOptions, setCommandOptions } = useTestOptions();

    // Extract dbms and dbmsOptions from context
    const { dbms, dbmsOptions } = commandOptions;

    // Update dbms in the main state when it changes
    useEffect(() => {
        if (dbms) {
            setDbmsInMain(dbms);
        }
    }, [dbms]);

    const changeDbms = (newDBMS) => {
        if (!newDBMS) return;

        // Update context state
        setCommandOptions(prev => ({
            ...prev,
            dbms: newDBMS,
            dbmsOptions: {}
        }));

        // Notify parent component
        setDbmsInMain(newDBMS);
    };

    const changeOptions = (name, value) => {
        setCommandOptions(prev => ({
            ...prev,
            dbmsOptions: {
                ...prev.dbmsOptions,
                [name]: value // Update port or host dynamically
            }
        }));
    };

    return (
        <Stack
            direction="row"
            spacing={1}
            sx={{
                justifyContent: "flex-start",
                alignItems: "center",
                width: "70vw",
                flexWrap: "wrap"
            }}
            useFlexGap
        >
            <Select
                placeholder="Choose one…"
                size="lg"
                variant="outlined"
                value={dbms || ""}
                onChange={(event, newValue) => changeDbms(newValue)}
            >
                {dbmsList.map(item => (
                    <Option value={item} key={item}>{item}</Option>
                ))}
            </Select>

            <Stack direction="row" spacing={1}>
                <Chip variant="solid">Host</Chip>
                <Input
                    size="sm"
                    value={dbmsOptions.host || ""}
                    onChange={(event) => changeOptions("host", event.target.value)} // Update host in context
                />
            </Stack>

            <Stack direction="row" spacing={1}>
                <Chip variant="solid">Port</Chip>
                <Input
                    size="sm"
                    value={dbmsOptions.port || ""}
                    onChange={(event) => changeOptions("port", event.target.value)} // Update port in context
                />
            </Stack>
        </Stack>
    );
};

export default SQLancerDatabaseInput;
