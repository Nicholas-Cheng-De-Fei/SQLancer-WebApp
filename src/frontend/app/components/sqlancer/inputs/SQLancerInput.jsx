import SQLancerDatabaseInput from "components/sqlancer/inputs/SQLancerDatabaseInput";
import SQLancerDatabaseOptions from "components/sqlancer/inputs/SQLancerDatabaseOptions";
import SQLancerGlobalOptions from "components/sqlancer/inputs/SQLancerGlobalOptions";
import React, {useState} from "react";
import {Button, Stack} from "@mui/joy";
import {CloseRounded, PlayArrowRounded, Delete} from "@mui/icons-material";
import SQLancerSelectedCommand from "components/sqlancer/inputs/SQLancerSelectedCommand";

const SQLancerInput = ({setDbmsInMain, commandOptions, reset0ptions,
                           changeDbmsOptions, changeGlobalOptions, runJava}) => {
    const [isRunning, setIsRunning] = React.useState(false);
    const [buttonDetails, setButtonDetails] = React.useState({
        color: "primary",
        text: "Run"
    });

    const changeButtonDesign = () => {
        if (isRunning) {
            setIsRunning(false);
            setButtonDetails({
                color: "primary",
                text: "Run"
            })
        } else {
            setIsRunning(true);
            setButtonDetails({
                color: "danger",
                text: "Stop"
            })
        }
    }

    const onClick = (event) => {
        event.preventDefault();
        changeButtonDesign();
        runJava();
    }

    return (
        <Stack direction={"column"} spacing={2}>
            {
                isRunning
                    ? <div/>
                    : <Stack direction={"column"} spacing={2}>
                        <SQLancerDatabaseInput setDbmsInMain={setDbmsInMain} changeOptions={changeGlobalOptions}/>
                        <Stack direction={"row"}
                               useFlexGap
                               spacing={2}
                               sx={{
                                   flexWrap: "wrap",
                                   justifyContent: "flex-start",
                                   width: "70vw",
                                   alignItems: "stretch"
                               }}>
                            <SQLancerDatabaseOptions dbms={commandOptions.dbms} changeOptions={changeDbmsOptions}/>
                            <SQLancerGlobalOptions changeOptions={changeGlobalOptions}/>
                            <Button onClick={reset0ptions}
                                    size={"lg"}
                                    variant={"outlined"}
                                    color={"neutral"}
                                    startDecorator={<Delete/>}
                            >
                                Reset Options
                            </Button>
                        </Stack>
                    </Stack>

            }

            <SQLancerSelectedCommand commandOptions={commandOptions}/>
            <Button
                type={"button"}
                variant={"solid"}
                color={buttonDetails.color}
                size={"lg"}
                onClick={onClick}
            >
                {buttonDetails.text}
                {isRunning ?  <CloseRounded/> : <PlayArrowRounded/> }
            </Button>
        </Stack>

    )
}

export default SQLancerInput