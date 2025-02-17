"use client"

import {Select, Option, Stack, Input, Chip} from "@mui/joy";
import options from "data/options/dbmsOptions.json"
import {useEffect, useState} from "react";
import InputItem from "components/sqlancer/inputs/InputItem";

const SQLancerDatabaseInput = ({setDbmsInMain, changeOptions}) => {
    const dbmsList = Object.keys(options)
    const [dbms, setDbms] = useState(dbmsList[0])
    const [dbmsOptions, setDbmsOptions] = useState(
        {port: -1, host: "localhost"}
    )

    useEffect(() => {
        setDbmsInMain(dbms)
    }, [dbms]);

    const changeDbms = (newDBMS) => {
        setDbms(newDBMS);
        setDbmsOptions({
            port: options[newDBMS].default_port,
            host: options[newDBMS].default_host
        });
        setDbmsInMain(newDBMS)
    }

    return (
        <Stack
            direction={"row"}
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
                value={dbms}
                onChange={(event, newValue) => changeDbms(newValue)}
            >
                {
                    dbmsList.map(item => {
                        return <Option value={item} key={item}>{item}</Option>
                    })
                }
            </Select>
            <Stack direction={"row"}
                   spacing={1}>
                <Chip
                variant={"solid"}
                >
                    Host
                </Chip>
                <Input
                    size={"sm"}
                    placeholder={dbmsOptions.host}
                    onChange={(event) => changeOptions("host", event.target.value)}
                />
            </Stack>

            <Stack direction={"row"}
            spacing={1}>
                <Chip
                    variant={"solid"}
                >
                    Port
                </Chip>
                <Input
                    size={"sm"}
                    placeholder={dbmsOptions.port}
                    onChange={(event, newValue) => changeOptions("port", event.target.value)}
                />
            </Stack>
        </Stack>

    )
}

export default SQLancerDatabaseInput;