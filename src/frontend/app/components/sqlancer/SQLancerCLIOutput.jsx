'use client'
import * as React from 'react';
import {Box, Typography} from '@mui/joy';

const SQLancerCLIOutput = ({output}) => {

    return (
        <Box
            variant={"soft"}
            color={"neutral"}
            sx= {{
                borderRadius: "20px",
                backgroundColor: "neutral.softBg",
                width: "500px",
                height: "300px",
                padding: "10px",
                paddingLeft: "20px",
                paddingRight: "20px",
                overflow: "scroll"
            }}
        >
                <Typography
                    level={"body-md"}
                    color={"success"}
                    sx = {{
                        fontFamily: "monospace"
                    }}
                >
                    // CLI output
                </Typography>
                <pre>
                    <Typography
                        level={"body-sm"}
                        sx = {{
                            fontFamily: "monospace"
                        }}
                    >
                        { output }
                    </Typography>
                </pre>
        </Box>
    )
}

export default SQLancerCLIOutput;