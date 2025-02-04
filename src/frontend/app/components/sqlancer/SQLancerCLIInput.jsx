'use client'
import * as React from 'react';
import {Input, Typography, Button} from '@mui/joy';

const SQLancerCLIInput = ({onSubmit}) => {

    const [command, setCommand] = React.useState('');

    const handleSubmit = (event) => {
        event.preventDefault();
        // TODO: Integrate with CLI output window
        var output = "sqlancer " + command;
        console.log(output);
        onSubmit(output)
    }

    return (
        <form onSubmit={handleSubmit}>
            <Input
                sx={{
                    '--Input-decoratorChildHeight': '45px' ,
                    fontFamily: "monospace",
                    width: "500px"
            }}
                color={"neutral"}
                placeholder={"--help"}
                variant={"soft"}
                size={"lg"}
                value={command}
                onChange={ (event) => setCommand(event.target.value)}
                startDecorator={
                    <Typography
                        color="neutral"
                        level={"title-lg"}
                        sx = {{
                            fontFamily: "monospace"
                        }}
                    >
                        sqlancer
                    </Typography>
                }
                endDecorator={
                    <Button
                        type={"submit"}
                        variant={"solid"}
                        color={"neutral"}
                        size={"lg"}
                        sx={{ borderTopLeftRadius: 0, borderBottomLeftRadius: 0 }}
                    >
                        Run
                    </Button>
                }
            />

        </form>
    )
}

export default SQLancerCLIInput;