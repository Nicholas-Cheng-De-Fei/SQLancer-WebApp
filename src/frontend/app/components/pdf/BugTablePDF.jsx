'use client'

import {Box, Stack, Typography} from "@mui/joy";
import BugReportPDF from "components/pdf/BugReportPDF";

export default function BugTablePDF({ data }) {

    const rows = data.bugs;

    return (
        <Box
            sx={{
                backgroundColor: "transparent",
            }}
        >
            <Stack
                direction={"column"}
                spacing={1}
            >
                <Typography level={"h1"}>
                    Bugs found
                </Typography>

                <Typography level={"title-lg"}
                            variant={"outlined"}
                            padding={3}
                            color={"primary"}
                >
                    Total bugs found: {rows.length}
                </Typography>

                {rows.map((value, index) => (
                    <Box sx={{breakAfter: true}} key={index}>
                        <BugReportPDF index={index} row={value}/>
                    </Box>

                ))}

            </Stack>
        </Box>
    );
}
