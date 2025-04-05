'use client'
import * as React from 'react';
import {Tabs, TabList, Tab, Typography, tabClasses, Stack, Box, Tooltip, IconButton} from '@mui/joy';
import Link from 'next/link';
import { useMediaQuery } from '@mui/material';
import ModeSwitcher from "components/ui/ModeSwitcher";
import UserStatus from "components/ui/UserStatus";
import SQLancerLogo from "components/ui/SQLancerLogo";
import TerminalIcon from "@mui/icons-material/Terminal";
import CloudIcon from '@mui/icons-material/Cloud';
import { HistoryEduRounded } from "@mui/icons-material";
import HelpCenterIcon from '@mui/icons-material/HelpCenter';

const MenuBar = () => {
    const isSmallScreen = useMediaQuery('(max-width: 1350px)'); // Adjust threshold as needed

    return (
        <div>
            <Box
                sx={{
                    width: "70vw",
                    justifyContent: "center",
                    alignItems: "center",
                    margin: '0 auto'
                }}
            >
                <Stack
                    direction={"row"}
                    sx={{
                        justifyContent: "space-between",
                        alignItems: "center",
                    }}
                >
                    <SQLancerLogo />
                    <Stack size={8}>
                        <Tabs aria-label="tabs" defaultValue={0} sx={{ bgcolor: 'transparent' }}>
                            <TabList
                                disableUnderline
                                sx={{
                                    p: 0.5,
                                    gap: 0.5,
                                    borderRadius: 'lg',
                                    bgcolor: 'background.level1',
                                    [`& .${tabClasses.root}[aria-selected="true"]`]: {
                                        bgcolor: 'background.surface',
                                    },
                                }}
                            >
                                <Tooltip title={"Run test"}>
                                    <Tab
                                        variant={"soft"}
                                        disableIndicator
                                        component={Link}
                                        href={"./dashboard"}
                                    >
                                        <TerminalIcon />
                                        {!isSmallScreen && (
                                            <Typography level={"title-lg"}>
                                                Run Test
                                            </Typography>
                                        )}
                                    </Tab>
                                </Tooltip>
                                <Tooltip title={"View local history"}>
                                    <Tab
                                        variant={"soft"}
                                        disableIndicator
                                        component={Link}
                                        href={"./ViewHistory"}
                                    >
                                        <HistoryEduRounded />
                                        {!isSmallScreen && (
                                            <Typography level={"title-lg"}>
                                                View History
                                            </Typography>
                                        )}
                                    </Tab>
                                </Tooltip>
                                <Tooltip title={"View global reports"}>
                                    <Tab
                                        variant={"soft"}
                                        disableIndicator
                                        component={Link}
                                        href={"./ViewUploadedReports"}
                                    >
                                        <CloudIcon />
                                        {!isSmallScreen && (
                                            <Typography level={"title-lg"}>
                                                View Online Reports
                                            </Typography>
                                        )}
                                    </Tab>
                                </Tooltip>
                            </TabList>
                        </Tabs>
                    </Stack>

                    <Stack
                        direction={"row"}
                        spacing={1}
                    >
                        <ModeSwitcher />
                        <Tooltip title={"Check documentation"}>
                            <IconButton
                                color={"neutral"}
                                variant="soft"
                                component={Link}
                                href={"./documentation"}>
                                <HelpCenterIcon/>
                            </IconButton>
                        </Tooltip>
                    </Stack>

                    <UserStatus />
                </Stack>
            </Box>
        </div>
    );
};

export default MenuBar;
