"use client"

import Documentation from "components/documentation/Documentation";
import {useEffect, useState} from "react";
import {Select, Option, Stack, Typography, Divider, Switch, Chip} from "@mui/joy";
import matter from "gray-matter";
import DeveloperModeIcon from '@mui/icons-material/DeveloperMode';
import PersonIcon from '@mui/icons-material/Person';

const DocumentationPage = () => {

    const [ docList, setDocList ] = useState([]);
    const [ selected, setSelected ] = useState("")
    const [ currentDoc, setCurrentDoc ] = useState({
        title: "",
        text: "",
        tags: []
    })
    const [ isUserGuide, setIsUserGuide ] = useState(true);
    const [ currentDocList, setCurrentDocList ] = useState([])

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
                tags: data.tags || [],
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
                const { title, tags } = await readFile(file);
                return { file: file, title: title, tags: tags};
            }));

            setDocList(docs)
            setCurrentDocList(docs.filter(x => x.tags.includes("User_Guide")))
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

    const changeDocList = () => {
        setCurrentDoc({
            title: "",
            text: "",
            tags: []
        })
        if (isUserGuide) {
            setCurrentDocList(docList.filter(x => x.tags.includes("User_Guide")))
        } else {
            setCurrentDocList(docList.filter(x => x.tags.includes("Developer_Guide")))
        }
    }

    useEffect(() => {
        changeDocList()
    }, [isUserGuide])

    return (
        <Stack
            spacing={2}
        >
            <Stack
                direction={"row"}
                spacing={2}
                sx={{
                    justifyContent: "flex-start",
                    alignItems: "center",
                }}
            >
                <Stack
                    direction={"row"}
                    spacing={0.5}
                    sx={{
                        alignItems: "center",
                    }}
                >
                    <Typography level={"body-lg"}>
                        You are currently viewing the
                    </Typography>
                    <Typography level={"title-lg"}
                                color={isUserGuide ? "success" : "danger"}>
                        {isUserGuide ? "User" : "Developer"}  Guide.
                    </Typography>
                </Stack>

                <Switch size="lg"
                        variant="solid"
                        checked={isUserGuide}
                        onChange={event => setIsUserGuide(event.target.checked)}
                        endDecorator={<PersonIcon color={"success"}/>}
                        startDecorator={<DeveloperModeIcon color={"danger"}/>}
                        color={isUserGuide ? "success" : "danger"}
                />

            </Stack>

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
                    sx={{ flexGrow: 1 }}
                    placeholder="Choose one…"
                    variant="solid"
                    value={selected}
                    color={isUserGuide ? "success" : "danger"}
                    onChange={(event, newValue) => setSelected(newValue)}
                >
                    {currentDocList.map(item => (
                        <Option key={item.title}
                                value={item.file}>
                            {item.title}
                        </Option>))}
                </Select>
            </Stack>

            <Divider/>

            <Stack
                direction={"row"}
                spacing={1}
                sx={{
                    justifyContent: "space-between",
                    alignItems: "center",
                }}
            >
                <Typography level={"bigHeading"}
                            color={isUserGuide ? "success" : "danger"}
                >
                    {currentDoc.title}
                </Typography>
                <Stack
                    direction={"row"}
                    spacing={1}
                    sx={{
                        alignItems: "center",
                    }}
                >
                    {currentDoc.tags.map(tag => <Chip key={tag} color={isUserGuide ? "success" : "danger"}>{tag}</Chip>)}
                </Stack>
            </Stack>

            <Documentation markdown={currentDoc.description}/>
        </Stack>)

}

export default DocumentationPage;