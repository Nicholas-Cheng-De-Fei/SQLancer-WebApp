'use client'
import React, { useState, useEffect } from 'react';
import { Box, Typography, Button, Textarea, Divider, Card, CardOverflow, Chip, Stack, Input } from '@mui/joy';
import { retrieveBugReport, addCommentToReport } from "@/app/firebase/firestore";
import { useSearchParams } from "next/navigation";
import { UserAuthContext } from "@/app/contexts/userContext/UserContext";

export default function Comments({ data }) {
    const [report, setCommentThread] = useState(null);
    const [newComment, setNewComment] = useState('');
    const { userID, isLoggedIn } = UserAuthContext();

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

            setCommentThread({ ...report, comments: updatedComments });
            setNewComment('');
        } catch (error) {
            console.error('Error adding comment:', error);
        }
    };

    if (!report) return <Typography>Loading...</Typography>;

    return (
        <Box sx={{ mt: 4 }}>
            <Typography level="h4" component="h2">Comments</Typography>
            {isLoggedIn ?
                <Box component="form" onSubmit={handleSubmitComment} sx={{ mt: 2, mb: 3 }}>
                    <Input
                        placeholder="Add a comment..."
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        variant="plain"
                        endDecorator={<Button type="submit">Post</Button>}
                        sx={{ mb: 2 }}
                    />

                </Box> : null // Maybe can add smth like "Log in to comment"
            }
            {report.comments.map((comment, index) => (
                <Card
                    key={comment.id || index} // Ensure each Card has a unique key
                    orientation="horizontal"
                    size="lg"
                    sx={{
                        width: '70vw',
                        mb: 2, // Margin between cards
                        borderRadius: 'sm',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 2,
                        borderRadius: 'xl',
                        // bgcolor: 'background.level1'
                    }}
                    invertedColors
                >
                    <CardOverflow
                        variant="soft"
                        // color="secondary" // Maybe can change?
                        sx={{
                            flex: '0 0 150px',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            px: 'var(--Card-padding)',

                            maxWidth: "10vw",
                            minWidth: "10vw",
                        }}
                    >
                        <Typography
                            level="body-md"
                            fontWeight="lg"
                            sx={{
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap',
                                textAlign: 'center',
                            }}
                        >
                            {comment.username}
                        </Typography>
                    </CardOverflow>
                    <Stack
                        direction="column"
                        spacing={1}
                        sx={{
                            flex: 1,
                            px: 2,
                            width: '100%'
                        }}
                    >
                        <Typography level="body2">{comment.content}</Typography>
                        <Typography level="body3" sx={{ color: 'text.secondary', mt: 1 }}>
                            {new Date(comment.createdAt).toLocaleString()}
                        </Typography>
                    </Stack>
                </Card>
            ))}

        </Box>
    );
};