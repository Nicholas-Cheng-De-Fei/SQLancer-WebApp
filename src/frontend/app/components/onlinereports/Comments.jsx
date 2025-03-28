'use client'
import React, {useEffect, useState} from 'react';
import {Box, Button, Card, CardOverflow, Stack, Textarea, Typography} from '@mui/joy';
import {addCommentToReport, retrieveBugReport} from "@/app/firebase/firestore";
import {useSearchParams} from "next/navigation";
import {UserAuthContext} from "@/app/contexts/userContext/UserContext";
import SendIcon from '@mui/icons-material/Send';
import RotateLeftIcon from '@mui/icons-material/RotateLeft';

export default function Comments({data}) {
    const [report, setCommentThread] = useState(null);
    const [newComment, setNewComment] = useState('');
    const {userID, isLoggedIn} = UserAuthContext();

    const username = data.username;
    const docID = useSearchParams().get("docId");
    const dbms = useSearchParams().get("dbms");

    useEffect(() => {
        const fetchReport = async () => {
            const reportData = await retrieveBugReport(dbms, docID);
            setCommentThread(reportData);
        };
        fetchReport();
    }, [dbms, docID]);

    const handleSubmitComment = async (e) => {
        e.preventDefault();
        if (newComment.trim() === '') return;

        try {
            const updatedComments = [...report.comments, {
                content: newComment,
                userID: userID,
                username: username,
                createdAt: new Date().toISOString(),
            }];

            await addCommentToReport(dbms, docID, updatedComments);

            setCommentThread({...report, comments: updatedComments});
            setNewComment('');
        } catch (error) {
            console.error('Error adding comment:', error);
        }
    };

    if (!report) return <Typography>Loading...</Typography>;

    return (
        <Box sx={{mt: 4}}>
            <Typography level="h4" component="h2">Comments</Typography>
            {isLoggedIn ?
                <Box component="form" onSubmit={handleSubmitComment} sx={{mt: 2, mb: 3}}>
                    <Textarea
                        placeholder="Add a comment..."
                        size={"lg"}
                        minRows={3}
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        variant="outlined"
                        endDecorator={
                            <Stack
                                direction={"row"}
                                spacing={2}
                            >
                                <Button
                                    variant={"solid"}
                                    color={"primary"}
                                    type="submit"
                                    sx={{borderRadius: "l"}}
                                    startDecorator={<SendIcon/>}
                                >
                                    Post
                                </Button>
                                <Button
                                    onClick={() => setNewComment("")}
                                    variant={"solid"}
                                    color={"danger"}
                                    sx={{borderRadius: "l"}}
                                    startDecorator={<RotateLeftIcon/>}
                                >
                                    Clear
                                </Button>
                            </Stack>
                        }
                        sx={{mb: 2}}
                    />

                </Box> : null // Maybe can add smth like "Log in to comment"
            }
            {report.comments.map((comment, index) => (
                <Card
                    key={comment.id || index} // Ensure each Card has a unique key
                    orientation="vertical"
                    size="md"
                    sx={{
                        width: '70vw',
                        mb: 2, // Margin between cards
                        display: 'flex',
                        alignItems: 'center',
                        gap: 2,
                        borderRadius: 'xl',
                    }}
                    invertedColors
                >
                    <CardOverflow
                        variant="soft"
                        // color="secondary" // Maybe can change?
                        sx={{
                            flex: '0 0 5vh',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            px: 'var(--Card-padding)',
                        }}
                    >
                        <Typography
                            level="title-md"
                            sx={{
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap',
                                textAlign: 'flex-start',
                                px: "1vh",
                            }}
                        >
                            {comment.username}
                        </Typography>
                    </CardOverflow>
                    <Stack
                        direction="column"
                        spacing={0.5}
                        sx={{
                            px: "1vh",
                            width: '100%'
                        }}
                    >
                        <Typography level="body-md">
                            {comment.content}
                        </Typography>
                        <Typography
                            level="body-sm"
                            sx={{color: 'text.secondary', mt: 1}}
                        >
                            {new Date(comment.createdAt).toLocaleString()}
                        </Typography>
                    </Stack>
                </Card>
            ))}

        </Box>
    );
};