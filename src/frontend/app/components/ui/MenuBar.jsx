'use client'
import * as React from 'react';
import {Tabs, TabList, Tab, Typography, tabClasses, Stack, Box} from '@mui/joy';
import Link from 'next/link';
import ModeSwitcher from "components/ui/ModeSwitcher";
import UserStatus from "components/ui/UserStatus";
import SQLancerLogo from "components/ui/SQLancerLogo";
import TerminalIcon from "@mui/icons-material/Terminal";
import CloudIcon from '@mui/icons-material/Cloud';
import {HistoryEduRounded} from "@mui/icons-material";

const MenuBar = () => {

    return (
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
                <SQLancerLogo/>
                <Stack size={8}>
                    <Tabs aria-label="tabs" defaultValue={0} sx={{bgcolor: 'transparent'}}>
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
                            <Tab
                                variant={"soft"}
                                disableIndicator
                                component={Link}
                                href={"./dashboard"}
                            >
                                <TerminalIcon/>
                                <Typography
                                    level={"title-lg"}
                                >
                                    Run Test
                                </Typography>
                            </Tab>
                            <Tab
                                variant={"soft"}
                                disableIndicator
                                component={Link}
                                href={"./ViewHistory"}
                            >
                                <HistoryEduRounded/>
                                <Typography
                                    level={"title-lg"}
                                >
                                    View History
                                </Typography>
                            </Tab>
                            <Tab
                                variant={"soft"}
                                disableIndicator
                                component={Link}
                                href={"./ViewUploadedReports"}
                            >
                                <CloudIcon/>
                                <Typography
                                    level={"title-lg"}
                                >
                                    View Online Reports
                                </Typography>
                            </Tab>
                        </TabList>
                    </Tabs>
                </Stack>
                <ModeSwitcher/>
                <UserStatus/>
            </Stack>
        </Box>
    )
}

export default MenuBar;
