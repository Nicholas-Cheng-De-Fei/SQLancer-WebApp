"use client"

import Documentation from "components/documentation/Documentation";
import {useEffect, useState} from "react";
import {Select, Option, Stack, Typography, Divider} from "@mui/joy";
import matter from "gray-matter";

const DocumentationPage = () => {

    const [ docList, setDocList ] = useState([]);
    const [ selected, setSelected ] = useState("")
    const [ currentDoc, setCurrentDoc ] = useState({
        title: "",
        text: "",
    })

    async function readDir(filePath) {
        const files = await fetch(`/api/DirectoryReader?path=${filePath}`)
            .then((res) => res.json())
            .catch((error) => console.error('Error fetching files:', error));
        return files;
    }

    async function readFile(file) {
        const filePath = "/docs/" + file;

        try {
            const response = await fetch(filePath);
            if (!response.ok) throw new Error(`Failed to fetch ${filePath}`);
            const markdownContent = await response.text();
            const { data, content } = matter(markdownContent);

            return {
                title: data.title || file,
                description: content,
            };
        } catch (error) {
            console.log(error)
        }
    }

    useEffect( () => {
        async function fetchData() {
            const records = await readDir("public/docs/");
            const markdownFiles = records.filter(record => record.endsWith(".md"));

            const docs = await Promise.all(markdownFiles.map(async (file) => {
                const { title } = await readFile(file);
                return { file: file, title: title };
            }));

            console.log(docs);

            setDocList(docs)
        }
        fetchData();
    }, []);

    useEffect( () => {
        if (!selected) return;

        async function fetchFile() {
            const docData = await readFile(selected);
            setCurrentDoc(docData);
        }

        fetchFile();
    }, [selected])

    return (
        <Stack
            spacing={2}
        >
            <Stack
                direction={"row"}
                spacing={2}
                sx={{
                    justifyContent: "space-between",
                    alignItems: "center",
                }}
            >
                <Typography level={"title-lg"}>
                    Select article here:
                </Typography>
                <Select
                    sx={{minWidth: "50vw"}}
                    placeholder="Choose one…"
                    variant="outlined"
                    value={selected}
                    onChange={(event, newValue) => setSelected(newValue)}
                >
                    {docList.map(item => (
                        <Option key={item.title}
                                value={item.file}>
                            {item.title}
                        </Option>))}
                </Select>
            </Stack>

            <Divider/>

            <Documentation markdown={currentDoc.description}/>
        </Stack>)

}

export default DocumentationPage;