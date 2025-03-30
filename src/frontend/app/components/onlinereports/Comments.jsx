'use client';
import React, { useEffect, useState } from 'react';
import { useSearchParams } from "next/navigation";
import { Chip, Box, Button, Card, CardOverflow, Stack, Textarea, Typography, Snackbar, Checkbox } from '@mui/joy';
import { Done, Send, RotateLeft } from '@mui/icons-material/';
import { addCommentToReport, retrieveBugReport, addCorrectComment } from "@/app/firebase/firestore";
import { UserAuthContext } from "@/app/contexts/userContext/UserContext";
import { Link } from '@mui/material';

export default function Comments({ data }) {
    const [commentThread, setCommentThread] = useState(null);
    const [newComment, setNewComment] = useState('');
    const [isApproved, setIsApproved] = useState(-1); // Initialize with -1

    const [open, setOpen] = useState(false);

    const { userID, isLoggedIn } = UserAuthContext();

    const username = data.username;
    const docID = useSearchParams().get("docId");
    const dbms = useSearchParams().get("dbms");

    // Fetch report data and initialize state
    useEffect(() => {
        const fetchReport = async () => {
            const reportData = await retrieveBugReport(dbms, docID);
            setCommentThread(reportData);

            // Initialize isApproved based on correct_comment
            if (reportData.correct_comment !== undefined) {
                setIsApproved(reportData.correct_comment);
            }
        };
        fetchReport();
    }, [dbms, docID]);

    const handleSubmitComment = async (e) => {
        e.preventDefault();
        if (newComment.trim() === '') return;

        try {
            const updatedComments = [...commentThread.comments, {
                content: newComment,
                userID: userID,
                username: username,
                createdAt: new Date().toISOString(),
            }];

            await addCommentToReport(dbms, docID, updatedComments);

            setCommentThread({ ...commentThread, comments: updatedComments });
            setNewComment('');
        } catch (error) {
            console.error('Error adding comment:', error);
        }
    };

    const handleApproveComment = async (index) => {
        try {
            if (index == isApproved) { // Uncheck comment 
                await addCorrectComment(dbms, docID, -1);
                setIsApproved(-1);
            }
            else {
                await addCorrectComment(dbms, docID, index);

                // Update local state immediately
                setIsApproved(index);
            }
            setOpen(true);
        } catch (error) {
            console.error('Error approving comment:', error);
        }
    };

    if (!commentThread) return <Typography>Loading...</Typography>;

    return (
        <Box sx={{ mt: 4 }}>
            {commentThread.comments.length === 0 ?
                <Typography level="h3" sx={{ textAlign: "center" }}>
                    No Comments Yet  No Comments Yet{" "}
                    <Link href="./login" sx={{ color: "primary.500" }}> 
                        (login to add comments)
                    </Link>
                </Typography>
                : <Typography level="h4" component="h2">
                    Comments
                </Typography>
            }
            {isLoggedIn ?
                <Box component="form" onSubmit={handleSubmitComment} sx={{ mt: 2, mb: 3 }}>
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
                                    sx={{ borderRadius: "l" }}
                                    startDecorator={<Send />}
                                >
                                    Post
                                </Button>
                                <Button
                                    onClick={() => setNewComment("")}
                                    variant={"solid"}
                                    color={"danger"}
                                    sx={{ borderRadius: "l" }}
                                    startDecorator={<RotateLeft />}
                                >
                                    Clear
                                </Button>
                            </Stack>
                        }
                        sx={{ mb: 2 }}
                    />

                    <Snackbar // It is here as snackbar will only appear if the user is logged in
                        open={open}
                        autoHideDuration={1500}
                        onClose={() => setOpen(false)}
                        variant='plain'
                    >                        <Done fontSize="inherit" />
                        <Typography variant="body2" sx={{ paddingLeft: 1 }}>
                            {isApproved !== -1 ? 'Bug marked as Resolved!' : 'Bug unmarked'}
                        </Typography>
                    </Snackbar>
                </Box> : null // Maybe can add smth like "Log in to comment"

            }
            {commentThread.comments.map((comment, index) => (
                <Card
                    key={comment.id || index} // Ensure each Card has a unique key
                    orientation="vertical"
                    variant='soft'
                    size="md"
                    color={(index === isApproved ? "success" : "neutral")}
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
                        sx={{
                            flex: '0 0 5vh',
                            display: 'flex',
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            px: 'var(--Card-padding)',
                        }}
                    >
                        <Typography
                            level="title-md"
                            sx={{
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap',
                                textAlign: 'left',
                                px: "1vh",
                            }}
                        >
                            {comment.username}
                        </Typography>

                        {/* Checkbox only shows if user is logged in & posted the bug report OR comment is approved */}
                        {((isLoggedIn && userID === data.uid) || isApproved === index) && (
                            <Chip
                                variant="outlined"
                                onClick={() => handleApproveComment(index)}
                            >
                                <Stack
                                    sx={{
                                        flexDirection: 'row',
                                        alignItems: 'center',
                                        m: 1
                                    }}
                                >
                                    <Typography level="body-sm">
                                        {isApproved === index ? "Unmark as Answer" : "Mark as Answer"}
                                    </Typography>
                                    <Checkbox
                                        checked={isApproved === index}
                                        onChange={() => handleApproveComment(index)}
                                        variant={isApproved === index ? "solid" : "outlined"}
                                        color={isApproved === index ? "success" : "neutral"}
                                        size="lg"
                                        sx={{
                                            ml: 1,
                                            borderRadius: 'xl',
                                        }}
                                    />
                                </Stack>
                            </Chip>
                        )}
                    </CardOverflow>

                    <Stack
                        direction="column"
                        color={(index === isApproved ? "success" : "neutral")}
                        spacing={0.5}
                        sx={{
                            px: "1vh",
                            width: '100%'
                        }}
                    >
                        <Typography level="body-md" >
                            {comment.content}
                        </Typography>
                        <Typography
                            level="body-sm"
                            sx={{ color: 'text.secondary', mt: 1 }}
                        >
                            {new Date(comment.createdAt).toLocaleString()}
                        </Typography>
                    </Stack>


                </Card>
            ))}

        </Box>
    );
};