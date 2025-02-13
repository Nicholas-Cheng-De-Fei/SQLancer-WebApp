'use client'
import * as React from 'react';
import {
    Accordion,
    AccordionDetails,
    AccordionGroup,
    AccordionSummary,
    Box,
    Typography
} from '@mui/joy';
import TerminalIcon from "@mui/icons-material/Terminal"
import { useTheme } from '@mui/joy/styles';

const SQLancerCLIOutput = ({output}) => {
    return (
        <AccordionGroup
            size={"lg"}
            sx={{
                backgroundColor: "background.surface",
                width: "70vw",
                borderRadius: 'lg',
                overflow: "scroll",
            }}
        >
            <Accordion
                transition="0.2s"
                size={"md"}
                sx={{
                    overflow: "scroll",
                }}
            >
                <AccordionSummary
                >
                    <TerminalIcon/> View CLI Output

                </AccordionSummary>
                <AccordionDetails>
                    <Box
                        color={"neutral"}
                        sx={{
                            height: "300px",
                            marginLeft: "20px",
                            marginRight: "20px",
                            overflow: "scroll"
                        }}
                    >
                        <pre>
                <Typography
                    level={"body-sm"}
                    sx={{
                        fontFamily: "code",
                        width: "90%"
                    }}
                >
                {output}
            </Typography>
            </pre>

                    </Box>
                </AccordionDetails>
            </Accordion>
        </AccordionGroup>
    )
}

export default SQLancerCLIOutput;