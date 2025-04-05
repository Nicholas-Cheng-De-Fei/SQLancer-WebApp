"use client";
import React, {useState} from "react";
import {
    Table,
    Button,
    Box,
    Modal,
    ModalClose,
    ModalDialog,
    DialogTitle,
    DialogContent,
    Stack,
    Chip,
    Typography,
    Divider,
    List,
    ListItem,
    ListItemDecorator, ListItemContent,
} from "@mui/joy";
import ContentPasteIcon from '@mui/icons-material/ContentPaste';
import {useTestOptions} from "@/app/contexts/testOptionsContext";
import {useRouter} from "next/navigation";
import Documentation from "components/documentation/Documentation";

export default function BugReport({rows}) {
    const [openErrorModal, setOpenErrorModal] = useState(false);
    const [openQueryModal, setOpenQueryModal] = useState(false);
    const [selectedBug, setSelectedBug] = useState(null);
    const [openAnalysisModal, setOpenAnalysisModal] = useState(false);
    const { setCommandOptions } = useTestOptions();
    const router = useRouter();

    const replicateTest = () => {
        const newOptions = {
            dbms: selectedBug.dbms,
            dbmsOptions: {},
            globalOptions: {"random-seed": selectedBug.seed }
        };

        setCommandOptions(newOptions);
        router.push("/pages/dashboard")
    }
    return (
        <Box
            variant={"plain"}
            sx={{
                maxHeight: "60vh",
                overflow: "auto",
                margin: "auto"
            }}
        >

            <Table
                aria-label="table with sticky header"
                stickyHeader
                borderAxis="xBetween"
                size="lg"
                variant={"plain"}
            >
                <thead>
                <tr>
                    <th>Severity</th>
                    <th style={{width:'40%'}}>Title</th>
                    <th style={{width:'40%'}}>Actions</th>
                </tr>
                </thead>
                <tbody>
                {rows.map((row, index) => (
                    <tr key={index}>
                        <td>{row.severity}</td>
                        <td>{row.title ? (row.title.length > 50 ? row.title.slice(0, 50) + "..." : row.title) : "N/A"}</td>
                        <td>
                            <Stack direction={"row"} spacing={1}>
                            <Button
                                onClick={() => {
                                    setSelectedBug(row);
                                    setOpenErrorModal(true);
                                }}
                                variant={"soft"}
                                color={"neutral"}
                                sx={{
                                    borderRadius: "xl"
                                }}
                            >
                                View Error
                            </Button>
                            <Button
                                onClick={() => {
                                    setSelectedBug(row);
                                    setOpenQueryModal(true);
                                }}
                                variant={"soft"}
                                color={"neutral"}
                                sx={{
                                    borderRadius: "xl"
                                }}
                            >
                                View SQL Statements
                            </Button>
                            <Button
                                onClick={() => {
                                    setSelectedBug(row);
                                    setOpenAnalysisModal(true);
                                }}
                                variant={"soft"}
                                color={"neutral"}
                                sx={{
                                    borderRadius: "xl"
                                }}
                            >
                                AI Analysis
                             </Button>
                            </Stack>
                        </td>
                    </tr>
                ))}
                </tbody>
            </Table>

            <Modal
                open={openErrorModal}
                onClose={() => setOpenErrorModal(false)}
                sx={{
                    padding: "6vw",
                    overflow: "auto",
                }}
            >
                <ModalDialog
                    variant={"plain"}
                >
                    <ModalClose onClick={() => setOpenErrorModal(false)}/>
                    <DialogTitle>{selectedBug?.title || "Bug Details"}</DialogTitle>
                    <DialogContent
                        sx={{lineHeight: 1.5}}
                    >
                        {selectedBug?.text
                            ? selectedBug.text.split("\n").map((line, index) => (
                                <React.Fragment key={index}>
                                    <Typography sx={{
                                        fontFamily: "code"}}
                                    >
                                    {line}
                                    </Typography>
                                </React.Fragment>
                            ))
                            : "No additional details available."}
                    </DialogContent>
                </ModalDialog>
            </Modal>

            <Modal
                open={openQueryModal}
                onClose={() => setOpenQueryModal(false)}
                sx={{
                    padding: "6vw",
                    overflow: "auto",
                }}
            >
                <ModalDialog
                    variant={"plain"}
                >
                    <ModalClose onClick={() => setOpenQueryModal(false)}/>
                    <DialogTitle>
                        SQL Statements
                    </DialogTitle>
                    <DialogContent
                        sx={{lineHeight: 1.5}}
                    >
                        <Stack spacing={2}
                               direction={"row"}
                               sx={{
                                   justifyContent: "space-between",
                                   alignItems: "center",
                               }}
                        >
                            <Stack spacing={2}
                                   direction={"row"}>
                                <Typography level={"title-md"}>
                                    Seed:
                                </Typography>
                                <Chip>
                                    {selectedBug?.seed ? selectedBug.seed : "-"}
                                </Chip>
                            </Stack>

                            <Stack spacing={2} direction={"row"}>
                                <Button
                                    color={"neutral"}
                                    variant={"outlined"}
                                    onClick={replicateTest}
                                    startDecorator={<ContentPasteIcon/>}
                                >
                                    Rerun Test with Seed
                                </Button>
                                <Button
                                    color={"neutral"}
                                    variant={"outlined"}
                                    onClick={() => {
                                        navigator.clipboard.writeText(selectedBug.sql_statements.join("\n"))
                                    }}
                                    startDecorator={<ContentPasteIcon/>}
                                >
                                    Copy to Clipboard
                                </Button>
                            </Stack>

                        </Stack>

                        <List>
                            {selectedBug?.sql_statements
                                ? selectedBug.sql_statements.map((line, index) => (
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

                    </DialogContent>
                </ModalDialog>
            </Modal>
            <Modal
                open={openAnalysisModal}
                onClose={() => setOpenAnalysisModal(false)}
                sx={{
                    padding: "6vw",
                    overflow: "auto",
                }}
            >
                <ModalDialog variant={"plain"}
                >
                    <ModalClose onClick={() => setOpenAnalysisModal(false)} />
                    <DialogTitle>AI Analysis</DialogTitle>
                    <DialogContent sx={{
                        lineHeight: 1.5 }}
                    >
                        {selectedBug?.ai_analysis ? (
                            <Documentation markdown={selectedBug.ai_analysis} />
                        ) : (
                            "AI analysis is not available for this bug."
                        )}
                    </DialogContent>
                </ModalDialog>
            </Modal>

        </Box>
    );
}

