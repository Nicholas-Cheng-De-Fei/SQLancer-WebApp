import {Box, Card, List, ListItem, ListItemContent, ListItemDecorator, Stack, Typography} from "@mui/joy";
import React from "react";

const BugReportPDF = ({ row, index}) => {
    console.log(index, row)
    return (
        <Stack
            direction={"column"}
            spacing={1}
        >
            <Stack
                direction={"column"}
                spacing={0}
            >
                <Typography level="h2">
                    Bug {index + 1}:
                </Typography>
                <Typography level="title-lg">
                    {row.title}
                </Typography>
            </Stack>

            <Card>
                <Stack
                    direction={"column"}
                    spacing={0}
                >
                    <Typography level="title-md">
                        More details on the error:
                    </Typography>
                    <Typography level="body-md">
                        {row.text}
                    </Typography>
                </Stack>
            </Card>

            <Card>
                <Stack
                    direction={"column"}
                    spacing={0}
                >
                    <Typography level="title-md">
                        Queries:
                    </Typography>
                    <List>
                        {row?.sql_statements
                            ? row.sql_statements.map((line, index) => (
                                <ListItem key={index}>
                                    <ListItemDecorator
                                        sx={{alignSelf: "flex-start"}}
                                    >
                                        {index}
                                    </ListItemDecorator>
                                    <ListItemContent
                                        sx={{alignSelf: "flex-start"}}
                                    >
                                        <Typography sx={{
                                            fontFamily: "code"}}
                                        >
                                            {line}
                                        </Typography>
                                    </ListItemContent>
                                </ListItem>
                            ))
                            : "No additional details available."}
                    </List>
                </Stack>
            </Card>
        </Stack>
    )
}

export default BugReportPDF;