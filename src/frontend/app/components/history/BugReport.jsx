"use client";
import React, {useState} from "react";
import {
    Table,
    Button,
    Typography,
    Box,
    Modal,
    ModalClose, ModalDialog, DialogTitle, DialogContent,
} from "@mui/joy";


export default function BugReport({rows}) {
    const [openModal, setOpenModal] = useState(false);
    const [selectedBug, setSelectedBug] = useState(null);

    function count(column) {
        return rows.reduce((acc, row) => (row[column] == null ? acc : acc + 1), 0);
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
                    <th>Version</th>
                    <th>Severity</th>
                    <th style={{width:'60%'}}>Title</th>
                    <th>Actions</th>
                </tr>
                </thead>
                <tbody>
                {rows.map((row, index) => (
                    <tr key={index}>
                        <td>{row.version || "N/A"}</td>
                        <td>{row.severity}</td>
                        <td>{row.title || "N/A"}</td>
                        <td>
                            <Button
                                onClick={() => {
                                    setSelectedBug(row);
                                    setOpenModal(true);
                                }}
                                variant={"soft"}
                                color={"neutral"}
                                sx={{
                                    borderRadius: "xl"
                                }}
                            >
                                View Details
                            </Button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </Table>

            <Modal
                open={openModal}
                onClose={() => setOpenModal(false)}
                sx={{
                    padding: "6vw",
                    overflow: "auto",
                }}
            >
                <ModalDialog
                    variant={"plain"}
                >
                    <ModalClose onClick={() => setOpenModal(false)}/>
                    <DialogTitle>{selectedBug?.title || "Bug Details"}</DialogTitle>
                    <DialogContent
                        sx={{lineHeight: 2}}
                    >
                        {selectedBug?.text
                            ? selectedBug.text.split("\n").map((line, index) => (
                                <React.Fragment key={index}>
                                    {line}
                                    <br/>
                                </React.Fragment>
                            ))
                            : "No additional details available."}
                    </DialogContent>
                </ModalDialog>
            </Modal>
        </Box>
    );
}

