"use client";
import React, { use, useState } from "react";
import {
    Sheet,
    Table,
    Button,
    Typography,
    Box,
    Modal,
    ModalClose,
} from "@mui/joy";




export default function BugReport({ rows }) {
    const [openModal, setOpenModal] = useState(false);
    const [selectedBug, setSelectedBug] = useState(null);

    function count(column) {
        return rows.reduce((acc, row) => (row[column] == null ? acc : acc + 1), 0);
    }
    
    return (
        <Sheet sx={{ height: 500, width: "80%", overflow: "auto", margin: "auto" }}>
            <Typography level="h4" sx={{ mb: 2 }}>
            Errors from Postgres 
            </Typography>
            <Box></Box>
            <Table aria-label="table with sticky header" stickyHeader stickyFooter borderAxis="none" size="lg" stripe="odd">
            <thead>
                <tr>
                <th>Version</th>
                <th>Title</th>
                <th>Severity</th>
                <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {rows.map((row) => (
                <tr key={row.title}>
                    <td>{row.version || "N/A"}</td>
                    <td>{row.title || "N/A"}</td>
                    <td>{row.severity}</td>
                    <td>
                    <Button
                        onClick={() => {
                        setSelectedBug(row);
                        setOpenModal(true);
                        }}
                        style={{ background: "#4DE4FF", borderRadius: 18 }}
                    >
                        View Details
                    </Button>
                    </td>
                </tr>
                ))}
            </tbody>
            <tfoot>
                <tr>
                <th scope="row">Count non-null</th>
                <td>{count("title")}</td>
                <td>{count("severity")}</td>
                <td>{rows.length} Bugs</td>
                </tr>
            </tfoot>
            </Table>

            <Modal
            open={openModal}
            onClose={() => setOpenModal(false)}
            sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}
            >
            <Sheet>
                <ModalClose onClick={() => setOpenModal(false)} />
                <Typography level="h4" gutterBottom>
                {selectedBug?.title || "Bug Details"}
                </Typography>
                <Typography>{selectedBug?.text || "No additional details available."}</Typography>
            </Sheet>
            </Modal>
        </Sheet>
    );
}

