'use client'
import * as React from 'react';
import {Input, Typography, Button} from '@mui/joy';
import {CloseRounded, PlayArrowRounded} from "@mui/icons-material";

const SQLancerCLIInput = ({ onSubmit }) => {

    const [command, setCommand] = React.useState('');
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

    const handleSubmit = (event) => {
        event.preventDefault();
        changeButtonDesign();
        onSubmit(command);
    }

    return (
        <form onSubmit={handleSubmit}>
            <Input
                sx={{
                    '--Input-decoratorChildHeight': '45px' ,
                    fontFamily: "code",
                    width: "70vw",
                    '--Input-focusedThickness': '0',
                }}
                color={"neutral"}
                placeholder={"--help"}
                variant={"plain"}
                size={"lg"}
                value={command}
                onChange={(event) => setCommand(event.target.value)}
                startDecorator={
                    <Typography
                        level={"title-lg"}
                        borderRadius={"sm"}
                        sx = {{
                            fontFamily: "code",
                            fontStyle: "italic"
                        }}
                    >
                        sqlancer
                    </Typography>
                }
                endDecorator={
                    <Button
                        type={"submit"}
                        variant={"solid"}
                        color={buttonDetails.color}
                        size={"lg"}
                        sx={{ borderTopLeftRadius: 0, borderBottomLeftRadius: 0 }}
                    >
                        {buttonDetails.text}
                        {isRunning ?  <CloseRounded/> : <PlayArrowRounded/> }
                    </Button>
                }
            />

        </form>
    )
}

export default SQLancerCLIInput;