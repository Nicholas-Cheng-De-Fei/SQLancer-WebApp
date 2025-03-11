'use client'
import React, {useState, useEffect} from "react";
import {Table, Box} from '@mui/joy';

export default function FileForReferenceReadDB({filePath}) {

    const [files, setFiles] = useState([]);

    useEffect(() => {
        fetch(`/api/DirectoryReader?path=${filePath}`)
            .then((res) => res.json())
            .then((data) => setFiles(data))
            .catch((error) => console.error('Error fetching files:', error));
    }, []);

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
                    <th>File names</th>
                </tr>
                </thead>
                <tbody>
                {files.map((row, index) => (
                    <tr key={index}>
                        <td>{row}</td>
                    </tr>
                ))}
                </tbody>
            </Table>
        </Box>
    );
}